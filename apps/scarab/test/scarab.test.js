import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createGitHub } from '../src/github.js';
import { startScarab } from '../src/scarab.js';

async function close(server) {
  const closed = once(server, 'close');
  server.close();
  await closed;
}

function postPoll(server) {
  return fetch(`http://127.0.0.1:${server.address().port}/poll`, { method: 'POST' });
}

test('keeps HTTP and timer attempts in one queue until the final label update finishes', async (t) => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  const atFinalLabel = Promise.withResolvers();
  const finishLabel = Promise.withResolvers();
  const actions = [];
  let searches = 0;

  const { server, whenIdle } = await startScarab({
    port: 0,
    github: {
      findIssue() {
        actions.push('search');
        searches += 1;
        return searches === 1 ? { number: 24 } : null;
      },
      markRunning(number) {
        actions.push(['running', number]);
      },
      comment(number, advice) {
        actions.push(['comment', number, advice]);
      },
      async markReplied(number) {
        atFinalLabel.resolve();
        await finishLabel.promise;
        actions.push(['replied', number]);
      },
    },
    investigate({ number }) {
      actions.push(['investigate', number]);
      return 'Check the input.';
    },
    onError(error) {
      assert.fail(error);
    },
  });
  t.after(() => close(server));

  await atFinalLabel.promise;
  t.mock.timers.tick(15_000);
  const response = await postPoll(server);
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { accepted: true });
  t.mock.timers.tick(15_000);
  assert.deepEqual(actions, ['search', ['running', 24], ['investigate', 24], ['comment', 24, 'Check the input.']]);

  finishLabel.resolve();
  await whenIdle();
  assert.deepEqual(actions.slice(4), [['replied', 24], 'search', 'search']);
});

test('a failure ends its attempt and lets the next one search without retrying', async (t) => {
  const failAt = ['search', 'running', 'investigate', 'comment', 'replied'];
  for (const failedStep of failAt) {
    await t.test(failedStep, async (t) => {
      const blocked = Promise.withResolvers();
      const failed = Promise.withResolvers();
      const failure = new Error(failedStep);
      const actions = [];
      let searches = 0;
      let running = false;

      async function step(name) {
        actions.push(name);
        if (name === failedStep && searches === 1) {
          blocked.resolve();
          await failed.promise;
          throw failure;
        }
      }

      const errors = [];
      const { server, whenIdle } = await startScarab({
        port: 0,
        github: {
          async findIssue() {
            searches += 1;
            await step('search');
            return searches === 1 && !running ? { number: 24 } : null;
          },
          async markRunning() {
            await step('running');
            running = true;
          },
          comment: () => step('comment'),
          markReplied: () => step('replied'),
        },
        async investigate() {
          await step('investigate');
          return 'Check the input.';
        },
        onError: (error) => errors.push(error),
      });
      t.after(() => close(server));

      await blocked.promise;
      const response = await postPoll(server);
      assert.equal(response.status, 202);
      await response.json();
      failed.resolve();
      await whenIdle();

      assert.deepEqual(errors, [failure]);
      assert.deepEqual(actions, [...failAt.slice(0, failAt.indexOf(failedStep) + 1), 'search']);
      assert.equal(running, failAt.indexOf(failedStep) > failAt.indexOf('running'));
    });
  }
});

test('queries the configured repository oldest-first across pages and uses it for Issue writes', async () => {
  const approved = { name: 'agent:approved' };
  const ignored = { state: 'open', labels: [approved, { name: 'agent:running' }] };
  const oldest = { number: 102, state: 'open', labels: [approved], created_at: '2026-12-01T00:00:00Z' };
  const newer = { number: 103, state: 'open', labels: [approved], created_at: '2026-12-02T00:00:00Z' };
  const queries = [];
  const writes = [];
  const github = createGitHub('example/fixture', async (args, input) => {
    if (args[0] === 'api') {
      const route = new URL(args[1], 'https://api.github.test');
      assert.equal(route.pathname, '/repos/example/fixture/issues');
      assert.equal(route.searchParams.get('direction'), 'asc');
      assert.equal(route.searchParams.get('sort'), 'created');
      assert.equal(route.searchParams.get('state'), 'open');
      assert.equal(route.searchParams.get('labels'), 'agent:approved');
      const page = route.searchParams.get('page');
      queries.push(page);
      if (page === '1') return JSON.stringify(Array(100).fill(ignored));
      return JSON.stringify([
        newer,
        { ...oldest, pull_request: {} },
        { ...oldest, state: 'closed' },
        { ...oldest, labels: [] },
        { ...oldest, labels: [approved, { name: 'agent:replied' }] },
        oldest,
      ]);
    }
    writes.push({ args, input });
  });

  assert.deepEqual(await github.findIssue(), oldest);
  assert.deepEqual(queries, ['1', '2']);
  await github.markRunning(oldest.number);
  await github.comment(oldest.number, 'Check the input.');
  await github.markReplied(oldest.number);
  assert.deepEqual(writes, [
    { args: ['issue', 'edit', '102', '--repo', 'example/fixture', '--add-label', 'agent:running'], input: undefined },
    { args: ['issue', 'comment', '102', '--repo', 'example/fixture', '--body-file', '-'], input: 'Check the input.' },
    { args: ['issue', 'edit', '102', '--repo', 'example/fixture', '--add-label', 'agent:replied'], input: undefined },
    { args: ['issue', 'edit', '102', '--repo', 'example/fixture', '--remove-label', 'agent:running'], input: undefined },
  ]);
});
