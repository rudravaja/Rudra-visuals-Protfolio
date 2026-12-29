export const SITE_CONFIG = {
  brandName: 'RUDRA VISUALS',
  brandSplit: ['RUDRA', 'VISUALS'] as const,
  tagline: 'I TURN MOMENTS INTO MOTION.',
  identity: 'VIDEO EDITOR · VIDEOGRAPHER · VISUAL STORYTELLER',
  footerLine: 'Crafting stories through every frame.',
  copyright: 'RUDRA VISUALS © 2026',
  location: 'Replaceable City, Country',
  availability: 'BOOKING Q1–Q2 2026',
  showreel: {
    title: 'RUDRA VISUALS — 2026 Showreel',
    duration: '01:24',
    resolution: '4K DCI · 24 FPS',
    // Replace with your real showreel video path (e.g., '/media/showreel-2026.mp4')
    videoSrc: '' as string,
    // Replace with a poster image (e.g., '/media/showreel-poster.jpg')
    posterSrc: '' as string,
    expectedPath: '/public/media/showreel-2026.mp4',
  },
  // Replace these placeholders with your real contact links before publishing.
  contact: {
    email: 'hello@rudravisuals.example',
    instagramHandle: '@rudravisuals.placeholder',
    instagramUrl: 'https://instagram.com/',
    whatsappDisplay: '+00 00000 00000',
    whatsappUrl: 'https://wa.me/0000000000',
    responseTime: 'Within 24 hours',
  },
  navItems: [
    { id: 'home', label: 'Showreel', index: '01' },
    { id: 'work', label: 'Selected Work', index: '02' },
    { id: 'services', label: 'Services', index: '03' },
    { id: 'bts', label: 'Behind The Scenes', index: '04' },
    { id: 'about', label: 'About', index: '05' },
    { id: 'testimonials', label: 'Testimonials', index: '06' },
    { id: 'contact', label: 'Contact', index: '07' },
  ],
  about: {
    headline: 'EVERY CUT HAS A PULSE.',
    bioPrimary:
      'RUDRA VISUALS is the video editing and cinematography practice of Rudra — focused on turning raw footage into sharp, emotionally charged visual stories built for modern screens and cinema-grade attention spans.',
    bioSecondary:
      'From high-retention Instagram Reels and launch commercials to atmospheric brand films and live event aftermovies, every timeline is shaped through rhythm, sound design, and deliberate color grading.',
    // Replace with your portrait image path (e.g., '/media/rudra-portrait.jpg')
    portraitSrc: '' as string,
    portraitExpectedPath: '/public/media/rudra-portrait.jpg',
    // Editable metrics — update with your verified numbers before launch
    stats: [
      { value: '24/60', label: 'FPS Delivery Workflow', note: 'Cinema & Social' },
      { value: '4K RAW', label: 'Color Pipeline', note: '10-Bit Log Grade' },
      { value: '9:16–2.39', label: 'Multi-Format Framing', note: 'Reels to Scope' },
      { value: '24–72h', label: 'Reel Turnaround', note: 'Priority Edits' },
    ],
    tools: [
      { name: 'DaVinci Resolve Studio', role: 'Color Grading & Finishing' },
      { name: 'Adobe Premiere Pro', role: 'Narrative & Commercial Edit' },
      { name: 'After Effects', role: 'Motion Graphics & VFX' },
      { name: 'Sound Design Suite', role: 'Risers, Foley & Mix' },
      { name: 'Frame.io', role: 'Client Review Workflow' },
    ],
  },
} as const
