const byId = id => document.getElementById(id);
const statusLine = document.querySelector('[role="status"]');
const api = globalThis.browser ?? globalThis.chrome;
const version = api?.runtime?.getManifest?.().version;
const automatic = ridgeI18n.resolve('auto', api?.i18n?.getUILanguage() || navigator.language);
const languageMenu = byId('language');
const t = (key, value) => ridgeI18n.text(document.documentElement.lang, key, value);

function nameField(field, number) {
  field.placeholder = t('profile', number);
  field.setAttribute('aria-label', t('profileName', number));
}

function translate(choice) {
  languageMenu.value = ridgeI18n.languages.includes(choice) ? choice : 'auto';
  document.documentElement.lang = ridgeI18n.resolve(languageMenu.value, automatic);
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.dataset.i18n;
    el.textContent = t(key, key === 'auto' ? automatic.slice(0, 2).toUpperCase() : el.dataset.arg);
  }
  for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', t(el.dataset.label));
  languageMenu.title = t('language');
  // Keep the text being composed and any pending confirmation in place.
  for (const field of document.querySelectorAll('#slots input')) nameField(field, field.dataset.slot);
  statusLine.textContent = t('version', version);
}

let last, profiles;

function render(prefs, saved) {
  last = prefs;
  profiles = saved;
  document.documentElement.dataset.ridge = prefs.accent;
  document.documentElement.toggleAttribute('data-ridge-tactical', prefs.layout !== 'ridge');
  document.documentElement.toggleAttribute('data-ridge-industrial', prefs.layout === 'industrial');
  for (const input of document.querySelectorAll('input[type=radio]')) {
    input.checked = input.value === prefs[input.name === 'icons' ? `icons_${prefs.layout}` : input.name];
  }
  for (const input of document.querySelectorAll('input[type=checkbox]')) input.checked = prefs[input.id];
  for (const input of document.querySelectorAll('input[type=range]')) {
    if (!input.matches(':active')) input.value = prefs[input.id];
    input.nextElementSibling.value = `${input.value}%`;
  }
  byId('options').disabled = !prefs.enabled;
  statusLine.textContent = t('version', version);
  drawSlots();
}

async function save(patch) {
  try {
    if (patch) await ridge.save(patch);
    else await ridge.reset();
  } catch {
    render(last, profiles);
    statusLine.textContent = t('saveError');
  }
}

function drawSlots() {
  const slots = byId('slots');
  slots.replaceChildren();
  for (let i = 0; i < 4; i++) {
    const row = document.createElement('div');
    row.className = 'slot';
    const profile = profiles[i];
    function button(op, action, key = op, arg) {
      const el = document.createElement('button');
      el.type = 'button';
      if (op === 'load') {
        el.textContent = profile.name;
      } else {
        el.dataset.i18n = key;
        if (arg !== undefined) el.dataset.arg = arg;
        el.textContent = t(key, arg);
      }
      el.dataset.op = op;
      el.addEventListener('click', action);
      row.append(el);
      return el;
    }
    function store(value) {
      const next = [...profiles];
      next[i] = value;
      save({ profiles: next });
    }
    function edit() {
      row.replaceChildren();
      const field = document.createElement('input');
      field.type = 'text';
      field.maxLength = 24;
      field.dataset.slot = i + 1;
      nameField(field, i + 1);
      field.value = profile?.name ?? '';
      row.append(field);
      const submit = button('save', () => {
        store({ name: field.value.trim() || field.placeholder, prefs: last });
      }, profile ? 'replace' : 'save');
      if (profile) button('cancel', drawSlots);
      field.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.isComposing) submit.click();
      });
      if (profile) field.select();
    }
    slots.append(row);
    if (!profile) { edit(); continue; }
    const load = button('load', () => save(profile.prefs));
    load.title = profile.name;
    load.setAttribute('aria-pressed', String(Object.keys(last).every(key => last[key] === profile.prefs[key])));
    button('edit', edit);
    button('delete', () => {
      row.replaceChildren();
      button('confirmDelete', () => store(null), 'confirmDelete', profile.name);
      button('cancel', drawSlots);
    });
  }
}

document.querySelector('nav').addEventListener('click', ({ target }) => {
  if (!target.matches('button')) return;
  for (const button of document.querySelectorAll('nav button')) {
    button.setAttribute('aria-pressed', String(button === target));
    byId(button.getAttribute('aria-controls')).hidden = button !== target;
  }
});

ridge.language().then(choice => {
  translate(choice);
  return ridge.watch(render, true);
}).then(() => {
  languageMenu.disabled = false;
  languageMenu.addEventListener('change', async () => {
    const choice = languageMenu.value;
    languageMenu.disabled = true;
    try {
      await ridge.save({ language: choice });
      translate(choice);
    } catch {
      languageMenu.value = await ridge.language().catch(() => null) || 'auto';
      statusLine.textContent = t('saveError');
    } finally {
      languageMenu.disabled = false;
    }
  });
  document.addEventListener('change', ({ target }) => {
    if (target.type === 'checkbox') save({ [target.id]: target.checked });
    if (target.type === 'radio') save({ [target.name === 'icons' ? `icons_${last.layout}` : target.name]: target.value });
  });
  document.addEventListener('input', ({ target }) => {
    if (target.type !== 'range') return;
    target.nextElementSibling.value = `${target.value}%`;
    save({ [target.id]: target.valueAsNumber });
  });
  byId('reset').addEventListener('click', () => save());
}).catch(() => {
  translate('auto');
  statusLine.textContent = t('unavailable');
});
