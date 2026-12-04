// Compiles the JSON sources in packs/_source/<pack> into LevelDB packs in packs/<pack>.
import { compilePack } from '@foundryvtt/foundryvtt-cli';
import { readdirSync, rmSync } from 'node:fs';
for (const pack of readdirSync('packs/_source')) {
  rmSync(`packs/${pack}`, { recursive: true, force: true });
  await compilePack(`packs/_source/${pack}`, `packs/${pack}`, { log: true, recursive: true });
}
