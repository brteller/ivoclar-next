/**
 * Tetric® plus copy for the US sites (Dec 2026 product-led update).
 *
 * The sites lead with the Tetric plus universal composite (replacing the
 * earlier "superhero" Tetric Line campaign). Copy mirrors the Tetric plus
 * build on canadatetric.com, English only.
 *
 * Citation markers [1]–[8] point at TETRIC_PLUS_FOOTNOTES. When a site also
 * shows the legacy Tetric Line products, their markers are shifted with
 * shiftLineCitations() so both reference lists can share one page.
 */

/** US Tetric plus product page on ivoclar.com (verified Dec 10, 2026). */
export const TETRIC_PLUS_URL = 'https://www.ivoclar.com/en_us/products/composites/tetric-plus';

export const HERO_BG_IMAGE = '/images/products/tetric-plus-hero-bg.jpg';
export const HERO_PRODUCT_IMAGE = '/images/products/tetric-plus-hero.jpg';
export const TETRIC_PLUS_LINEUP_IMAGE = '/images/products/tetric-plus-lineup.jpg';

export const COUNT_ON = [
  ['5', 'cavity classes'],
  ['4', 'shades'],
  ['3', 'seconds curing'],
  ['2', 'viscosities'],
  ['1', 'universal composite'],
];

export const TP = {
  slogan: 'Making People Smile',
  heroSublineDefault: 'The simplified universal composite.',
  heroSublineCategory: (category) => `Tetric® plus for ${category}.`,
  heroSublineLocation: (category, place) => `Tetric® plus ${category} in ${place}.`,
  introHeading: 'Your composite shouldn’t be one of your challenges',
  introBody:
    'Tetric® plus is the new simplified universal composite. It meets all your requirements for a high-quality universal composite while offering greater efficiency and simplicity.',
  introBlue:
    'With just four shades and layers of up to 4 mm[2], Tetric plus delivers the same trusted performance as conventional composites — meeting every requirement, with handling that more than 90% of dentists rated as “very good” or “good”[1]. Easy shade selection and consistent curing times facilitate your treatment workflow, so you can save time and money.',
  estheticsBullets: [
    'Just four shades cover all 16 VITA* classical shades and Bleach',
    'Pronounced chameleon effect blends almost seamlessly with the surrounding tooth',
    'Enamel-like translucency after curing makes it suitable for the anterior region',
    'Quickly polishes to a brilliant, long-lasting high-gloss finish',
  ],
  qualityBullets: [
    'High flexural strength[4] (133 MPa) and compressive strength (375 MPa) for high strength',
    'Reliable curing[4] of layers up to 4 mm in thickness, ensuring strength and longevity',
    'Low shrinkage stress for a reduced risk of marginal gaps',
    'High radiopacity[4] (>200% Al) for easy diagnostics, with low wear and low water absorption',
  ],
  efficiencyBullets: [
    'Layers of up to 4 mm reduce the number of increments needed',
    'Consistent, short curing times starting from 3 seconds[6]',
    'Four shades for all cavity classes mean fewer orders, less stock and fewer expired products',
  ],
  flowableEfficiencyBullet:
    'Tetric plus Flow and Tetric plus Fill can be effectively combined for an efficient workflow',
  benefitsHeadline: 'Why Tetric® plus',
  benefits: [
    'One universal composite for all five cavity classes',
    'Just four shades cover all 16 VITA* classical shades and Bleach',
    'Layers of up to 4 mm[2] for fewer increments and higher efficiency',
    'Curing times from 3 seconds[6] for a faster workflow',
    'Two viscosities — sculptable Fill and flowable Flow',
    'Low shrinkage stress for reliable, esthetic results',
  ],
  topQualityHeading: 'Top quality down the line',
  topQualitySub: 'Tetric® plus meets all the criteria essential for high-quality restorations.',
  technologies: [
    {
      title: 'Effective Shrinkage Compensation Technology',
      body: 'A patented chain controller combined with a low-elasticity filler minimizes both volumetric shrinkage and shrinkage stress, with reliable performance in 4-mm increments.',
    },
    {
      title: 'Optimized 4-Filler Technology',
      body: 'Spherical and non-spherical fillers provide smooth, easy handling and quickly polish to a brilliant, long-lasting high-gloss finish.',
    },
    {
      title: 'New, Improved Cannulas',
      body: 'Redesigned internal geometry eliminates air bubbles for smooth dispensing — 0.9 mm for precise placement and 1.2 mm for efficient bulk application up to 4 mm.',
    },
  ],
  stats: [
    { value: '90%', label: 'of dentists rated the handling as “very good” or “good”', cite: '[1]' },
    { value: '80%', label: 'give excellent ratings for shade matching', cite: '[3]' },
    { value: '92%', label: 'reported high satisfaction with the cushioning effect', cite: '[5]' },
  ],
  cavityHeading: 'Esthetics for five cavity classes',
  cavityBody:
    'Two viscosities are all you need for an efficient restorative workflow across cavity classes I, II, III, IV and V — in layers of up to 4 mm[2], with esthetics that are also suitable for the anterior region.',
  cavityImageAlt: 'Tetric plus Fill and Tetric plus Flow for Class I–V restorations',
  buyHeading: 'Count on Tetric® plus',
};

