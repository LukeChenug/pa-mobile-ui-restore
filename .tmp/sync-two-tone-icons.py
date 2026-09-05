#!/usr/bin/env python3
import json
import os
import re
import subprocess
import time
from pathlib import Path

FILE_KEY = 'YnzeGoynWLJLkKxnjBPFGE'
TOKEN = os.environ.get('FIGMA_TOKEN', '')
ROOT = Path('/Users/luke/Desktop/02-Dev/PA-CODE-UI/pa-omni-ui')
OUT_DIR = ROOT / 'public/assets/pa/icon/system'
REGISTRY = ROOT / 'src/pages/ui-component/iconLibrary/registry/system-two-tone-entries.ts'
MANIFEST = ROOT / '.tmp/two-tone-icon-manifest.json'


def curl_json(url):
    out = subprocess.check_output(['curl', '-s', url, '-H', f'X-Figma-Token: {TOKEN}'], text=True)
    return json.loads(out)


def curl_download(url, dest: Path):
    subprocess.check_call(['curl', '-s', '-o', str(dest), url])


def slug_to_id(slug: str) -> str:
    name = slug.removeprefix('system-')
    return 'PaIcon' + ''.join(part.capitalize() for part in name.split('-'))


def slug_to_label(slug: str) -> str:
    name = slug.removeprefix('system-')
    return ' '.join(part.capitalize() for part in name.split('-'))


def generate_registry(items):
    lines = [
        "import type { IIconLibraryEntry } from './types';",
        '',
        'export const PA_SYSTEM_TWO_TONE_ICON_LIBRARY_ENTRIES: readonly IIconLibraryEntry[] = [',
    ]
    for item in sorted(items, key=lambda x: x['slug']):
        slug = item['slug']
        lines.append(f"  {{ id: '{slug_to_id(slug)}', label: '{slug_to_label(slug)}', libraryAssetPath: '{slug}.svg' }},")
    lines.append('];')
    lines.append('')
    REGISTRY.write_text('\n'.join(lines), encoding='utf-8')


def main():
    if not TOKEN:
        raise SystemExit('FIGMA_TOKEN missing')

    items = json.loads(MANIFEST.read_text(encoding='utf-8'))
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    failed = []
    exported = 0

    ids = ','.join(item['instanceId'] for item in items)
    data = curl_json(f'https://api.figma.com/v1/images/{FILE_KEY}?ids={ids}&format=svg')
    images = data.get('images', {})
    if data.get('err'):
        raise RuntimeError(data['err'])

    for item in items:
        node_id = item['instanceId']
        url = images.get(node_id)
        dest = OUT_DIR / f"{item['slug']}.svg"
        if not url:
            failed.append({**item, 'reason': 'no_export_url'})
            continue
        try:
            curl_download(url, dest)
            if dest.stat().st_size < 20:
                failed.append({**item, 'reason': 'empty_file'})
                dest.unlink(missing_ok=True)
                continue
            exported += 1
        except Exception as e:
            failed.append({**item, 'reason': str(e)})

    time.sleep(0.2)
    generate_registry(items)

    print('=== TWO-TONE SYNC ===')
    print(f'exported: {exported}/{len(items)}')
    print(f'failed: {len(failed)}')
    if failed:
        print(json.dumps(failed, indent=2))


if __name__ == '__main__':
    main()
