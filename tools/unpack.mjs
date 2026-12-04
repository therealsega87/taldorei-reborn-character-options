// Reverse of pack.mjs: extracts LevelDB packs (e.g. after editing them in Foundry) back into JSON sources.
// Close Foundry first: LevelDB packs are locked while the world is running.
import { extractPack } from '@foundryvtt/foundryvtt-cli';
import { readdirSync } from 'node:fs';
for (const pack of readdirSync('packs/_source')) {
  await extractPack(`packs/${pack}`, `packs/_source/${pack}`, {
    log: true, clean: true,
    transformName: doc => `${doc._key.startsWith('!folders') ? '_folder_' : ''}${doc.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}_${doc._id}.json`
  });
}