export const TETRIC_PLUS_PRODUCTS = [
  {
    id: 'tetric-plus-fill',
    name: 'Tetric® plus Fill',
    tagline: 'Sculptable viscosity for all five cavity classes',
    description:
      'Tetric plus Fill is the sculptable viscosity of the simplified universal composite. Its sculptable consistency adapts well to cavity walls while staying stable when handled, so you can build anatomical structures with confidence. With layers of up to 4 mm[2] and just four shades for all cavity classes, it combines high-quality restorations with greater efficiency and simplicity.',
    featuresSubhead: 'Esthetics – Quality – Efficiency',
    features: [
      'Sculptable viscosity that adapts well to cavity walls',
      'Reliable curing in increments of up to 4 mm[2] in thickness',
      'More than 90% of dentists rated the handling as “very good” or “good”[1]',
      '92% of dentists reported high satisfaction with the cushioning effect[5]',
      'Optimized 4-filler technology for easy handling and quick polishing',
      'Viscosity can be lowered by warming the syringe to up to 68 °C if desired',
    ],
    faqQuestion: 'Can Tetric plus Fill be warmed up?',
    faqAnswer:
      'Yes. You can safely heat Tetric plus Fill in a dental composite warmer to up to 68 °C to achieve a lower viscosity. The mechanical properties will not be affected.',
    specs: [
      { label: 'Type', value: 'Sculptable universal composite' },
      { label: 'Cavity classes', value: 'I, II, III, IV, V' },
      { label: 'Maximum layer thickness', value: '4 mm[2]' },
      { label: 'Shades', value: 'A2, A3, A3.5 and Bleach plus' },
    ],
    image: '/images/products/tetric-plus-fill.jpg',
    learnMoreUrl: '#contact',
  },
  {
    id: 'tetric-plus-flow',
    name: 'Tetric® plus Flow',
    tagline: 'Exceptional universal flowable viscosity',
    description:
      'Tetric plus Flow delivers exceptional universal viscosity thanks to its thixotropic properties: precise application with high stability, plus good flowability for fast volume replacement. It adapts to cavity walls with a self-levelling effect, and even with 4-mm layers no additional covering layer is required[7] for non-load-bearing restorations.',
    featuresSubhead: 'Esthetics – Quality – Efficiency',
    features: [
      'Universal viscosity thanks to exceptional thixotropic properties',
      'Precise application with high stability and good flowability',
      'Adapts to cavity walls and has a self-levelling effect',
      'Reliable curing in layers of up to 4 mm[2] — no covering layer required[7]',
      'New, improved cannulas with redesigned internal geometry eliminate air bubbles',
      'Two cannula sizes: 0.9 mm for precise placement and 1.2 mm for efficient bulk application',
    ],
    faqQuestion: 'Which cannula size should I use?',
    faqAnswer:
      'Use the 0.9-mm cannula for precise application, e.g. in Class V restorations, and the 1.2-mm cannula for efficient volume replacement in larger cavities with layer thicknesses of up to 4 mm.',
    specs: [
      { label: 'Type', value: 'Flowable universal composite' },
      { label: 'Cavity classes', value: 'I, II, III, IV, V' },
      { label: 'Maximum layer thickness', value: '4 mm[2]' },
      { label: 'Shades', value: 'A2, A3, A3.5 and Bleach plus' },
    ],
    image: '/images/products/tetric-plus-flow.jpg',
    learnMoreUrl: '#contact',
  },
  {
    id: 'tetric-plus-curing',
    name: 'Curing & light exposure',
    tagline: 'Short, consistent curing times from 3 seconds',
    description:
      'Tetric plus offers the shortest and most consistent curing times[8] so you can fully focus on the treatment. In combination with Adhese® Universal and Bluephase® PowerCure, you benefit from a coordinated portfolio with consistent curing times starting from 3 seconds.',
    exposureTable: {
      headers: ['Light intensity (mW/cm²)', 'Exposure time', 'Example curing light'],
      rows: [
        ['500–1,000', '10 s', 'e.g. Bluephase G4'],
        ['≥ 1,000', '10 s', 'e.g. Bluephase PowerCure'],
        ['2,700–3,300', '3 s[6]', 'Bluephase PowerCure (3sCure)'],
      ],
      footnote:
        'With Bluephase PowerCure in the 3sCure mode. Only suitable for Class I and II restorations in the posterior region, light cured from the occlusal aspect.',
    },
    specs: [
      { label: 'Shortest curing time', value: '3 s[6]' },
      { label: 'Maximum layer thickness', value: '4 mm[2]' },
      { label: 'Coordinated with', value: 'Adhese Universal + Bluephase PowerCure' },
    ],
    image: TETRIC_PLUS_LINEUP_IMAGE,
    learnMoreUrl: '#contact',
  },
];

