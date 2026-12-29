// Both the popup and the isolated content script use the same local preferences.
const ridge = (() => {
  const { storage } = globalThis.browser ?? globalThis.chrome ?? {};
  const defaults = Object.freeze({
    enabled: true, layout: 'ridge', accent: 'amber', light: true,
    scene: null, grid: null, space: 'none', chartLight: false,
    autoScene: false, sceneLevel: 100, gridLevel: 100,
    icons_ridge: 'native', icons_tactical: 'basic', icons_industrial: 'native',
    hud: false, mapLabels: false, mapIcons: false, shipTint: false,
    idle: false, supply: false, storageAlert: false
  });

  function normalize(values) {
    const prefs = { ...defaults };
    for (const [key, fallback] of Object.entries(defaults)) {
      if (typeof fallback === 'boolean' && typeof values[key] === 'boolean') prefs[key] = values[key];
      if (key.endsWith('Level') && Number.isFinite(values[key])) prefs[key] = Math.min(200, Math.max(0, Math.round(values[key])));
      if (key.startsWith('icons_') && ['native', 'basic', 'full'].includes(values[key])) prefs[key] = values[key];
    }
    if (values.icons_tactical == null && values.icons === false) prefs.icons_tactical = 'native';
    if (['amber', 'ice', 'coral'].includes(values.accent)) prefs.accent = values.accent;
    if (['tactical', 'industrial'].includes(values.layout)) prefs.layout = values.layout;
    // Until explicitly chosen, keep the old layout-specific artwork. In 1.1
    // pattern controlled both layers and space was a single on/off switch.
    const tactical = prefs.layout === 'tactical';
    const plain = values.pattern === false;
    prefs.scene = ['none', 'ridge', 'orbit', 'port'].includes(values.scene)
      ? values.scene : tactical && !plain ? 'ridge' : 'none';
    prefs.grid = ['none', 'survey', 'squares', 'dots'].includes(values.grid)
      ? values.grid : plain ? 'none' : tactical ? 'squares' : 'survey';
    if (values.space === true) prefs.space = 'night';
    if (['night', 'aurora', 'dawn', 'graphite', 'slate'].includes(values.space)) prefs.space = values.space;
    return prefs;
  }

  function watch(render, includeProfiles = false) {
    let revision = 0;
    const keys = [...Object.keys(defaults), 'pattern', 'icons'];
    if (includeProfiles) keys.push('profiles');
    async function refresh() {
      const current = ++revision;
      const values = await storage.local.get(keys);
      if (current !== revision) return;
      const profiles = Array.isArray(values.profiles) ? values.profiles.slice(0, 4).map(p =>
        typeof p?.name === 'string' && p.prefs ? { name: p.name.slice(0, 24), prefs: normalize(p.prefs) } : null
      ) : [];
      render(normalize(values), profiles);
    }
    storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && keys.some(key => Object.hasOwn(changes, key))) refresh();
    });
    return refresh();
  }

  // Language belongs to the popup, not the theme. Do not copy it into
  // profiles, reset it, or wake the game's content script on language changes.
  return { watch, language: async () => (await storage.local.get(['language'])).language,
    save: patch => storage.local.set(patch),
    reset: () => storage.local.set({ ...defaults, pattern: true }) };
})();
