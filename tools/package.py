"""Validate the static assets and build both deterministic unpacked-extension ZIPs."""
import json
import re
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
extension = root / 'extension'
assets = [*extension.glob('*.css'), *extension.glob('*.js'), *extension.glob('icon*.png'),
          extension / 'manifest.json', extension / 'popup.html', extension / 'summit.svg',
          *extension.glob('_locales/*/messages.json')]
files = {p.relative_to(extension).as_posix(): p.read_bytes() for p in sorted(assets)}
files['LICENSE'] = (root / 'LICENSE').read_bytes()
manifest = json.loads(files['manifest.json'])
assert manifest['default_locale'] == 'en'
keys = set(re.findall(r'__MSG_(\w+)__', files['manifest.json'].decode()))
for locale in ['en', 'ru', 'zh_CN']:
    messages = json.loads(files[f'_locales/{locale}/messages.json'])
    assert set(messages) == keys and all(item['message'].strip() for item in messages.values())
    assert len(messages['extensionDescription']['message']) <= 132
assert set(re.findall(r'(?:src|href)="([^"]+)"', files['popup.html'].decode())) <= files.keys()
scripts = manifest['content_scripts'][0]
assert set(scripts['js'] + scripts['css'] + list(manifest['icons'].values())) <= files.keys()
assert scripts['matches'] == ['https://apex.prosperousuniverse.com/*']
assert manifest['permissions'] == ['storage']
for name, data in files.items():
    if name.endswith('.css'):
        css = data.decode().replace('\\\n', '')
        for svg in re.findall(r'url\("data:image/svg\+xml,([^"#]+)', css):
            ElementTree.fromstring(unquote(svg))
    if name.endswith('.svg'):
        ElementTree.fromstring(data)

def tickers(name):
    return set(re.findall(r'\.rp-ticker-(\w+)', files[name].decode()))

basic, extra = tickers('materials.css'), tickers('catalog.css')
assert len(basic) == 70 and len(extra) == 300 and not basic & extra
for browser in ['Firefox', 'Chromium']:
    if browser == 'Chromium':
        del manifest['browser_specific_settings']
        manifest['minimum_chrome_version'] = '120'
        files['manifest.json'] = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode()
    archive = root / f'RIDGELINE-{browser}.zip'
    with ZipFile(archive, 'w') as package:
        for name, content in files.items():
            member = ZipInfo(name)
            member.external_attr = 0o100644 << 16
            package.writestr(member, content, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(archive) as package:
        assert package.testzip() is None and set(package.namelist()) == files.keys()
        assert all(package.read(k) == v for k, v in files.items())
    print(browser, manifest['version'], len(files), 'files OK')
