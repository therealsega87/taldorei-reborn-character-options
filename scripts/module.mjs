const MODULE_ID = 'taldorei-reborn-character-options';

// Registers this module's Item compendium with Coven's Automation Toolkit (CAT) as an automation source.
// CAT's Medkit then compares the version stored on each character's item (flags.cat.automation.version)
// with the compendium copy and offers to update outdated ones, keeping uses of spells, advancement, etc.
Hooks.once('ready', async () => {
  const api = globalThis.cat?.api;
  if (!api?.registerAutomationModule) {
    console.warn(`${MODULE_ID} | CAT API not found: automations are not registered with the Medkit.`);
    return;
  }
  api.registerSourceName(MODULE_ID, game.modules.get(MODULE_ID).title);
  await api.registerAutomationModule(MODULE_ID);
});

// Channel Divinity has a different identifier depending on where the character's feature comes from:
// "channel-divinity-cleric" / "channel-divinity-paladin" in the Player's Handbook 3.0 and dnd5e 6.1's SRD,
// "channel-divinity" in older copies and in Cauldron of Plentiful Resources. The features of this module
// consume "channel-divinity"; dnd5e links a consumption target to an item on the actor by identifier, so
// when that identifier isn't on the actor this tries the others, in the order below.
const CONSUMPTION_ALIASES = {
  'channel-divinity': ['channel-divinity-cleric', 'channel-divinity-paladin']
};

function remapWithAliases(original) {
  const wrapped = function (target) {
    const result = original.call(this, target);
    const aliases = CONSUMPTION_ALIASES[target];
    if (!aliases || !this.actor || this.actor.items.has(result)) return result;
    for (const alias of aliases) {
      const item = this.actor.identifiedItems?.get(alias)?.first();
      if (item) return item.id;
    }
    return result;
  };
  wrapped.tdrAliases = true;
  return wrapped;
}

function patchConsumptionRemap() {
  let patched = 0;
  for (const config of Object.values(CONFIG.DND5E?.activityTypes ?? {})) {
    let proto = config?.documentClass?.prototype;
    while (proto && !Object.hasOwn(proto, '_remapConsumptionTarget')) proto = Object.getPrototypeOf(proto);
    if (!proto || proto._remapConsumptionTarget.tdrAliases) continue;
    proto._remapConsumptionTarget = remapWithAliases(proto._remapConsumptionTarget);
    patched += 1;
  }
  return patched;
}

// dnd5e defines its activity classes before modules initialise, so the patch can go in at init, before any
// actor is prepared. At ready it checks again, for classes registered later, and re-prepares the actors that
// carry this module's features if anything had to be patched then.
Hooks.once('init', () => {
  if (!patchConsumptionRemap()) {
    console.warn(`${MODULE_ID} | dnd5e's consumption remapping was not found: Channel Divinity features may not find their uses.`);
  }
});
Hooks.once('ready', () => {
  if (!patchConsumptionRemap()) return;
  const source = `Compendium.${MODULE_ID}.`;
  for (const actor of game.actors) {
    if (actor.items.some(i => i._stats?.compendiumSource?.startsWith(source))) actor.reset();
  }
});
