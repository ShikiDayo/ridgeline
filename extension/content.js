(() => {
  function apply(prefs) {
    const { enabled, layout, accent, light, scene, grid, space, chartLight, autoScene, hud, idle } = prefs;
    const root = document.documentElement;
    const tactical = enabled && layout !== 'ridge';
    const icons = prefs[`icons_${layout}`];
    if (enabled) root.dataset.ridge = accent;
    else root.removeAttribute('data-ridge');
    root.toggleAttribute('data-ridge-tactical', tactical);
    root.toggleAttribute('data-ridge-industrial', enabled && layout === 'industrial');
    root.toggleAttribute('data-ridge-icons', enabled && icons !== 'native');
    root.toggleAttribute('data-ridge-catalog', enabled && icons === 'full');
    root.toggleAttribute('data-ridge-auto', enabled && autoScene);
    root.toggleAttribute('data-ridge-hud', enabled && hud);
    root.toggleAttribute('data-ridge-labels', enabled && prefs.mapLabels);
    root.toggleAttribute('data-ridge-markers', enabled && prefs.mapIcons);
    root.toggleAttribute('data-ridge-traces', enabled && prefs.shipTint);
    root.toggleAttribute('data-ridge-idle', enabled && idle);
    for (const [layer, value] of Object.entries({ scene, grid, space })) {
      if (enabled && value !== 'none') root.setAttribute(`data-ridge-${layer}`, value);
      else root.removeAttribute(`data-ridge-${layer}`);
    }
    root.toggleAttribute('data-ridge-light', enabled && !tactical && light);
    root.toggleAttribute('data-ridge-chart-light', enabled && chartLight);
    for (const layer of ['scene', 'grid']) {
      const level = prefs[`${layer}Level`];
      const fraction = level > 100 ? level - 100 : level;
      const fade = enabled && level !== 100 && (prefs[layer] !== 'none' || (layer === 'scene' && autoScene));
      root.toggleAttribute(`data-ridge-fade-${layer}`, fade && level > 0);
      root.style.setProperty(`--rg-${layer}-alpha`, fade && level > 0 ? String(fraction / 100) : '');
      root.style.setProperty(`--rg-solid-${layer === 'scene' ? 'art' : 'grid'}`, fade && level < 100 ? 'none' : '');
    }
    ridgeInstruments(prefs);
  }

  if (document.documentElement) ridge.watch(apply);
  else document.addEventListener('DOMContentLoaded', () => ridge.watch(apply), { once: true });
})();
