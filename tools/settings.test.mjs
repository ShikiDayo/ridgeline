// No DOM or browser dependencies; mock only the extension storage API.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

let data = {}, onChange, prefs, profiles;
const local = {
  async get(keys) { return Object.fromEntries(keys.map(k => [k, data[k]])); },
  async set(patch) {
    Object.assign(data, patch);
    onChange(patch, 'local');
    // Let the independent storage.onChanged read finish before assertions.
    await new Promise(resolve => setImmediate(resolve));
  }
};
const source = readFileSync(new URL('../extension/settings.js', import.meta.url), 'utf8');
const ridge = runInNewContext(`${source}\nridge`, {
  chrome: { storage: { local, onChanged: { addListener(fn) { onChange = fn; } } } }
});
await ridge.watch((p, saved) => { prefs = p; profiles = saved; }, true);
const defaults = prefs;
for (const layout of ['ridge', 'tactical']) {
  for (const pattern of [false, true]) {
    for (const space of [false, true]) {
      data = {};
      await ridge.save({ layout, pattern, space, icons: false, accent: 'ice' });
      assert.equal(prefs.scene, pattern && layout === 'tactical' ? 'ridge' : 'none');
      assert.equal(prefs.grid, !pattern ? 'none' : layout === 'tactical' ? 'squares' : 'survey');
      assert.equal(prefs.space, space ? 'night' : 'none');
      assert.equal(prefs.icons_tactical, 'native');
      for (const key of ['idle', 'autoScene', 'supply', 'storageAlert', 'hud', 'mapLabels', 'mapIcons', 'shipTint']) assert.equal(prefs[key], false);
    }
  }
}
await ridge.save({ scene: 'port', grid: 'dots', space: 'dawn', icons: true, chartLight: true });
assert.equal(prefs.icons_tactical, 'basic');
await ridge.save({ layout: 'industrial', icons_industrial: 'full', hud: true, gridLevel: 0, sceneLevel: 200 });
assert.equal(prefs.scene, 'port');
assert.equal(prefs.grid, 'dots');
assert.equal(prefs.space, 'dawn');
assert.equal(prefs.chartLight, true);
assert.equal(prefs.icons_ridge, 'native');
const snapshot = prefs;
await ridge.save({ profiles: [null, { name: 'Порт', prefs: snapshot }] });
await ridge.reset();
assert.deepEqual(prefs, defaults);
assert.equal(profiles[1].name, 'Порт');
await ridge.save(profiles[1].prefs);
assert.deepEqual(prefs, snapshot);
await ridge.save({ gridLevel: -5, sceneLevel: 400, icons_ridge: 'unknown', layout: 'bad' });
assert.equal(prefs.gridLevel, 0);
assert.equal(prefs.sceneLevel, 200);
assert.equal(prefs.icons_ridge, 'native');
assert.equal(prefs.layout, 'ridge');
for (const space of ['graphite', 'slate']) {
  await ridge.save({ space, hud: false, mapLabels: true, mapIcons: space === 'slate', shipTint: true });
  await ridge.save({ profiles: [{ name: space, prefs }] });
  await ridge.reset();
  assert.equal(prefs.mapLabels, false);
  assert.equal(prefs.mapIcons, false);
  assert.equal(prefs.shipTint, false);
  await ridge.save(profiles[0].prefs);
  assert.equal(prefs.space, space);
  assert.equal(prefs.mapIcons, space === 'slate');
  assert.equal(prefs.shipTint, true);
  assert.equal(prefs.mapLabels, true);
  assert.equal(prefs.hud, false);
}
await ridge.save({ space: 'invalid', mapLabels: 'false' });
assert.equal(prefs.space, 'none');
assert.equal(prefs.mapLabels, false);

// Popup language must not become a theme preference or trigger a redraw
// of the profile editor while the user is typing.
assert.equal(await ridge.language(), undefined);
const previous = prefs;
await ridge.save({ language: 'zh-CN' });
assert.equal(prefs, previous);
assert(!('language' in prefs));
await ridge.reset();
await ridge.save(profiles[0].prefs);
assert.equal(await ridge.language(), 'zh-CN');

const popup = readFileSync(new URL('../extension/popup.html', import.meta.url), 'utf8');
const i18nSource = readFileSync(new URL('../extension/i18n.js', import.meta.url), 'utf8');
const i18n = runInNewContext(`${i18nSource}\nridgeI18n`);
assert.equal(i18n.resolve('auto', 'ru-RU'), 'ru');
assert.equal(i18n.resolve('auto', 'zh_CN'), 'zh-CN');
assert.equal(i18n.resolve(undefined, 'zh-Hans-SG'), 'zh-CN');
assert.equal(i18n.resolve('unknown', 'de-DE'), 'en');
const keys = new Set([...popup.matchAll(/data-(?:i18n|label)="(\w+)"/g)].map(m => m[1]));
for (const key of ['profile', 'profileName', 'save', 'edit', 'replace', 'cancel', 'delete',
  'confirmDelete', 'version', 'saveError', 'unavailable']) keys.add(key);
for (const lang of ['en', 'ru', 'zh-CN']) {
  assert.equal(i18n.resolve(lang, 'en-US'), lang);
  assert(popup.includes(`<option value="${lang}"`));
  for (const key of keys) {
    const value = i18n.text(lang, key, '$& 示例');
    assert(value.trim() && !value.includes('{0}'), `${lang}/${key}`);
    if (['profile', 'profileName', 'confirmDelete', 'version', 'auto'].includes(key)) {
      assert(value.includes('$& 示例'), `${lang}/${key} lost its argument`);
    }
  }
}
console.log(`Settings, profiles, reset, language selection and ${keys.size} messages in three languages OK`);
