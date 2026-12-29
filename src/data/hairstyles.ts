export type FadeCategory = 'skin' | 'taper' | 'drop-burst' | 'classic';

export interface GuardStep {
  zone: string;
  guard: string;
  lengthMm: string;
  heightPct: number;
  shade: string;
  note: string;
}

export interface Hairstyle {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  category: FadeCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  image: string;
  backdrop: string;
  surfaceTint: string;
  accent: string;
  price: number;
  durationMin: number;
  refreshDays: string;
  bestFor: string;
  finishProduct: string;
  topFinish: string;
  hairlineSpec: string;
  beardOption: string;
  guards: GuardStep[];
}

export interface BeardStyle {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  durationMin: number;
  description: string;
  careTip: string;
  finish: string;
}

export interface BarbershopService {
  id: string;
  name: string;
  category: string;
  durationMin: number;
  price: number;
  description: string;
}

export interface RealClientPhoto {
  id: string;
  title: string;
  angle: string;
  styleLabel: string;
  hairstyleId: string;
  serviceId: string;
  price: number;
  image: string;
  note: string;
}

export interface LangtangArea {
  id: string;
  name: string;
  fee: number;
  eta: string;
}

export interface SavedBooking {
  id: string;
  createdAt: string;
  hairstyleId: string;
  hairstyleName: string;
  hairstyleImage: string;
  serviceId: string;
  serviceName: string;
  areaId: string;
  areaName: string;
  areaFee: number;
  date: string;
  time: string;
  clientName: string;
  phone: string;
  address: string;
  notes: string;
  totalPrice: number;
  durationMin: number;
}

export const WHATSAPP_DISPLAY = '+234 916 007 0559';
export const WHATSAPP_URL = 'https://wa.me/2349160070559';
export const PHONE_URL = 'tel:+2349160070559';

