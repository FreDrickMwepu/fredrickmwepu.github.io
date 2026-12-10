// Small icons for the Tools lists: brand marks from simple-icons (src/assets/icons/brand, CC0)
// and plain line icons from Lucide (src/assets/icons/ui, ISC) for tools that have no logo.
// Both are drawn in the text colour, so they sit quietly in the chips.

const raw = import.meta.glob<string>('../assets/icons/**/*.svg', { query: '?raw', import: 'default', eager: true });

/** An icon as inline SVG markup ("brand/figma", "ui/printer"), or undefined if there's no such file. */
export function iconSvg(name: string, className = 'ico'): string | undefined {
  const svg = raw[`../assets/icons/${name}.svg`];
  if (!svg) return undefined;
  const brand = name.startsWith('brand/');
  return svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<svg[^>]*>/, (tag) =>
      tag
        .replace(/\s(?:width|height|class|role)="[^"]*"/g, '')
        .replace('<svg', `<svg class="${className}" aria-hidden="true" focusable="false"${brand ? ' fill="currentColor"' : ''}`),
    )
    .trim();
}

// tool name (lower case) -> icon; anything not listed gets the wrench
const toolIcons: Record<string, string> = {
  'fusion 360': 'brand/autodesk',
  solidworks: 'brand/dassaultsystemes',
  easyeda: 'brand/easyeda',
  'google colab': 'brand/googlecolab',
  tensorflow: 'brand/tensorflow',
  pytorch: 'brand/pytorch',
  yolo: 'ui/scan-eye',
  'vs code': 'brand/visualstudiocode',
  pycharm: 'brand/pycharm',
  'arduino ide': 'brand/arduino',
  figma: 'brand/figma',
  python: 'brand/python',
  blender: 'brand/blender',
  eevee: 'brand/blender',
  kicad: 'brand/kicad',
  'kicad renders': 'brand/kicad',
  esp32: 'brand/espressif',
  'esp32-s3': 'brand/espressif',
  arduino: 'brand/arduino',
  'three.js': 'brand/threedotjs',
  tinkercad: 'brand/tinkercad',
  opencv: 'brand/opencv',
  'bambu lab': 'brand/bambulab',
  'bambu lab a1 mini': 'brand/bambulab',
  'bambu studio': 'brand/bambulab',
  webgl: 'brand/webgl',
  typescript: 'brand/typescript',
  'tailwind css': 'brand/tailwindcss',
  scratch: 'brand/scratch',
  react: 'brand/react',
  'raspberry pi': 'brand/raspberrypi',
  javascript: 'brand/javascript',
  flutter: 'brand/flutter',
  dart: 'brand/dart',
  'cloudflare workers ai': 'brand/cloudflareworkers',
  'c++': 'brand/cplusplus',
  'embedded c++': 'brand/cplusplus',
  '3d printing': 'ui/printer',
  yolo11: 'ui/scan-eye',
  'computer vision': 'ui/eye',
  'pose estimation': 'ui/person-standing',
  'hand tracking': 'ui/hand',
  'web serial': 'ui/usb',
  'video tutorials': 'ui/video',
  touchdesigner: 'ui/workflow',
  'technical drawings': 'ui/pencil-ruler',
  cad: 'ui/pen-tool',
  'stable-baselines3': 'ui/brain',
  mujoco: 'ui/atom',
  sensors: 'ui/radar',
  iot: 'ui/wifi',
  pcbway: 'ui/circuit-board',
  'laser cutting': 'ui/zap',
  'lego spike prime': 'ui/blocks',
  'block coding': 'ui/puzzle',
  hyperframes: 'ui/clapperboard',
  drones: 'ui/plane',
};

export function toolIcon(tool: string): string {
  return iconSvg(toolIcons[tool.trim().toLowerCase()] ?? 'ui/wrench')!;
}
