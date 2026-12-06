"""Icons for the "how it works" step diagrams (<ol class="flow"> in the project stories).

1. Tags each step <li> that has no icon yet with data-icon="ui/name" or "brand/name", picked by its title
   from STEP_ICONS below (a step whose title isn't listed is left plain and reported).
2. Writes src/styles/flow-icons.css: one CSS mask per icon in use, made from the SVG files in
   src/assets/icons/ (Lucide line icons in ui/, simple-icons brand marks in brand/).

Run from the project folder after adding or changing a diagram:  python3 tools/flow_icons.py
To pick a different icon for one step, edit its data-icon in the markdown and run this again.
"""
import re
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / 'src/content/projects'
ICONS = ROOT / 'src/assets/icons'
OUT = ROOT / 'src/styles/flow-icons.css'

STEP_ICONS = {
    '3D assembly': 'ui/box', '3D printing': 'ui/printer', '3D twin': 'ui/rotate-3d', 'A robot car': 'ui/car',
    'A small brain': 'ui/brain-circuit', 'Animation': 'ui/clapperboard', 'Ball tracking': 'ui/crosshair',
    'Blocks': 'ui/blocks', 'Build': 'ui/wrench', 'C++': 'brand/cplusplus', 'CAD': 'ui/pen-tool',
    'CAD and product design': 'ui/pen-tool', 'Camera': 'ui/camera', 'Clean-up': 'ui/sparkles',
    'Code': 'ui/code-xml', 'Code it': 'ui/code-xml', 'Compile': 'ui/cog', 'Computer vision and AI': 'ui/scan-eye',
    'Contour lines': 'ui/waves', 'Dashboard': 'ui/layout-dashboard', 'ESP32': 'brand/espressif',
    'ESP32-S3': 'brand/espressif', 'Early warning': 'ui/triangle-alert', 'Electronics': 'ui/zap',
    'Elevation data': 'ui/mountain', 'Embedded systems and PCB design': 'ui/circuit-board', 'Encoder': 'ui/gauge',
    'Fix': 'ui/life-buoy', 'Flying': 'ui/plane', 'Fusion 360': 'brand/autodesk', 'Gestures': 'ui/move',
    'Hand tracking': 'ui/hand', 'How robots sense': 'ui/radar', 'Layout': 'ui/layout-grid', 'Lighting': 'ui/sun',
    'Loops and logic': 'ui/repeat', 'Make it move': 'ui/cog', 'Materials': 'ui/palette',
    'Meet the kit': 'ui/package-open', 'Motion sensor': 'ui/activity', 'Motor drivers': 'ui/zap',
    'MuJoCo': 'ui/atom', 'NEMA 14 stepper': 'ui/settings', 'One battery cell': 'ui/battery-charging',
    'Open the box': 'ui/package-open', 'PPO training': 'ui/brain', 'Planetary gearbox': 'ui/cog',
    'Pose model': 'ui/person-standing', 'Power': 'ui/plug-zap', 'Print flat': 'ui/printer',
    'Robotics and programming': 'ui/bot', 'Schematic': 'ui/workflow', 'Scratch': 'brand/scratch',
    'Seeing': 'ui/eye', 'Sensors': 'ui/radar', 'Snap together': 'ui/puzzle', 'Software tools': 'ui/monitor',
    'Tests': 'ui/clipboard-check', 'The board': 'ui/circuit-board', 'The challenge': 'ui/trophy',
    'The joint': 'ui/link', 'The loop': 'ui/repeat', 'The mine': 'ui/pickaxe', 'The robot': 'ui/bot',
    'The track': 'ui/music', 'Thinking and solving': 'ui/lightbulb', 'Turntable and close-up': 'ui/film',
    'URDF': 'ui/file-code', 'Upload': 'ui/usb', 'Web Serial': 'ui/usb', 'Webcam': 'ui/webcam',
    'Wheels': 'ui/circle-dot', 'Wire it up': 'ui/cable',
}

LI = re.compile(r'<li(?P<attrs>[^>]*)><b>(?P<title>[^<]+)</b>')


def tag_steps():
    untagged = []
    for md in sorted(CONTENT.glob('*.md')):
        text = md.read_text()
        if 'class="flow"' not in text:
            continue

        def add(m):
            if 'data-icon=' in m['attrs']:
                return m[0]
            icon = STEP_ICONS.get(m['title'].strip())
            if not icon:
                untagged.append(f'{md.name}: {m["title"]}')
                return m[0]
            return f'<li{m["attrs"]} data-icon="{icon}"><b>{m["title"]}</b>'

        new = LI.sub(add, text)
        if new != text:
            md.write_text(new)
            print('tagged', md.name)
    for u in untagged:
        print('no icon for step:', u)


def svg_mask(name):
    svg = (ICONS / f'{name}.svg').read_text()
    svg = re.sub(r'<!--.*?-->|<title>.*?</title>', '', svg, flags=re.S)
    tag, rest = svg.split('>', 1)
    svg = re.sub(r'\s(?:class|role|width|height)="[^"]*"', '', tag) + '>' + rest
    svg = svg.replace('currentColor', '#000')
    if name.startswith('brand/'):
        svg = svg.replace('<svg', '<svg fill="#000"', 1)
    svg = re.sub(r'\s+', ' ', svg).replace('> <', '><').strip()
    return 'url("data:image/svg+xml,' + quote(svg, safe=" /:=,;'().-") + '")'


def write_css():
    used = sorted({m for md in CONTENT.glob('*.md') for m in re.findall(r'data-icon="([^"]+)"', md.read_text())})
    missing = [u for u in used if not (ICONS / f'{u}.svg').exists()]
    if missing:
        sys.exit(f'missing icon files: {missing}')
    rules = [f'.story .flow li[data-icon="{u}"] {{ --ico: {svg_mask(u)}; }}' for u in used]
    OUT.write_text('/* made by tools/flow_icons.py from src/assets/icons (Lucide, ISC; simple-icons, CC0). Do not edit. */\n'
                   + '\n'.join(rules) + '\n')
    print(f'wrote {OUT.relative_to(ROOT)} ({len(used)} icons)')


if __name__ == '__main__':
    tag_steps()
    write_css()
