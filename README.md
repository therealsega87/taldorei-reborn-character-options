# Tal'Dorei Reborn Campaign Settings - Character Options

Foundry VTT module with nine automated subclasses from *Tal'Dorei Campaign Setting Reborn*, adapted to the
dnd5e 2024 rules. Content is in Italian.

| Class | Subclass |
|---|---|
| Barbaro | Cammino del Juggernaut |
| Bardo | Collegio della Tragedia |
| Chierico | Dominio del Sangue, Dominio della Luna |
| Druido | Circolo della Rovina |
| Mago | Magia del Sangue |
| Monaco | Via dell'Animo di Cobalto |
| Paladino | Giuramento del Mare Aperto |
| Stregone | Discendente delle Rune |

## Requirements
Foundry VTT 14, dnd5e 6.0+, Player's Handbook (2024), Midi-QOL, DAE, Coven's Automation Toolkit (CAT).
Recommended: Sequencer, JB2A (free or Patreon), PSFX.

## Install
Manifest URL:
`https://github.com/therealsega87/taldorei-reborn-character-options/releases/latest/download/module.json`

## Updating characters (CAT Medkit)
The module registers its compendium with CAT as an automation source (no setup needed). Every item carries
`flags.cat.automation.version`; when a release changes an item, its version is bumped and CAT's Medkit shows
the copies on characters as outdated and updates them. Like any CAT update, this replaces the item's data
with the compendium copy while keeping name, description, advancement and other kept fields; spent uses of
non-spell items are reset.

Characters that got these items before the module existed have no source on them: open the Medkit once and
apply the automation from *Tal'Dorei Reborn Campaign Settings - Character Options*.

## Repository layout
- `packs/_source/` — compendium contents as JSON, one file per document (the source of truth).
- `assets/` — images.
- `scripts/module.mjs` — registers the compendium with CAT.
- `tools/bump.mjs` — `npm run bump 1.0.1` stamps the new version on the items changed since the last tag.
- `tools/pack.mjs` — compiles the JSON into LevelDB packs (`npm install && npm run pack`).
- `.github/workflows/release.yml` — on every published release, compiles the packs and attaches
  `module.json` and `module.zip` to the release. To ship an update: run `npm run bump <version>`,
  commit, then publish a release tagged `v<version>`.
