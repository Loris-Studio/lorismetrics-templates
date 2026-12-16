// Runs one lm-template command on every folder of templates/: `node scripts/each.mjs test --check-dist`.
// The CLI runs through pnpm exec (npx may not be on PATH). LM_TEMPLATE overrides the CLI (a path to its main.js), for working against a local SDK checkout.
import { spawnSync } from 'node:child_process';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [cmd, ...flags] = process.argv.slice(2);
const cli = process.env.LM_TEMPLATE ? ['node', process.env.LM_TEMPLATE] : ['pnpm', 'exec', 'lm-template'];
const folders = readdirSync('templates', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join('templates', d.name, 'template.json')))
  .map((d) => join('templates', d.name));

let failed = 0;
for (const dir of folders) {
  console.log(`\n── ${dir}`);
  const r = spawnSync(cli[0], [...cli.slice(1), cmd, dir, ...flags], { stdio: 'inherit' });
  if (r.error) console.error(`could not run ${cli[0]}: ${r.error.message}`);
  if (r.status !== 0) failed++;
}
console.log(`\n${folders.length - failed} of ${folders.length} templates passed ${cmd}`);
process.exit(failed ? 1 : 0);
