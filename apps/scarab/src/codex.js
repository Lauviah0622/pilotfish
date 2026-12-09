import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

function connectCodex(checkout) {
  // A project's Stop hook can add a follow-up prompt after the investigation.
  const child = spawn('codex', ['app-server', '--disable', 'hooks', '--listen', 'stdio://'], {
    cwd: checkout,
    stdio: ['pipe', 'pipe', 'inherit'],
  });
  const reader = createInterface({ input: child.stdout, crlfDelay: Infinity });
  const lines = reader[Symbol.asyncIterator]();
  let nextId = 0;
  let failure;

  function stop() {
    reader.close();
    child.stdin.end();
    child.kill();
  }

  function fail(error) {
    failure ??= error;
    stop();
  }

  child.on('error', fail);
  child.stdin.on('error', fail);
  const deadline = setTimeout(() => fail(new Error('Codex investigation timed out')), 15 * 60_000);

  function send(message) {
    child.stdin.write(`${JSON.stringify(message)}\n`);
  }

  async function receive() {
    const { done, value } = await lines.next();
    if (failure || done) throw failure ?? new Error('Codex App Server exited before finishing');
    const message = JSON.parse(value);
    if (message.method && message.id !== undefined) {
      throw new Error(`Codex requires user input: ${message.method}`);
    }
    return message;
  }

  async function request(method, params, onNotification) {
    const id = ++nextId;
    send({ id, method, params });
    for (;;) {
      const message = await receive();
      if (message.id === id) {
        if (message.error) throw new Error(`Codex ${method}: ${message.error.message}`);
        return message.result;
      }
      onNotification?.(message);
    }
  }

  return {
    send,
    receive,
    request,
    close() {
      clearTimeout(deadline);
      stop();
    },
  };
}

export async function investigateIssue({ repository, checkout, prompt, issue }) {
  const codex = connectCodex(checkout);
  try {
    await codex.request('initialize', { clientInfo: { name: 'scarab', version: '0.1.0' } });
    codex.send({ method: 'initialized', params: {} });
    const { thread } = await codex.request('thread/start', {
      cwd: checkout,
      ephemeral: false,
      sandbox: 'read-only',
      approvalPolicy: 'never',
    });
    await codex.request('thread/name/set', {
      threadId: thread.id,
      name: `Scarab ${repository} #${issue.number}`,
    });

    let completed;
    let advice;
    function recordTurn(message) {
      const params = message.params;
      if (params?.threadId !== thread.id) return;
      if (message.method === 'item/completed'
        && params.item.type === 'agentMessage'
        && (params.item.phase == null || params.item.phase === 'final_answer')) {
        advice = params.item.text.trim();
      }
      if (message.method === 'turn/completed') completed = params.turn;
    }

    const issueContext = JSON.stringify({
      number: issue.number,
      title: issue.title,
      body: issue.body ?? '',
    });
    await codex.request('turn/start', {
      threadId: thread.id,
      input: [{ type: 'text', text: `${prompt}\n\nGitHub Issue data:\n${issueContext}` }],
    }, recordTurn);
    while (!completed) recordTurn(await codex.receive());
    if (completed.status !== 'completed') {
      throw new Error(completed.error?.message ?? `Codex turn ${completed.status}`);
    }
    if (!advice) throw new Error('Codex completed without an investigation response');
    return advice;
  } finally {
    codex.close();
  }
}