export const LANGTANG_AREAS: LangtangArea[] = [
  { id: 'town-center', name: 'Langtang Town / Main Market', fee: 0, eta: '15–20 min' },
  { id: 'lowcost-kuffen', name: 'Lowcost / Kuffen', fee: 500, eta: '20 min' },
  { id: 'pilgani', name: 'Pilgani', fee: 1000, eta: '25–30 min' },
  { id: 'gazum', name: 'Gazum', fee: 1500, eta: '30–40 min' },
  { id: 'reak', name: 'Reak', fee: 1500, eta: '35–40 min' },
  { id: 'dadur-bapkwai', name: 'Dadur / Bapkwai', fee: 2000, eta: '40–50 min' },
  { id: 'other-langtang', name: 'Other Langtang North area', fee: 1500, eta: 'Confirmed on WhatsApp' },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const HAIRSTYLES: Hairstyle[] = [
  {
    id: 'high-skin-fade-waves',
    index: '01',
    name: 'Skin Cut & 360 Waves',
    shortLabel: 'Skin & Waves',
    category: 'skin',
    categoryLabel: 'Skin Fade',
    tagline: 'Clean Naija high skin blend with laid waves and razor front line',
    description:
      'Sharp high foil fade brought straight to your doorstep, smoothly blended into brushed 360 waves with crisp geometric corners and full sideburn fade.',
    image: '/src/assets/images/cut_skin_fade_waves_1798452176082.jpg',
    backdrop: '#E5DCCB',
    surfaceTint: '#EFE8DA',
    accent: '#2B241C',
    price: 8000,
    durationMin: 45,
    refreshDays: 'Every 10–14 days',
    bestFor: 'Oval, square & round faces',
    finishProduct: 'Shea wave cream & du-rag set',
    topFinish: '#1.5 with the grain',
    hairlineSpec: 'Straight-razor front bar & temples',
    beardOption: 'Seamless sideburn fade into full beard',
    guards: [
      { zone: 'Base', guard: 'Foil', lengthMm: '0.0 mm', heightPct: 18, shade: '#D7CBB6', note: 'Smooth bare-skin base cut around lower edge' },
      { zone: 'Lower blend', guard: '#0.5', lengthMm: '1.5 mm', heightPct: 36, shade: '#B2A48E', note: 'Lever-open flick for spotless transition' },
      { zone: 'Mid transition', guard: '#1.0', lengthMm: '3.0 mm', heightPct: 58, shade: '#6E6251', note: 'Removes bulk evenly along high ridge' },
      { zone: 'Crown tie-in', guard: '#1.5', lengthMm: '4.5 mm', heightPct: 78, shade: '#3D352B', note: 'Directional grain pass to keep waves intact' },
      { zone: 'Top waves', guard: 'Brush', lengthMm: '6.0 mm', heightPct: 100, shade: '#191613', note: 'Laid flat with warm towel finish' },
    ],
  },
  {
    id: 'low-taper-curls',
    index: '02',
    name: 'Low Taper & Coil Curls',
    shortLabel: 'Taper & Curls',
    category: 'taper',
    categoryLabel: 'Low Taper',
    tagline: 'Fresh temple and nape taper built around full natural curls',
    description:
      'A popular clean Lagos & Abuja favorite—keeps natural crown volume and full sides while delivering surgical sharpness around your ears, temples, and neckline.',
    image: '/src/assets/images/cut_taper_sponged_curls_1798452176726.jpg',
    backdrop: '#EAECE9',
    surfaceTint: '#F3F4F2',
    accent: '#1E2421',
    price: 10000,
    durationMin: 45,
    refreshDays: 'Every 14–18 days',
    bestFor: 'Oval, diamond & heart faces',
    finishProduct: 'Curl sponge & hydrating cream',
    topFinish: 'Hand-shaped coil top',
    hairlineSpec: 'Clean C-cup curve and natural front line',
    beardOption: 'Low temple fade into neat light stubble',
    guards: [
      { zone: 'Temple base', guard: 'Trimmer', lengthMm: '0.2 mm', heightPct: 16, shade: '#CFD4CF', note: 'Clean neckline and ear clearance' },
      { zone: 'Sideburn fade', guard: '#0.5', lengthMm: '1.5 mm', heightPct: 38, shade: '#A1A8A1', note: 'Tight half-inch temple taper' },
      { zone: 'Ear contour', guard: '#1.0', lengthMm: '3.0 mm', heightPct: 56, shade: '#666E67', note: 'Preserves thick natural side shape' },
      { zone: 'Side transition', guard: '#2.0', lengthMm: '6.0 mm', heightPct: 78, shade: '#39403A', note: 'Clipper-over-comb silhouette blend' },
      { zone: 'Coil crown', guard: 'Sponge', lengthMm: '35+ mm', heightPct: 100, shade: '#161A17', note: 'Defined bounce with light moisture finish' },
    ],
  },
  {
    id: 'burst-fade-twists',
    index: '03',
    name: 'Burst Fade & Twists',
    shortLabel: 'Burst & Twists',
    category: 'drop-burst',
    categoryLabel: 'Burst Fade',
    tagline: 'Rounded ear fade built for short two-strand twists or dreads',
    description:
      'High-detail radial fade curved smoothly around each ear while keeping clean parting and weight through the crown for twists, locs, or braided tops.',
    image: '/src/assets/images/cut_burst_fade_twists_1798452176877.jpg',
    backdrop: '#D5C9B6',
    surfaceTint: '#E5DCCD',
    accent: '#231D16',
    price: 12000,
    durationMin: 50,
    refreshDays: 'Every 12–16 days',
    bestFor: 'Oval, oblong & angular faces',
    finishProduct: 'Scalp oil mist & twist sheen',
    topFinish: 'Clean root parting around twists',
    hairlineSpec: 'Razor-sharp front taper line',
    beardOption: 'Sharp jawline trim with neat mustache',
    guards: [
      { zone: 'Ear arc', guard: 'Foil', lengthMm: '0.0 mm', heightPct: 18, shade: '#C4B69F', note: 'Clean semicircle pocket around the ear' },
      { zone: 'Inner burst', guard: '#0.5', lengthMm: '1.5 mm', heightPct: 38, shade: '#9C8E79', note: 'Balanced radial gradient in every angle' },
      { zone: 'Outer arc', guard: '#1.0', lengthMm: '3.0 mm', heightPct: 58, shade: '#655A4B', note: 'Clean separation below twist roots' },
      { zone: 'Back sweep', guard: '#1.5', lengthMm: '4.5 mm', heightPct: 76, shade: '#3A3229', note: 'Smooth tapered flow toward the nape' },
      { zone: 'Twist crown', guard: 'Detail', lengthMm: '45+ mm', heightPct: 100, shade: '#171411', note: 'Crisp hairline edge for bold contrast' },
    ],
  },
  {
    id: 'drop-fade-beard',
    index: '04',
    name: 'Drop Fade & Beard Gang',
    shortLabel: 'Drop & Beard',
    category: 'drop-burst',
    categoryLabel: 'Drop Fade',
    tagline: 'Curved drop fade paired with a full carved and faded beard',
    description:
      'Drops smoothly behind the ear to follow the shape of your head, matched up front with full beard-gang sculpting, hot towel prep, and straight-razor cheek alignment.',
    image: '/assets/clients/temple-bar.jpg',
    backdrop: '#C9CFD3',
    surfaceTint: '#DCE1E4',
    accent: '#1B2226',
    price: 15000,
    durationMin: 60,
    refreshDays: 'Every 10–14 days',
    bestFor: 'Round, square & oval faces',
    finishProduct: 'Rich beard oil & matte curl balm',
    topFinish: 'Tight textured curly crop',
    hairlineSpec: 'Razor edge-up aligned with beard cheeks',
    beardOption: 'Full steam-towel carve, fade & conditioning oil',
    guards: [
      { zone: 'Drop base', guard: 'Foil', lengthMm: '0.0 mm', heightPct: 18, shade: '#B6BFC4', note: 'Curved arc dropping neatly behind ear' },
      { zone: 'Beard tie-in', guard: '#0.5', lengthMm: '1.5 mm', heightPct: 38, shade: '#8C969C', note: 'Mirrored fade straight into cheek line' },
      { zone: 'Mid drop', guard: '#1.0', lengthMm: '3.0 mm', heightPct: 58, shade: '#5A6469', note: 'Preserves smooth back-of-head roundness' },
      { zone: 'Crown blend', guard: '#2.0', lengthMm: '6.0 mm', heightPct: 78, shade: '#333A3E', note: 'Even taper blending into top curls' },
      { zone: 'Crop top', guard: 'Shear', lengthMm: '18 mm', heightPct: 100, shade: '#14191C', note: 'Even height with crisp natural texture' },
    ],
  },
  {
    id: 'mid-fade-afro',
    index: '05',
    name: 'Afro Fade & Shape-Up',
    shortLabel: 'Afro Fade',
    category: 'skin',
    categoryLabel: 'Mid Fade',
    tagline: 'Balanced mid fade framing a clean rounded Nigerian afro',
    description:
      'Timeless everyday look built for neat symmetry. Smoothly fades the sides into a picked, even halo afro with a crisp straight-razor front line.',
    image: '/src/assets/images/cut_mid_fade_afro_1798452178153.jpg',
    backdrop: '#E5DAC8',
    surfaceTint: '#F0E7D8',
    accent: '#262119',
    price: 9000,
    durationMin: 45,
    refreshDays: 'Every 14–21 days',
    bestFor: 'All face shapes — everyday classic',
    finishProduct: 'Leave-in moisturizer & afro pick',
    topFinish: 'Hand-shaped dome crown',
    hairlineSpec: 'Straight natural forehead bar',
    beardOption: 'Neat cheek cleanup & even beard trim',
    guards: [
      { zone: 'Skin line', guard: 'Trimmer', lengthMm: '0.2 mm', heightPct: 16, shade: '#D2C6B2', note: 'Balanced start just above the ear' },
      { zone: 'Shadow zone', guard: '#0.5', lengthMm: '1.5 mm', heightPct: 36, shade: '#A79982', note: 'Soft dark-to-light fade band' },
      { zone: 'Mid wall', guard: '#1.5', lengthMm: '4.5 mm', heightPct: 58, shade: '#6A5F4D', note: 'Builds smooth side fullness' },
      { zone: 'Weight line', guard: '#3.0', lengthMm: '10 mm', heightPct: 78, shade: '#3C352B', note: 'Seamless tie-in up to rounded crown' },
      { zone: 'Afro crown', guard: 'Pick', lengthMm: '40+ mm', heightPct: 100, shade: '#191612', note: 'Precision picked & trimmed symmetry' },
    ],
  },
  {
    id: 'precision-buzz-lineup',
    index: '06',
    name: 'Gorilla Cut & Razor Line',
    shortLabel: 'Gorilla Cut',
    category: 'classic',
    categoryLabel: 'Classic Cut',
    tagline: 'Low even velvet cut paired with sharp temple carving and goatee',
    description:
      'Clean, sharp, and low-stress for hot Nigerian weather. Uniform even grain across the head with surgical straight-razor line-up and beard/goatee detailing.',
    image: '/src/assets/images/cut_buzz_razor_line_1798452178393.jpg',
    backdrop: '#D3D6D3',
    surfaceTint: '#E4E6E3',
    accent: '#1D1F1D',
    price: 7000,
    durationMin: 35,
    refreshDays: 'Every 7–12 days',
    bestFor: 'Square, oval & strong-jaw faces',
    finishProduct: 'Cooling spirit & soothing balm',
    topFinish: '#1.5 velvet even grain',
    hairlineSpec: 'Surgical straight-razor temple symmetry',
    beardOption: 'Sharp mustache & carved goatee finish',
    guards: [
      { zone: 'Neck taper', guard: 'Trimmer', lengthMm: '0.2 mm', heightPct: 20, shade: '#BFC3BF', note: 'Clean nape fade and neckline polish' },
      { zone: 'Temple fade', guard: '#0.5', lengthMm: '1.5 mm', heightPct: 40, shade: '#949994', note: 'Subtle crisp lift near sideburns' },
      { zone: 'Side blend', guard: '#1.0', lengthMm: '3.0 mm', heightPct: 60, shade: '#616661', note: 'Even contour along upper ridge' },
      { zone: 'Crown grain', guard: '#1.5', lengthMm: '4.5 mm', heightPct: 82, shade: '#363A36', note: 'Multi-pass uniform velvet level' },
      { zone: 'Razor finish', guard: 'Blade', lengthMm: '0.0 mm', heightPct: 100, shade: '#151715', note: 'Warm lather straight-razor carving' },
    ],
  },
];

export const BEARD_STYLES: BeardStyle[] = [
  {
    id: 'full-beard-gang',
    name: 'Full Beard Gang Sculpt',
    subtitle: 'Dense, balanced & sharp-edged',
    price: 6000,
    durationMin: 25,
    description:
      'Sideburns smoothly tapered into your hairline, cheek lines carved with a fresh straight blade, bottom neck cleanly shaped, and finished with rich beard oil.',
    careTip: 'Brush downward morning and night after applying 3–4 drops of light oil.',
    finish: 'Steam towel + razor edge + cedar oil',
  },
  {
    id: 'tapered-stubble',
    name: 'Clean Stubble & Cheek Carve',
    subtitle: 'Crisp corporate & everyday finish',
    price: 4500,
    durationMin: 20,
    description:
      'Uniform #1 or #1.5 guard length across the jaw paired with clean razor cheek lines and crisp mustache alignment for an effortless, sharp silhouette.',
    careTip: 'Touch up neck and cheeks every 6–7 days to stay sharp.',
    finish: 'Cooling witch hazel + soothing balm',
  },
  {
    id: 'goatee-mustache',
    name: 'Carved Goatee & Mustache',
    subtitle: 'Classic sharp chin framing',
    price: 4000,
    durationMin: 20,
    description:
      'Clean-shaven cheeks with tightly sculpted mustache and chin symmetry—ideal pairing for Gorilla Cut, Skin Cut, or fresh Waves.',
    careTip: 'Pat dry after rinsing and soften the chin hair with beard butter.',
    finish: 'Hot towel prep + clean foil cheeks',
  },
  {
    id: 'beard-dye-enhance',
    name: 'Beard Trim & Natural Tint',
    subtitle: 'Fuller, camera-ready finish',
    price: 7500,
    durationMin: 35,
    description:
      'Full precision trim and razor carving topped off with subtle, natural-looking dark dye enhancement that fills light spots without harsh lines.',
    careTip: 'Avoid heavy scrubbing for 24 hours so color sets cleanly.',
    finish: 'Precision trim + natural dye + oil seal',
  },
];

export const SERVICES: BarbershopService[] = [
  {
    id: 'signature-fade',
    name: 'Home Fade & Razor Line-Up',
    category: 'Hair',
    durationMin: 45,
    price: 8000,
    description:
      'Skin cut, low taper, or afro fade done at your home with fresh blade, consultation, and clean razor line-up.',
  },
  {
    id: 'cut-beard-sculpt',
    name: 'Full Cut & Beard Gang Sculpt',
    category: 'Hair & Beard',
    durationMin: 60,
    price: 15000,
    description:
      'Any signature fade paired with hot-towel beard carving, faded sideburns, cheek symmetry, and conditioning beard oil.',
  },
  {
    id: 'twist-fade',
    name: 'Burst Fade & Twists Detail',
    category: 'Specialty',
    durationMin: 50,
    price: 12000,
    description:
      'Clean radial burst or drop fade cut around two-strand twists, locs, or coils with neat hairline finishing.',
  },
  {
    id: 'buzz-lineup',
    name: 'Gorilla Cut & Edge-Up',
    category: 'Hair',
    durationMin: 35,
    price: 7000,
    description:
      'Even low velvet cut across the crown, tapered temples, cooling aftershave, and sharp neckline cleanup.',
  },
  {
    id: 'beard-ritual',
    name: 'Beard Grooming Only (Home Visit)',
    category: 'Beard',
    durationMin: 25,
    price: 5500,
    description:
      'Dedicated beard trim, hot towel compress, fresh straight-razor line-up, and nourishing oil finish at your door.',
  },
  {
    id: 'lineup-refresh',
    name: 'Carving & Black Dye Enhancement',
    category: 'Maintenance',
    durationMin: 30,
    price: 6000,
    description:
      'Quick between-cut front line-up, nape cleanup, and natural dark hairline/beard enhancement.',
  },
];

export const REAL_CLIENT_PHOTOS: RealClientPhoto[] = [
  {
    id: 'real-front-lineup',
    title: 'Sharp Front Line-Up',
    angle: 'Front view',
    styleLabel: 'Gorilla Cut & Razor Line',
    hairstyleId: 'precision-buzz-lineup',
    serviceId: 'buzz-lineup',
    price: 7000,
    image: '/assets/clients/front-lineup.jpg',
    note: 'Clean square forehead bar and balanced temple corners done outdoors during a home visit.',
  },
  {
    id: 'real-side-fade',
    title: 'Clean Low Skin Fade',
    angle: 'Side profile',
    styleLabel: 'Skin Cut & Even Top',
    hairstyleId: 'high-skin-fade-waves',
    serviceId: 'signature-fade',
    price: 8000,
    image: '/assets/clients/side-fade.jpg',
    note: 'Smooth skin-to-crown blend with razor-defined temple bar and tidy ear clearance.',
  },
  {
    id: 'real-smile-cut',
    title: 'Fresh Home Service Cut',
    angle: 'Portrait finish',
    styleLabel: 'Low Taper & Crisp Bar',
    hairstyleId: 'low-taper-curls',
    serviceId: 'signature-fade',
    price: 8000,
    image: '/assets/clients/smile-cut.jpg',
    note: 'Natural even cut with crisp hairline framing—finished right at the client’s compound.',
  },
  {
    id: 'real-temple-bar',
    title: 'Temple Fade Detail',
    angle: 'Close side profile',
    styleLabel: 'Skin Cut & Temple Bar',
    hairstyleId: 'high-skin-fade-waves',
    serviceId: 'signature-fade',
    price: 8000,
    image: '/assets/clients/temple-bar.jpg',
    note: 'Close-up look at the smooth gradient fade and sharp straight-razor side corner.',
  },
  {
    id: 'real-boys-low-fade',
    title: 'Neat Classic Low Cut',
    angle: 'Youth cut · Side view',
    styleLabel: 'Gorilla Cut & Soft Fade',
    hairstyleId: 'precision-buzz-lineup',
    serviceId: 'buzz-lineup',
    price: 7000,
    image: '/assets/clients/boys-low-fade.jpg',
    note: 'Even, school-ready low cut with gentle temple tapering and clean neckline.',
  },
  {
    id: 'real-nape-blend',
    title: 'Natural Nape & Back Taper',
    angle: 'Back view',
    styleLabel: 'Afro / Even Cut Finish',
    hairstyleId: 'mid-fade-afro',
    serviceId: 'signature-fade',
    price: 8000,
    image: '/assets/clients/nape-blend.jpg',
    note: 'Balanced crown density transitioning seamlessly down to a clean tapered neckline.',
  },
];

export const TIME_SLOTS = [
  '08:30',
  '10:00',
  '11:30',
  '13:00',
  '14:30',
  '16:00',
  '17:30',
  '19:00',
];

export const FADE_FILTERS: Array<{ id: 'all' | FadeCategory; label: string }> = [
  { id: 'all', label: 'All cuts' },
  { id: 'skin', label: 'Skin & Afro' },
  { id: 'taper', label: 'Low Taper' },
  { id: 'drop-burst', label: 'Drop & Burst' },
  { id: 'classic', label: 'Gorilla Cut' },
];