export const TETRIC_PLUS_FOOTNOTES = [
  { id: 1, text: 'Internal study based on over 170 participants. More than 90% of participants rated the handling as “very good” or “good”.' },
  { id: 2, text: 'Apply the shade A3.5 plus with a maximum layer thickness of 3.5 mm and light cure for 3 s or 5 s.' },
  { id: 3, text: 'Internal study based on over 170 participants. 81% rated the shade matching as “exact” or “strong”.' },
  { id: 4, text: 'According to ISO 4049.' },
  { id: 5, text: 'Internal study based on over 170 participants. 92% reported experiencing “no” or “hardly noticeable deformations”.' },
  { id: 6, text: 'With Bluephase® PowerCure in the 3sCure mode (light intensity of 2,700–3,300 mW/cm²). Only suitable for Class I and II restorations in the posterior region, light cured from the occlusal aspect.' },
  { id: 7, text: 'For load-bearing restorations, apply a covering layer of a sculptable composite.' },
  { id: 8, text: 'Compared to competitors.' },
];

/** Legacy Tetric Line reference ids -> ids after the eight Tetric plus references. */
export const LINE_CITE_MAP = { 1: 9, 2: 10, 3: 11, 4: 12, 5: 13, 6: 14, 7: 15, 14: 16 };

export function shiftLineCitations(value) {
  if (typeof value === 'string') {
    return value.replace(/\[(\d+(?:\s*,\s*\d+)*)\]/g, (_, ids) =>
      `[${ids.split(',').map((s) => LINE_CITE_MAP[s.trim()] ?? s.trim()).join(', ')}]`
    );
  }
  if (Array.isArray(value)) return value.map(shiftLineCitations);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === 'image' || k === 'id' ? v : shiftLineCitations(v)]));
  }
  return value;
}

export function shiftLineFootnotes(footnotes) {
  return footnotes.map((fn) => ({ ...fn, id: LINE_CITE_MAP[fn.id] ?? fn.id }));
}
