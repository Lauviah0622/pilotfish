import { once } from 'node:events';
import { createServer } from 'node:http';

export async function startScarab({
  github,
  investigate,
  port = 3737,
  onError = (error) => console.error('Scarab attempt failed:', error.message),
}) {
  let queue = Promise.resolve();

  async function runAttempt() {
    const issue = await github.findIssue();
    if (!issue) return;

    await github.markRunning(issue.number);
    const advice = await investigate(issue);
    await github.comment(issue.number, advice);
    await github.markReplied(issue.number);
  }

  function enqueue() {
    queue = queue.then(runAttempt).catch(onError);
  }

  const server = createServer((request, response) => {
    if (request.url !== '/poll') {
      response.writeHead(404).end();
      return;
    }
    if (request.method !== 'POST') {
      response.writeHead(405, { Allow: 'POST' }).end();
      return;
    }

    enqueue();
    response.writeHead(202, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ accepted: true }));
  });

  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  enqueue();
  const timer = setInterval(enqueue, 30_000);
  server.once('close', () => clearInterval(timer));

  return { server, whenIdle: () => queue };
}
