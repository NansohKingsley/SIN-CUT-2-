export type HeadStyleKind =
  | 'skin-fade-waves'
  | 'taper-curls'
  | 'burst-twists'
  | 'drop-fade-beard'
  | 'mid-afro'
  | 'gorilla-buzz'
  | 'nape-taper';

export type CameraViewKey = 'front' | 'left' | 'right' | 'back';

export interface QuadrantSpec {
  col: 0 | 1;
  row: 0 | 1;
  mirror?: boolean;
}

export interface HeadStylePreset {
  kind: HeadStyleKind;
  hairstyleId: string;
  serviceId: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  highlight: string;
  idealCamera: CameraViewKey;
  /** Photorealistic seamless 2x2 studio turnaround sheet */
  sheetUrl: string;
  /** Exact quadrant mapping verified against generated turnaround sheets */
  quadrants: Record<CameraViewKey, QuadrantSpec>;
}

const SHEET_SKIN_WAVES = '/src/assets/images/real_head_skin_waves_1798461235623.jpg';
const SHEET_TAPER_CURLS = '/src/assets/images/real_head_taper_curls_1798461236125.jpg';
const SHEET_BURST_TWISTS = '/src/assets/images/real_head_burst_twists_1798461237793.jpg';
const SHEET_DROP_BEARD = '/src/assets/images/real_head_drop_beard_1798461239136.jpg';
const SHEET_MID_AFRO = '/src/assets/images/real_head_mid_afro_1798461241080.jpg';
const SHEET_GORILLA_BUZZ = '/src/assets/images/real_head_gorilla_buzz_1798461241232.jpg';

export const STUDIO_PRESETS: HeadStylePreset[] = [
  {
    kind: 'skin-fade-waves',
    hairstyleId: 'high-skin-fade-waves',
    serviceId: 'signature-fade',
    title: 'Skin Cut & 360 Waves',
    shortLabel: 'Skin & Waves',
    subtitle: 'Low Skin Fade & 360 Waves',
    highlight: 'Zero-skin sides rising seamlessly into glossy compressed 360 waves.',
    idealCamera: 'front',
    sheetUrl: SHEET_SKIN_WAVES,
    quadrants: {
      front: { col: 0, row: 0 },
      left: { col: 1, row: 0 },
      back: { col: 0, row: 1 },
      right: { col: 1, row: 1 },
    },
  },
  {
    kind: 'taper-curls',
    hairstyleId: 'low-taper-curls',
    serviceId: 'signature-fade',
    title: 'Low Taper & Coil Curls',
    shortLabel: 'Taper & Curls',
    subtitle: 'Low Taper Fade & Sponged Curls',
    highlight: 'Defined temple & nape taper keeping dense natural curls full on top.',
    idealCamera: 'left',
    sheetUrl: SHEET_TAPER_CURLS,
    quadrants: {
      front: { col: 0, row: 0 },
      right: { col: 1, row: 0 },
      back: { col: 0, row: 1 },
      left: { col: 1, row: 1 },
    },
  },
  {
    kind: 'burst-twists',
    hairstyleId: 'burst-fade-twists',
    serviceId: 'twist-fade',
    title: 'Burst Fade & Twists',
    shortLabel: 'Burst & Twists',
    subtitle: 'Radial Burst Fade & Two-Strand Twists',
    highlight: 'Semicircle bald blend curving cleanly around both ears with sculpted twists.',
    idealCamera: 'left',
    sheetUrl: SHEET_BURST_TWISTS,
    quadrants: {
      front: { col: 0, row: 0 },
      left: { col: 1, row: 0 },
      back: { col: 0, row: 1 },
      right: { col: 1, row: 1, mirror: true },
    },
  },
  {
    kind: 'drop-fade-beard',
    hairstyleId: 'drop-fade-beard',
    serviceId: 'cut-beard-sculpt',
    title: 'Drop Fade & Beard Gang',
    shortLabel: 'Drop & Beard',
    subtitle: 'Drop Fade & Full Beard Sculpt',
    highlight: 'Drops cleanly behind the ear and connects smoothly into a carved beard.',
    idealCamera: 'right',
    sheetUrl: SHEET_DROP_BEARD,
    quadrants: {
      front: { col: 0, row: 0 },
      right: { col: 1, row: 0 },
      back: { col: 0, row: 1 },
      left: { col: 1, row: 1 },
    },
  },
  {
    kind: 'mid-afro',
    hairstyleId: 'mid-fade-afro',
    serviceId: 'signature-fade',
    title: 'Afro Fade & Shape-Up',
    shortLabel: 'Afro Fade',
    subtitle: 'Mid Skin Fade & Sculpted Afro',
    highlight: 'Balanced mid-level fade lifting a rounded, crisp afro crown.',
    idealCamera: 'front',
    sheetUrl: SHEET_MID_AFRO,
    quadrants: {
      front: { col: 0, row: 0 },
      left: { col: 1, row: 0 },
      back: { col: 0, row: 1 },
      right: { col: 1, row: 1 },
    },
  },
  {
    kind: 'gorilla-buzz',
    hairstyleId: 'precision-buzz-lineup',
    serviceId: 'buzz-lineup',
    title: 'Gorilla Cut & Razor Line',
    shortLabel: 'Gorilla Cut',
    subtitle: 'Gorilla Cut & Razor Line-Up',
    highlight: 'Even velvety crown with laser-straight forehead line and clean temples.',
    idealCamera: 'front',
    sheetUrl: SHEET_GORILLA_BUZZ,
    quadrants: {
      front: { col: 0, row: 0 },
      right: { col: 1, row: 0 },
      back: { col: 0, row: 1 },
      left: { col: 1, row: 1 },
    },
  },
];

export function resolveHeadPreset(
  hairstyleId: string,
  title: string,
  itemId?: string
): HeadStylePreset {
  const key = `${itemId || ''} ${hairstyleId} ${title}`.toLowerCase();

  if (key.includes('nape') || key.includes('back')) {
    return {
      ...STUDIO_PRESETS[5],
      kind: 'nape-taper',
      title,
      subtitle: 'Tapered Neckline & Clean Nape',
      highlight: 'Crisp rear taper blending seamlessly up into low velvet hair.',
      idealCamera: 'back',
    };
  }

  if (key.includes('burst') || key.includes('twist')) {
    return { ...STUDIO_PRESETS[2], title };
  }

  if (key.includes('beard') || key.includes('drop') || key.includes('temple')) {
    return { ...STUDIO_PRESETS[3], title };
  }

  if (key.includes('curl') || key.includes('sponge') || key.includes('taper')) {
    return { ...STUDIO_PRESETS[1], title };
  }

  if (key.includes('afro') || key.includes('mid')) {
    return { ...STUDIO_PRESETS[4], title };
  }

  if (
    key.includes('gorilla') ||
    key.includes('buzz') ||
    key.includes('youth') ||
    key.includes('edge')
  ) {
    return { ...STUDIO_PRESETS[5], title };
  }

  return { ...STUDIO_PRESETS[0], title };
}
