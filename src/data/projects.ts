export type ProjectCategory =
  | 'Reels'
  | 'Brand Films'
  | 'Commercials'
  | 'Events'
  | 'Cinematic Videos'

export const PORTFOLIO_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Reels',
  'Brand Films',
  'Commercials',
  'Events',
  'Cinematic Videos',
] as const

export interface PortfolioProject {
  id: string
  index: string
  title: string
  subtitle: string
  category: ProjectCategory
  year: string
  duration: string
  aspectRatio: '16:9' | '9:16' | '2.39:1' | '4:5'
  fps: string
  resolution: string
  featured: boolean
  isPlaceholder: true
  // Replace videoSrc & posterSrc with your actual files inside /public/media/
  videoSrc: string
  posterSrc: string
  expectedPath: string
  accentFrom: string
  accentVia: string
  accentTo: string
  summary: string
  role: string[]
  deliverables: string[]
  colorNote: string
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'reel-slot-01',
    index: '01',
    title: 'Kinetic Street Reel — Slot 01',
    subtitle: 'Replaceable High-Retention Vertical Cut',
    category: 'Reels',
    year: '2026',
    duration: '00:32',
    aspectRatio: '9:16',
    fps: '60 FPS',
    resolution: '4K Vertical',
    featured: true,
    isPlaceholder: true,
    videoSrc: '',
    posterSrc: '',
    expectedPath: '/public/media/reels/reel-01.mp4',
    accentFrom: '#0c1c3d',
    accentVia: '#1f4ea8',
    accentTo: '#090b12',
    summary:
      'Placeholder project slot reserved for a flagship Instagram Reel. Showcase whip-pan speed ramps, beat-synced sound hits, kinetic captions, and punchy color separation.',
    role: ['Offline Edit', 'Speed Ramping', 'Sound Design', 'Color Grade'],
    deliverables: ['9:16 Instagram Reel', 'Clean Textless Master', 'Cover Frame'],
    colorNote: 'Cool shadow toe · crisp silver skin roll-off · electric highlight bias',
  },
  {
    id: 'brand-film-slot-02',
    index: '02',
    title: 'Flagship Brand Film — Slot 02',
    subtitle: 'Replaceable Founder / Brand Anthem',
    category: 'Brand Films',
    year: '2026',
    duration: '01:48',
    aspectRatio: '2.39:1',
    fps: '24 FPS',
    resolution: '4K Anamorphic',
    featured: true,
    isPlaceholder: true,
    videoSrc: '',
    posterSrc: '',
    expectedPath: '/public/media/brand-films/brand-01.mp4',
    accentFrom: '#101521',
    accentVia: '#2c3d59',
    accentTo: '#06070a',
    summary:
      'Placeholder project slot for a long-form brand story. Built for narrative pacing, atmospheric voiceover, tactile close-ups, and anamorphic widescreen framing.',
    role: ['Direction', 'Cinematography', 'Narrative Edit', 'Color Grading'],
    deliverables: ['2.39:1 Hero Film', '60s Social Cutdown', '3× 15s Teasers'],
    colorNote: 'Film-emulation contrast curve · muted steel blues · subtle halation',
  },
  {
    id: 'commercial-slot-03',
    index: '03',
    title: 'Product Launch Spot — Slot 03',
    subtitle: 'Replaceable Commercial Campaign',
    category: 'Commercials',
    year: '2026',
    duration: '00:45',
    aspectRatio: '16:9',
    fps: '24 / 120 FPS',
    resolution: '4K ProRes',
    featured: true,
    isPlaceholder: true,
    videoSrc: '',
    posterSrc: '',
    expectedPath: '/public/media/commercials/commercial-01.mp4',
    accentFrom: '#0c1628',
    accentVia: '#3d79e0',
    accentTo: '#08090d',
    summary:
      'Placeholder slot for a commercial ad film. Ideal for high-speed tabletop lighting, razor-sharp match cuts, motion-tracked callouts, and sonic logo timing.',
    role: ['Concept Edit', 'Macro Motion', 'Motion Graphics', 'Audio Mix'],
    deliverables: ['16:9 Ad Master', '9:16 Paid Social Cut', '4:5 Feed Cut'],
    colorNote: 'High-clarity neutral blacks · specular metallic sheen',
  },
  {
    id: 'event-slot-04',
    index: '04',
    title: 'Aftermovie Showcase — Slot 04',
    subtitle: 'Replaceable Live Event & Concert Film',
    category: 'Events',
    year: '2026',
    duration: '01:12',
    aspectRatio: '16:9',
    fps: '60 FPS',
    resolution: '4K 10-Bit',
    featured: true,
    isPlaceholder: true,
    videoSrc: '',
    posterSrc: '',
    expectedPath: '/public/media/events/event-01.mp4',
    accentFrom: '#171923',
    accentVia: '#394661',
    accentTo: '#07080b',
    summary:
      'Placeholder slot for a concert, launch night, or festival aftermovie. Designed around crowd energy, strobe transitions, natural ambience layered with music drops.',
    role: ['On-Site Shoot', 'Same-Day Assembly', 'Sound Risers', 'Color Grade'],
    deliverables: ['Hero Aftermovie', 'Next-Day Recap Reel', 'Highlight Stills'],
    colorNote: 'Deep stage contrast · controlled neon highlights · crisp grain',
  },
  {
    id: 'cinematic-slot-05',
    index: '05',
    title: 'Nocturne Visual Essay — Slot 05',
    subtitle: 'Replaceable Atmospheric Cinema Piece',
    category: 'Cinematic Videos',
    year: '2026',
    duration: '02:06',
    aspectRatio: '2.39:1',
    fps: '24 FPS',
    resolution: '4K RAW',
    featured: true,
    isPlaceholder: true,
    videoSrc: '',
    posterSrc: '',
    expectedPath: '/public/media/cinematic/cinema-01.mp4',
    accentFrom: '#0a1324',
    accentVia: '#223659',
    accentTo: '#050608',
    summary:
      'Placeholder slot for a personal cinematic film, travel sequence, or visual mood piece focusing on light, silence, framing, and emotional release.',
    role: ['Cinematography', 'Story Structure', 'Foley & Mix', 'DaVinci Grade'],
    deliverables: ['Cinema Scope Master', 'Vertical Trailer Cut'],
    colorNote: 'Midnight charcoal shadows · silver rain highlights · subtle 35mm grain',
  },
  {
    id: 'reel-slot-06',
    index: '06',
    title: 'Creator Momentum Reel — Slot 06',
    subtitle: 'Replaceable Social Media Series Cut',
    category: 'Reels',
    year: '2026',
    duration: '00:28',
    aspectRatio: '9:16',
    fps: '60 FPS',
    resolution: '4K Vertical',
    featured: false,
    isPlaceholder: true,
    videoSrc: '',
    posterSrc: '',
    expectedPath: '/public/media/reels/reel-02.mp4',
    accentFrom: '#111827',
    accentVia: '#305aa8',
    accentTo: '#07080c',
    summary:
      'Placeholder slot for a talking-head, automotive, fitness, or creator lifestyle Reel engineered with a 1.5-second visual hook and rhythmic typography.',
    role: ['Hook Structuring', 'Kinetic Titles', 'Audio Sweetening'],
    deliverables: ['Instagram Reel', 'YouTube Short', 'TikTok Cut'],
    colorNote: 'Clean contrast · punchy mid-tone micro-detail',
  },
]

