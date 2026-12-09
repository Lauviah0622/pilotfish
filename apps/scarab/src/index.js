import { fileURLToPath } from 'node:url';
import { investigateIssue } from './codex.js';
import { createGitHub } from './github.js';
import { startScarab } from './scarab.js';

const repository = 'Lauviah0622/pilotfish';
const checkout = fileURLToPath(new URL('../../../', import.meta.url));
const prompt = 'Investigate the GitHub Issue and give actionable recommendations in the language of the Issue. Use its title and body as context. Return only the investigation and recommendations suitable for a GitHub comment.';

const { server } = await startScarab({
  github: createGitHub(repository),
  investigate: (issue) => investigateIssue({ repository, checkout, prompt, issue }),
});

console.log(`Scarab is polling ${repository}. Trigger a check with POST http://127.0.0.1:${server.address().port}/poll`);
