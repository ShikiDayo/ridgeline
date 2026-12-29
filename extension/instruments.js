// Read the rendered values only. Nothing here issues commands or stores game data.
const ridgeInstruments = (() => {
  const command = '[class*="TileFrame__cmd___"]';
  const slots = '[class*="ProductionLines__slots"]';
  const days = '[class*="Workforces__daysSupplied___"]';
  const capacity = '[class*="StoreView__capacity___"] progress';
  const kinds = new Map();
  for (const [kind, codes] of Object.entries({
    plant: 'BS BSC BBL BBC BUI BRA PROD PRODQ PRODCO WF EXP',
    cargo: 'INV MAT MTRA UPCK SHPI',
    fleet: 'FLT SHP SHPF SFC SI RT RTE BLU SHY SHYP',
    market: 'CXL CX CXM CXP CXPC CXOB CXPO CXOS CXO FX FXP FXPC FXOB FXPO FXOS FXO LMOS LM LMA LMP FIN FINBS FINIS FINLA'
  })) for (const code of codes.split(' ')) kinds.set(code, kind);

  function mark(node, name, value) {
    if (value) node.setAttribute(name, value);
    else node.removeAttribute(name);
  }

  function update(node) {
    if (node.matches(command)) {
      const tile = node.closest('[class*="Tile__tile___"]');
      const code = node.textContent.trim().split(/\s+/)[0].toUpperCase();
      if (tile) mark(tile, 'data-ridge-kind', kinds.get(code));
    } else if (node.matches(capacity)) {
      const used = node.position;
      mark(node, 'data-ridge-alert', used >= 1 ? 'critical' : used >= .9 ? 'warning' : null);
    } else if (node.matches(slots)) {
      const pair = node.textContent.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);
      mark(node, 'data-ridge-alert', pair && +pair[1] < +pair[2] ? 'warning' : null);
    } else {
      // WF uses a td; XIT BURN uses an empty div with a sibling span.
      const cell = node.closest('td');
      if (!cell) return;
      const text = cell.textContent.trim().replace(',', '.');
      const value = /^\d+(\.\d+)?$/.test(text) ? Number(text) : Infinity;
      mark(cell, 'data-ridge-alert', value <= 1 ? 'critical' : value <= 3 ? 'warning' : null);
    }
  }

  let observer, active = '';
  return ({ enabled, autoScene, idle, supply, storageAlert }) => {
    const selector = enabled ? [autoScene && command, idle && slots, supply && days,
      storageAlert && capacity].filter(Boolean).join(',') : '';
    if (active === selector) return;
    observer?.disconnect();
    document.querySelectorAll('[data-ridge-kind],[data-ridge-alert]').forEach(node => {
      node.removeAttribute('data-ridge-kind');
      node.removeAttribute('data-ridge-alert');
    });
    active = selector;
    if (!selector) return;
    document.querySelectorAll(selector).forEach(update);
    // Restrict each update to the changed subtree. Ignore style changes,
    // animations, countdowns outside the watched cells and our own marks.
    observer = new MutationObserver(records => {
      const pending = new Set();
      for (const record of records) {
        const el = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        if (!el?.isConnected) continue;
        if (record.type === 'attributes') {
          if (el.matches(capacity)) pending.add(el);
          continue;
        }
        const field = el.closest(selector);
        if (field) pending.add(field);
        if (supply) {
          const cell = el.closest('td');
          const indicator = cell?.matches(days) ? cell : cell?.querySelector(`:scope > ${days}`);
          if (indicator) pending.add(indicator);
          else if (cell?.hasAttribute('data-ridge-alert')) cell.removeAttribute('data-ridge-alert');
        }
        for (const added of record.addedNodes) {
          if (added.nodeType !== 1) continue;
          if (added.matches(selector)) pending.add(added);
          added.querySelectorAll(selector).forEach(node => pending.add(node));
        }
        if (autoScene && [...record.removedNodes].some(n => n.nodeType === 1 && (n.matches(command) || n.querySelector(command)))) {
          const tile = el.closest('[data-ridge-kind]');
          if (tile && !tile.querySelector(command)) tile.removeAttribute('data-ridge-kind');
        }
      }
      pending.forEach(node => { if (node.isConnected) update(node); });
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: autoScene || idle || supply,
      ...(storageAlert && { attributeFilter: ['value', 'max'] })
    });
  };
})();