export interface ServiceItem {
  id: string
  index: string
  title: string
  shortLabel: string
  description: string
  deliverables: string[]
  turnaround: string
  aspectNote: string
  accentFrom: string
  accentTo: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'reels',
    index: '01',
    title: 'Instagram Reels & Social Content',
    shortLabel: 'Short-Form Velocity',
    description:
      'Scroll-stopping vertical edits built for retention — precision pacing, custom speed ramps, layered sound design, and editorial captions that keep viewers locked to the final frame.',
    deliverables: [
      'Hook-engineered 15s–60s edits',
      'Custom typography & kinetic motion',
      'Beat-synced risers, hits & foley',
      'Color grading tailored for mobile OLED',
    ],
    turnaround: '24–72 hours',
    aspectNote: '9:16 · 4K 60 FPS',
    accentFrom: '#12264d',
    accentTo: '#07090f',
  },
  {
    id: 'brand-films',
    index: '02',
    title: 'Cinematic Brand Films',
    shortLabel: 'Narrative Identity',
    description:
      'End-to-end visual storytelling for founders, luxury labels, and modern businesses. Shaped like short cinema to elevate perception and leave an unforgettable impression.',
    deliverables: [
      'Creative treatment & shot structuring',
      'Multi-cam narrative editing',
      'Custom LUT & DaVinci color grade',
      'Widescreen hero + social cutdowns',
    ],
    turnaround: '7–14 days',
    aspectNote: '2.39:1 / 16:9 · 24 FPS',
    accentFrom: '#192233',
    accentTo: '#06070a',
  },
  {
    id: 'commercials',
    index: '03',
    title: 'Commercial & Product Videos',
    shortLabel: 'Launch Impact',
    description:
      'Tactile, high-contrast product films and campaign ads engineered to stop feeds and convert attention into desire across digital ads, web heroes, and retail displays.',
    deliverables: [
      'High-speed transition & match cuts',
      '3D/planar motion-tracked callouts',
      'Licensed score & sonic mix',
      'Paid social aspect-ratio suite',
    ],
    turnaround: '5–10 days',
    aspectNote: '16:9 · 4:5 · 9:16',
    accentFrom: '#152d5c',
    accentTo: '#07080d',
  },
  {
    id: 'events',
    index: '04',
    title: 'Event Aftermovies & Videography',
    shortLabel: 'Live Energy',
    description:
      'Capturing the pulse of live launches, concerts, brand activations, and automotive meets — delivered fast with cinematic stabilization, dynamic lensing, and raw crowd atmosphere.',
    deliverables: [
      'On-location gimbal & handheld shoot',
      'Same-day teaser reel option',
      'Atmospheric sound layering',
      'Full highlight film master',
    ],
    turnaround: '48h teaser · 5–7d master',
    aspectNote: '16:9 & 9:16 · 4K 10-Bit',
    accentFrom: '#1b202d',
    accentTo: '#06070a',
  },
]

