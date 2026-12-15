import fs from 'node:fs';
import { spawn } from 'node:child_process';

const realCwd = fs.realpathSync(process.cwd());
const args = process.argv
  .slice(2)
  .map((arg) => (arg.includes(' ') ? `"${arg}"` : arg));
const cmd = args.join(' ');

const child = spawn(cmd, {
  cwd: realCwd,
  stdio: 'inherit',
  shell: true,
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
