# Changelog

## 1.1.1

Checked against Midi-QOL 14.7.4, DAE 14.6.13, Coven's Automation Toolkit (CAT) 1.0.0 and Cauldron of Plentiful Resources 2.2.0 on Foundry 14.371 and dnd5e 6.1.2.

> [!IMPORTANT]
> **Update your characters with CAT's Medkit.** Two items changed and carry automation version 1.1.1: Incanalare il Sangue and Campione Arcano.

### Fixes

**Magia del Sangue**
- Incanalare il Sangue: recognises a wizard spell on a character with more than one spellcasting class. It read the spell's `sourceClass`, which dnd5e removed in 5.3, so it only worked when wizard was the character's only spellcasting class. It now reads the class that granted the spell (`classIdentifier`).

**Discendente delle Rune**
- Campione Arcano: the disadvantage on saves against your sorcerer spells works on a character with more than one spellcasting class, for the same reason.

### Note

CAT 1.0.0 closes a prompt sent to a player after Midi-QOL's reaction timeout. Keep that setting at 30 seconds or more, or players may not have time to answer questions such as «Usi la reazione?».

## 1.1.0

Updated for dnd5e 6.1. Requires Foundry 14.367 or later, dnd5e 6.1.x, Midi-QOL 14.7.2 or later, DAE 14.6.11 or later and Coven's Automation Toolkit (CAT) 0.1.12 or later. Tested on Foundry 14.371 and dnd5e 6.1.2, with all nine subclasses played through in a test world.

> [!IMPORTANT]
> **Update your characters with CAT's Medkit.** Ten items changed and carry automation version 1.1.0: the Medkit shows their copies on your characters as outdated and replaces them with the new ones.
> After updating, everyone at the table reloads with **Ctrl+F5**.

### Fixes

**Channel Divinity (Dominio del Sangue, Dominio della Luna, Giuramento del Mare Aperto)**
- The Channel Divinity features spend a use of your Channel Divinity again. Player's Handbook 3.0 renamed it (`channel-divinity-cleric`, `channel-divinity-paladin`), and the features no longer found it. The module now finds it under either name, so older and newer Player's Handbook versions both work. No item update is needed for this fix.

**Dominio del Sangue**
- Aura di Corruzione Vascolare: its changes to the token are applied again (DAE no longer applies the old `ATL.*` keys).
- Legame Cremisi, Marionetta di Sangue: their effects show their icon on the token again.

**Dominio della Luna**
- Eclissi Infausta: its changes to the token are applied again.

**Collegio della Tragedia**
- Nembo di Pathos, Peccato di Arroganza: their effects show their icon on the token again.

**Magia del Sangue**
- Esplosione di Sangue: choosing the die to reroll works again with CAT 0.1.12.

**Via dell'Animo di Cobalto**
- Mente Mercuriale: only lists the reactions you can actually use at that moment.
- Raffica Debilitante: reads the damage dealt in Midi-QOL 14.7's format and ignores damage with no type.

**Giuramento del Mare Aperto**
- Spavalderia Epica: the Dash and Disengage effects end at the end of the target's turn, using DAE's current expiry setting.

### Recommended setting

In DAE's settings, set the expiry action to **delete**, as CAT recommends. Some effects (Cammino del Juggernaut among them) rely on it to end on time.

## 1.0.1 and earlier

See the [GitHub releases](https://github.com/therealsega87/taldorei-reborn-character-options/releases).
