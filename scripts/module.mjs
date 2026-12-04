// Registers this module's Item compendium with Coven's Automation Toolkit (CAT) as an automation source.
// CAT's Medkit then compares the version stored on each character's item (flags.cat.automation.version)
// with the compendium copy and offers to update outdated ones, keeping uses of spells, advancement, etc.
const MODULE_ID = 'taldorei-reborn-character-options';

Hooks.once('ready', async () => {
  const api = globalThis.cat?.api;
  if (!api?.registerAutomationModule) {
    console.warn(`${MODULE_ID} | CAT API not found: automations are not registered with the Medkit.`);
    return;
  }
  api.registerSourceName(MODULE_ID, game.modules.get(MODULE_ID).title);
  await api.registerAutomationModule(MODULE_ID);
});
