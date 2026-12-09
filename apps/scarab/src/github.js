import { execFile } from 'node:child_process';

const approved = 'agent:approved';
const running = 'agent:running';
const replied = 'agent:replied';

function runGh(args, input) {
  return new Promise((resolve, reject) => {
    const child = execFile('gh', args, { timeout: 30_000, maxBuffer: 16 * 1024 * 1024 }, (error, stdout) => {
      if (error) reject(error);
      else resolve(stdout);
    });
    // The child can exit before reading a comment body. Its callback reports the failure.
    child.stdin.on('error', () => {});
    child.stdin.end(input);
  });
}

export function createGitHub(repository, run = runGh) {
  function editLabels(number, ...options) {
    return run(['issue', 'edit', String(number), '--repo', repository, ...options]);
  }

  return {
    async findIssue() {
      const query = new URLSearchParams({
        state: 'open',
        labels: approved,
        sort: 'created',
        direction: 'asc',
        per_page: '100',
      });

      for (let page = 1; ; page += 1) {
        query.set('page', String(page));
        const issues = JSON.parse(await run(['api', `repos/${repository}/issues?${query}`]));
        // GitHub includes pull requests here and returns the oldest page first.
        const eligible = issues.filter((issue) => {
          const labels = issue.labels.map((label) => label.name);
          return !issue.pull_request && issue.state === 'open' && labels.includes(approved)
            && !labels.includes(running) && !labels.includes(replied);
        });
        eligible.sort((first, second) => first.created_at.localeCompare(second.created_at) || first.number - second.number);
        if (eligible.length > 0) return eligible[0];
        if (issues.length < 100) return null;
      }
    },
    markRunning(number) {
      return editLabels(number, '--add-label', running);
    },
    comment(number, advice) {
      return run(['issue', 'comment', String(number), '--repo', repository, '--body-file', '-'], advice);
    },
    async markReplied(number) {
      await editLabels(number, '--add-label', replied);
      await editLabels(number, '--remove-label', running);
    },
  };
}
