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
REGISTRY = ROOT / 'src/pages/ui-component/iconLibrary/registry/system-entries.ts'
MANIFEST = ROOT / '.tmp/system-icon-manifest.json'
BATCH = 40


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


PRIMARY_ICON_COLOR = '#2B2D28'


def apply_current_color(svg_text: str, slug: str = '') -> str:
    """Normalize Figma-exported monochrome fills/strokes to currentColor."""
    text = svg_text
    if slug == 'system-stop':
        text = re.sub(r'<path[^>]*fill="#D9D9D9"[^>]*/>\n?', '', text, flags=re.I)

    replacements = [
        (rf'fill="{PRIMARY_ICON_COLOR}"', 'fill="currentColor"'),
        (rf"fill='{PRIMARY_ICON_COLOR}'", "fill='currentColor'"),
        (rf'stroke="{PRIMARY_ICON_COLOR}"', 'stroke="currentColor"'),
        (rf"stroke='{PRIMARY_ICON_COLOR}'", "stroke='currentColor'"),
        (rf'fill="var\(--fill-0,\s*{PRIMARY_ICON_COLOR}\)"', 'fill="currentColor"'),
        (rf'stroke="var\(--stroke-0,\s*{PRIMARY_ICON_COLOR}\)"', 'stroke="currentColor"'),
    ]
    for old, new in replacements:
        text = re.sub(old, new, text, flags=re.I)
    return text


def generate_registry(items):
    lines = ["import type { IIconLibraryEntry } from './types';", '', 'export const PA_SYSTEM_ICON_LIBRARY_ENTRIES: readonly IIconLibraryEntry[] = [']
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
    print(f'manifest: {len(items)} icons')

    # clear existing system svgs
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    removed = 0
    for p in OUT_DIR.glob('*.svg'):
        p.unlink()
        removed += 1
    print(f'cleared: {removed} old svg files')

    failed = []
    exported = 0

    for i in range(0, len(items), BATCH):
        batch = items[i:i + BATCH]
        ids = ','.join(item['instanceId'] for item in batch)
        data = curl_json(f'https://api.figma.com/v1/images/{FILE_KEY}?ids={ids}&format=svg')
        images = data.get('images', {})
        if data.get('err'):
            raise RuntimeError(data['err'])

        for item in batch:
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
                svg_text = dest.read_text(encoding='utf-8', errors='ignore')
                dest.write_text(apply_current_color(svg_text, item['slug']), encoding='utf-8')
                exported += 1
            except Exception as e:
                failed.append({**item, 'reason': str(e)})

        time.sleep(0.3)
        print(f'batch {i // BATCH + 1}: exported so far {exported}')

    generate_registry(items)

    # verify files
    missing_files = [it['slug'] for it in items if not (OUT_DIR / f"{it['slug']}.svg").exists()]
    bad_viewbox = []
    for it in items:
        path = OUT_DIR / f"{it['slug']}.svg"
        if not path.exists():
            continue
        text = path.read_text(encoding='utf-8', errors='ignore')
        m = re.search(r'viewBox="([^"]+)"', text)
        if not m:
            bad_viewbox.append((it['slug'], 'no_viewbox'))
        else:
            parts = m.group(1).split()
            if len(parts) == 4:
                w, h = float(parts[2]), float(parts[3])
                if abs(w - 24) > 0.6 or abs(h - 24) > 0.6:
                    bad_viewbox.append((it['slug'], m.group(1)))

    print('\n=== SYNC REPORT ===')
    print(f'exported: {exported}/{len(items)}')
    print(f'registry entries: {len(items)}')
    print(f'failed: {len(failed)}')
    print(f'missing files: {len(missing_files)}')
    print(f'non-24 viewBox: {len(bad_viewbox)}')
    if failed:
        print('failed items:', json.dumps(failed, indent=2))
    if missing_files:
        print('missing:', missing_files)
    if bad_viewbox[:10]:
        print('viewbox warnings (first 10):', bad_viewbox[:10])


if __name__ == '__main__':
    main()
