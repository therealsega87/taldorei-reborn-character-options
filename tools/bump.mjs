// Usage: node tools/bump.mjs <new-version> [<previous-tag>]
// Stamps flags.cat.automation.version = <new-version> on every Item source file changed since <previous-tag>
// (default: the latest git tag), so CAT's Medkit marks only those items as outdated on characters.
// Also writes <new-version> into module.json. Run it before committing and publishing the release.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const [version, prevArg] = process.argv.slice(2);
if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) throw new Error('Usage: node tools/bump.mjs 1.2.3 [v1.2.2]');
const prev = prevArg ?? execSync('git describe --tags --abbrev=0').toString().trim();
const changed = execSync(`git diff --name-only ${prev} -- packs/_source`).toString().split('\n')
  .filter(f => f.endsWith('.json') && !f.includes('/_folder_'));
for (const file of changed) {
  const doc = JSON.parse(readFileSync(file, 'utf8'));
  if (!doc._key?.startsWith('!items!')) continue;
  doc.flags ??= {}; doc.flags.cat ??= {};
  doc.flags.cat.automation = { ...(doc.flags.cat.automation ?? {}), version };
  writeFileSync(file, JSON.stringify(doc, null, 2) + '\n');
  console.log(`${version}  ${doc.name}`);
}
const manifest = JSON.parse(readFileSync('module.json', 'utf8'));
manifest.version = version;
writeFileSync('module.json', JSON.stringify(manifest, null, 2) + '\n');
