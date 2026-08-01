#!/bin/bash
# Build a single self-contained HTML file (three.js + loaders + helpers + scenes + GLB models inlined).
set -e
cd "$(dirname "$0")"
python3 - <<'EOF'
import base64, glob, os, re

html = open('index.html', encoding='utf-8').read()

def inline(m):
    src = m.group(1).split('?')[0]
    js = open(src, encoding='utf-8').read()
    return '<script>\n' + js + '\n</script>'

html = re.sub(r'<script src="([^"]+)"></script>', inline, html)

# Embed character models as data URIs so the single file works offline anywhere.
keys = {'woman-a': 'womanA', 'woman-b': 'womanB', 'woman-c': 'womanC',
        'man-a': 'man', 'wizard': 'wizard', 'hooded': 'hooded'}
parts = []
for path in sorted(glob.glob('models/*.glb')):
    stem = os.path.splitext(os.path.basename(path))[0]
    key = keys.get(stem)
    if not key:
        continue
    b64 = base64.b64encode(open(path, 'rb').read()).decode()
    parts.append('%s:"data:model/gltf-binary;base64,%s"' % (key, b64))
inline_block = '<script>window.RUTH_MODELS_INLINE={%s};</script>\n' % ','.join(parts)
html = html.replace('<script>\n( function () {', inline_block + '<script>\n( function () {', 1)

open('ruth3d-standalone.html', 'w', encoding='utf-8').write(html)
print('wrote ruth3d-standalone.html (%d KB, %d models embedded)' % (len(html) // 1024, len(parts)))
EOF