export interface BtsStage {
  id: string
  step: string
  title: string
  caption: string
  meta: string
  expectedPath: string
  accentFrom: string
  accentTo: string
}

export const BTS_STAGES: BtsStage[] = [
  {
    id: 'bts-01',
    step: '01',
    title: 'Treatment & Visual Direction',
    caption: 'Frame boards, lighting mood references, sound pacing map, and shotlist choreography.',
    meta: 'PRE-PRODUCTION // PLATE 01',
    expectedPath: '/public/media/bts/bts-01.jpg',
    accentFrom: '#131d30',
    accentTo: '#07080c',
  },
  {
    id: 'bts-02',
    step: '02',
    title: 'On-Set Camera & Motion',
    caption: 'Deliberate movement, negative fill, prime glass, and high-frame-rate capture built for the edit.',
    meta: 'PRODUCTION // PLATE 02',
    expectedPath: '/public/media/bts/bts-02.jpg',
    accentFrom: '#1c2330',
    accentTo: '#07080c',
  },
  {
    id: 'bts-03',
    step: '03',
    title: 'Timeline Rhythm & Cut',
    caption: 'Precision J/L-cuts, match-motion transitions, speed curves, and narrative momentum shaping.',
    meta: 'POST-PRODUCTION // PLATE 03',
    expectedPath: '/public/media/bts/bts-03.jpg',
    accentFrom: '#0f2247',
    accentTo: '#07080c',
  },
  {
    id: 'bts-04',
    step: '04',
    title: 'Color Grade & Sound Mix',
    caption: '10-bit Log transform, silver/blue tonal sculpting, film grain pass, and spatial sound polish.',
    meta: 'FINISHING // PLATE 04',
    expectedPath: '/public/media/bts/bts-04.jpg',
    accentFrom: '#1a2436',
    accentTo: '#07080c',
  },
]

export interface TestimonialItem {
  id: string
  index: string
  quote: string
  author: string
  role: string
  projectType: string
  isPlaceholder: true
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-01',
    index: '01',
    quote:
      'Replaceable client quote slot — drop in verified feedback describing how RUDRA VISUALS transformed raw shoot footage into a high-performing campaign film with seamless pacing and communication.',
    author: 'Client Name — Replaceable',
    role: 'Founder / Creative Director · Brand Partner',
    projectType: 'Brand Film & Reels',
    isPlaceholder: true,
  },
  {
    id: 'test-02',
    index: '02',
    quote:
      'Replaceable creator testimonial slot — highlight turnaround speed, sound design instincts, and how the final Instagram Reels lifted audience watch-time and visual authority.',
    author: 'Creator Name — Replaceable',
    role: 'Digital Creator / Host',
    projectType: 'Monthly Reels Retainer',
    isPlaceholder: true,
  },
  {
    id: 'test-03',
    index: '03',
    quote:
      'Replaceable event client slot — add feedback about on-set professionalism, same-day teaser delivery, and how the aftermovie captured the atmosphere of the live event.',
    author: 'Organizer Name — Replaceable',
    role: 'Marketing Lead · Event Partner',
    projectType: 'Event Aftermovie',
    isPlaceholder: true,
  },
]
