/* =========================================================================
   KISHORE FILM PRODUCTIONS — CENTRAL MEDIA & ASSET SWAP GUIDE
   -------------------------------------------------------------------------
   To swap any visual, logo, MP3 song, YouTube video, or Spotify link:
   1. Put image files inside `/public/assets/...` or paste HTTPS image URLs.
   2. Put MP3 files inside `/public/audio/...` (e.g. '/audio/song.mp3').
   3. Paste YouTube URLs (`watch?v=`, `youtu.be/`, or `embed/` all work!).
   4. Leave any field as `''` to show the intentional dark obsidian studio
      frame placeholder (zero broken images!) or the preview synth.
   ========================================================================= */

export const MEDIA_ASSETS = {
  // Brand Logo (recommended: transparent PNG or SVG, ~240×120)
  // Leave '' or point to '/assets/kf-logo.png' once uploaded.
  brandLogo: '',

  // Hero Cover Artwork (recommended: 1600×1800 / portrait full-bleed)
  heroCover: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',

  // Section 01 · Music Release Covers (verified YouTube HD/HQ thumbnails — swap anytime)
  musicCoverA1: 'https://i.ytimg.com/vi/KOcOk9qzWAQ/hqdefault.jpg',
  musicCoverA2: 'https://i.ytimg.com/vi/aPR0cuCN3EM/hqdefault.jpg',
  musicCoverA3: 'https://i.ytimg.com/vi/qjpQnoN00GI/hqdefault.jpg',
  musicCoverA4: 'https://i.ytimg.com/vi/NiLGi2JsQug/hqdefault.jpg',
  musicCoverA5: 'https://i.ytimg.com/vi/5QHBg73mYNY/hqdefault.jpg',
  musicCoverA6: 'https://i.ytimg.com/vi/awxoktUoS5M/hqdefault.jpg',
  musicCoverA7: 'https://i.ytimg.com/vi/dDTYFnVCsSo/hqdefault.jpg',

  // Section 02 · Music Journey Images (recommended: 1280×800 / 16:10)
  journeyImg01: '/src/assets/images/music_sleeve_romantic_1798663190798.jpg',
  journeyImg02: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',
  journeyImg03: '/src/assets/images/mythological_temple_dusk_1798663192966.jpg',
  journeyImg04: '/src/assets/images/concert_stage_lights_1798663190552.jpg',
  journeyImg05: '/src/assets/images/mythological_temple_dusk_1798663192966.jpg',
  journeyImg06: '/src/assets/images/studio_chairs_minimal_1798663189577.jpg',
  journeyImg07: '/src/assets/images/cinema_soundstage_1798663190542.jpg',
  journeyImg08: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',

  // Section 03 · 35mm Filmstrip Reels (recommended: 1920×1080 / 16:9 widescreen)
  filmReel01: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',
  filmReel02: '/src/assets/images/cinema_soundstage_1798663190542.jpg',
  filmReel03: 'https://i.ytimg.com/vi/oN2ae5t6x4Q/hqdefault.jpg',
  filmReel04: 'https://i.ytimg.com/vi/mq2uJYKtnrc/hqdefault.jpg',
  filmReel05: 'https://i.ytimg.com/vi/mpNLjPuVOk8/hqdefault.jpg',
  filmReel06: 'https://i.ytimg.com/vi/uhN3KVDb9VU/hqdefault.jpg',

  // Section 04 · Founder / Studio Portrait (recommended: 900×1125 / 4:5 portrait)
  // Karishma Kishore & Akshat Joshi approved portrait goes here.
  founderPortrait: '/src/assets/images/studio_chairs_minimal_1798663189577.jpg',

  // Section 05 · Portfolio Posters (recommended: 1000×1250 / 4:5 poster)
  portfolioPoster01: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',
  portfolioPoster02: '/src/assets/images/mythological_temple_dusk_1798663192966.jpg',
  portfolioPoster03: '/src/assets/images/cinema_soundstage_1798663190542.jpg',
  portfolioPoster04: '/src/assets/images/concert_stage_lights_1798663190552.jpg',
  portfolioPoster05: '/src/assets/images/studio_chairs_minimal_1798663189577.jpg',
  portfolioPoster06: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',

  // Section 06 · Awards & Spotlight Cards (recommended: 900×1200 / 3:4 portrait)
  spotlightImg01: '/src/assets/images/mythological_temple_dusk_1798663192966.jpg',
  spotlightImg02: '/src/assets/images/concert_stage_lights_1798663190552.jpg',
  spotlightImg03: '/src/assets/images/cinema_soundstage_1798663190542.jpg',
  spotlightImg04: '/src/assets/images/music_sleeve_romantic_1798663190798.jpg',
  spotlightImg05: '/src/assets/images/studio_chairs_minimal_1798663189577.jpg',
  spotlightImg06: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',
} as const;

/* Safe YouTube Embed URL Extractor (supports watch?v=, youtu.be/, embed/, shorts/) */
export function getYouTubeEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match && match[1]) {
      return `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0`;
    }
  }
  return null;
}

export type AccentTheme =
  | 'terracotta'
  | 'champagne'
  | 'royal'
  | 'coral'
  | 'ice'
  | 'paper';

export interface AccentOption {
  id: AccentTheme;
  label: string;
  swatch: string;
}

export const ACCENT_THEMES: AccentOption[] = [
  { id: 'terracotta', label: 'Terracotta', swatch: '#dc8556' },
  { id: 'champagne', label: 'Champagne Gold', swatch: '#c9a45c' },
  { id: 'royal', label: 'Royal Blue', swatch: '#3a86ff' },
  { id: 'coral', label: 'Coral', swatch: '#e0675a' },
  { id: 'ice', label: 'Ice Blue', swatch: '#6baee8' },
  { id: 'paper', label: 'Warm Paper', swatch: '#e5e2dc' },
];

export interface NavItem {
  num: string;
  label: string;
  tag: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { num: '01', label: 'Home', tag: 'Hero', href: '#top' },
  { num: '02', label: 'Signature Sounds', tag: 'Music', href: '#music' },
  { num: '03', label: 'Music Journey', tag: '8 Stops', href: '#music-journey' },
  { num: '04', label: 'Films & Reels', tag: '35mm', href: '#films' },
  { num: '05', label: 'Who We Are', tag: 'Est. 2017', href: '#about' },
  { num: '06', label: 'Films & Craft', tag: '17 Services', href: '#portfolio' },
  { num: '07', label: 'Awards & Spotlight', tag: 'Honours', href: '#spotlight' },
  { num: '08', label: 'Contact', tag: 'Mumbai', href: '#contact' },
];

export const SEEN_ON_PLATFORMS = [
  { name: 'Netflix', note: 'Streaming ecosystem · Official link coming soon' },
  { name: 'Prime Video', note: 'Streaming ecosystem · Official link coming soon' },
  { name: 'Disney+ Hotstar', note: 'Streaming ecosystem · Official link coming soon' },
  { name: 'ZEE5', note: 'Streaming ecosystem · Official link coming soon' },
  { name: 'Zee Music', note: 'Music label partner · Official link coming soon' },
];

export interface SocialItem {
  label: string;
  status: string;
  url?: string;
}

export const SOCIAL_LINKS: SocialItem[] = [
  { label: 'Instagram', status: 'Official link coming soon' },
  {
    label: 'YouTube',
    status: 'Official Channel · 13K Subscribers',
    url: 'https://www.youtube.com/@kishorefilmproductions',
  },
  { label: 'Facebook', status: 'Official link coming soon' },
  { label: 'LinkedIn', status: 'Official link coming soon' },
];

export interface MusicTrack {
  code: string;
  side: 'A' | 'B';
  title: string;
  subtitle: string;
  artist: string;
  meta: string;
  duration: string;
  durationSec: number;
  note: string;
  badge: string;
  image: string;
  slotCode: string;
  filter: string;
  youtubeId?: string;
  youtubeUrl?: string;
  youtubeMusicUrl?: string;
  audioUrl?: string;
  spotifyUrl?: string;
}

export interface MusicCraftItem {
  code: string;
  title: string;
  subtitle: string;
  duration: string;
  note: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    code: 'A1',
    side: 'A',
    title: 'Pyaar Di Drift',
    subtitle: 'Nakash Aziz ft. Prateek Gandhi · 1.1M Views',
    artist: 'Nakash Aziz ft. Prateek Gandhi',
    meta: '1.1M Views · Dir. Aman Prajapat',
    duration: '3:15',
    durationSec: 195,
    badge: '1.1M Views',
    note: 'Lead track from the official Kishore Film Productions YouTube channel. Sung by Nakash Aziz featuring Prateek Gandhi, directed by Aman Prajapat.',
    image: MEDIA_ASSETS.musicCoverA1,
    slotCode: 'COVER A1 · YT',
    filter: 'contrast(1.06) brightness(0.94) saturate(0.96)',
    youtubeId: 'KOcOk9qzWAQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=KOcOk9qzWAQ',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=KOcOk9qzWAQ',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: 'A2',
    side: 'A',
    title: 'Aakhri Hadd',
    subtitle: 'Madhur Sharma & Anjana Ankur Singh · 369K Views',
    artist: 'Madhur Sharma & Anjana Ankur Singh',
    meta: '369K Views · Taher Shabbir, Raviraa Bhardwaj',
    duration: '3:15',
    durationSec: 195,
    badge: '369K Views',
    note: 'Soulful full-length release by Madhur Sharma & Anjana Ankur Singh featuring Taher Shabbir and Raviraa Bhardwaj.',
    image: MEDIA_ASSETS.musicCoverA2,
    slotCode: 'COVER A2 · YT',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.92)',
    youtubeId: 'aPR0cuCN3EM',
    youtubeUrl: 'https://www.youtube.com/watch?v=aPR0cuCN3EM',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=aPR0cuCN3EM',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: 'A3',
    side: 'A',
    title: 'Tu Meri Heer',
    subtitle: 'Abhishek Tiwari · Shikha Verma · 187K Views',
    artist: 'Abhishek Tiwari · Shikha Verma',
    meta: '187K Views · Irshad Miran',
    duration: '5:01',
    durationSec: 301,
    badge: '187K Views',
    note: 'Expansive romantic single featuring Abhishek Tiwari, Shikha Verma, and Irshad Miran. Full 5-minute official audio & visual release.',
    image: MEDIA_ASSETS.musicCoverA3,
    slotCode: 'COVER A3 · YT',
    filter: 'contrast(1.05) brightness(0.92) saturate(0.94)',
    youtubeId: 'qjpQnoN00GI',
    youtubeUrl: 'https://www.youtube.com/watch?v=qjpQnoN00GI',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=qjpQnoN00GI',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: 'A4',
    side: 'A',
    title: 'Tu Mera Mehboob Hai',
    subtitle: 'Anjana Ankur Singh ft. Shariq Shez · 64K Views',
    artist: 'Anjana Ankur Singh ft. Shariq Shez',
    meta: '64K Views · Full Song',
    duration: '3:11',
    durationSec: 191,
    badge: '64K Views',
    note: 'Full song released under Kishore Film Productions featuring Anjana Ankur Singh and Shariq Shez.',
    image: MEDIA_ASSETS.musicCoverA4,
    slotCode: 'COVER A4 · YT',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.94)',
    youtubeId: 'NiLGi2JsQug',
    youtubeUrl: 'https://www.youtube.com/watch?v=NiLGi2JsQug',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=NiLGi2JsQug',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: 'A5',
    side: 'A',
    title: 'Attitude',
    subtitle: 'Reyen Eyes ft. Nita Shilimkar · 19K Views',
    artist: 'Reyen Eyes ft. Nita Shilimkar',
    meta: '19K Views · Punjabi Party Song',
    duration: '3:06',
    durationSec: 186,
    badge: '19K Views',
    note: 'High-energy Punjabi party song performed by Reyen Eyes featuring Nita Shilimkar.',
    image: MEDIA_ASSETS.musicCoverA5,
    slotCode: 'COVER A5 · YT',
    filter: 'contrast(1.08) brightness(0.9) saturate(0.96)',
    youtubeId: '5QHBg73mYNY',
    youtubeUrl: 'https://www.youtube.com/watch?v=5QHBg73mYNY',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=5QHBg73mYNY',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: 'A6',
    side: 'A',
    title: 'NAAZ',
    subtitle: 'Shivangi Bhayana & Anjana Ankur · 17K Views',
    artist: 'Shivangi Bhayana & Anjana Ankur',
    meta: '17K Views · Twinkle Vasisht, Manish Rana',
    duration: '3:41',
    durationSec: 221,
    badge: '17K Views',
    note: 'Contemporary melodic single by Shivangi Bhayana & Anjana Ankur featuring Twinkle Vasisht and Manish Rana.',
    image: MEDIA_ASSETS.musicCoverA6,
    slotCode: 'COVER A6 · YT',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.92)',
    youtubeId: 'awxoktUoS5M',
    youtubeUrl: 'https://www.youtube.com/watch?v=awxoktUoS5M',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=awxoktUoS5M',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: 'A7',
    side: 'A',
    title: 'Nigaah Tujh Par',
    subtitle: 'Jubin Nautiyal & Anjana Ankur Singh · 10K Views',
    artist: 'Jubin Nautiyal & Anjana Ankur Singh',
    meta: '10K Views · Full Song',
    duration: '3:29',
    durationSec: 209,
    badge: '10K Views',
    note: 'Full romantic song sung by Jubin Nautiyal & Anjana Ankur Singh from the official Kishore Film Productions catalogue.',
    image: MEDIA_ASSETS.musicCoverA7,
    slotCode: 'COVER A7 · YT',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.94)',
    youtubeId: 'dDTYFnVCsSo',
    youtubeUrl: 'https://www.youtube.com/watch?v=dDTYFnVCsSo',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=dDTYFnVCsSo',
    audioUrl: '',
    spotifyUrl: '',
  },
];

// SIDE B · MUSIC CRAFT (B1–B5) — Production capabilities (does not interrupt playing track)
export const MUSIC_CRAFT_ITEMS: MusicCraftItem[] = [
  {
    code: 'B1',
    title: 'Concept & Visualisation',
    subtitle: 'Stage 01 · Story & Lookbook',
    duration: '01',
    note: 'Translating melody and lyrics into a distinct visual world, lookbook, shot division, and narrative arc tailored for music labels and audiences.',
  },
  {
    code: 'B2',
    title: 'Artist & Celebrity Casting',
    subtitle: 'Stage 02 · Talent & Coordination',
    duration: '02',
    note: 'End-to-end casting and hospitality coordination with vocalists, film actors, digital creators, and artist management teams.',
  },
  {
    code: 'B3',
    title: 'Direction & Choreography',
    subtitle: 'Stage 03 · Floor & Performance',
    duration: '03',
    note: 'Full directorial vision, camera choreography, lighting atmosphere, and expressive performance direction across indoor stages and outdoor shoots.',
  },
  {
    code: 'B4',
    title: 'Location & Line Production',
    subtitle: 'Stage 04 · Permits & Logistics',
    duration: '04',
    note: 'Pan-India location scouting, permits, crew assembly, camera & lighting equipment, travel logistics, and disciplined budget execution.',
  },
  {
    code: 'B5',
    title: 'Edit, DI & Label Rollout',
    subtitle: 'Stage 05 · Post & Delivery',
    duration: '05',
    note: 'Offline editing, theatrical DI colour grading, audio mastering sync, teaser cuts, vertical reels, and broadcast/label-compliant final masters.',
  },
];

export interface JourneyStop {
  num: string;
  shortLabel: string;
  badge: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  image: string;
  slotCode: string;
  filter: string;
  ctaLabel: string;
}

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    num: '01',
    shortLabel: 'Tere Mere Darmiyaan',
    badge: 'Verified Release · Zee Music',
    title: 'Tere Mere Darmiyaan',
    description:
      'A signature romantic music video production featuring Arishfa Khan, released under Zee Music. Anchoring a growing catalogue of over 55+ music videos produced out of Mumbai.',
    metrics: [
      { label: 'Label', value: 'Zee Music' },
      { label: 'Featured Talent', value: 'Arishfa Khan' },
      { label: 'Category', value: 'Romantic Single' },
      { label: 'Official Link', value: 'Pending URL' },
    ],
    image: MEDIA_ASSETS.journeyImg01,
    slotCode: 'JOURNEY 01 · 1280×800',
    filter: 'sepia(0.24) contrast(1.08) brightness(0.9)',
    ctaLabel: 'Enquire for Music',
  },
  {
    num: '02',
    shortLabel: 'Romantic Singles',
    badge: 'Catalogue Slot · Mood',
    title: 'Romantic & Melodic Singles',
    description:
      'Intimate storytelling framed through soft dusk gradients, natural landscapes, and emotionally grounded performances designed for strong replay value.',
    metrics: [
      { label: 'Total Volume', value: '55+ Videos' },
      { label: 'Visual Style', value: 'Narrative Cinema' },
      { label: 'Formats', value: '4K Master' },
      { label: 'Credits List', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.journeyImg02,
    slotCode: 'JOURNEY 02 · 1280×800',
    filter: 'sepia(0.3) contrast(1.08) brightness(0.84) saturate(0.75)',
    ctaLabel: 'Book a Music Video',
  },
  {
    num: '03',
    shortLabel: 'Sufi & Soulful',
    badge: 'Catalogue Slot · Acoustic',
    title: 'Sufi & Soulful Sessions',
    description:
      'Rich textured acoustics elevated by atmospheric lighting, heritage architectural backdrops, and composed camera movement that honours the vocal performance.',
    metrics: [
      { label: 'Setting', value: 'Studio & Heritage' },
      { label: 'Lighting', value: 'Warm Practicals' },
      { label: 'Pacing', value: 'Contemplative' },
      { label: 'Credits List', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.journeyImg03,
    slotCode: 'JOURNEY 03 · 1280×800',
    filter: 'sepia(0.22) contrast(1.08) brightness(0.86)',
    ctaLabel: 'Enquire for Session',
  },
  {
    num: '04',
    shortLabel: 'Pop & Urban',
    badge: 'Catalogue Slot · Energy',
    title: 'Pop & High-Energy Singles',
    description:
      'Contemporary visual direction combining kinetic staging, architectural concert lighting, choreography, and crisp editorial rhythm for modern audiences.',
    metrics: [
      { label: 'Energy', value: 'Performance-Led' },
      { label: 'Lighting Design', value: 'Beam & Haze' },
      { label: 'Deliverables', value: 'Wide + Vertical' },
      { label: 'Credits List', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.journeyImg04,
    slotCode: 'JOURNEY 04 · 1280×800',
    filter: 'sepia(0.28) contrast(1.1) brightness(0.84) saturate(0.76)',
    ctaLabel: 'Plan a Pop Shoot',
  },
  {
    num: '05',
    shortLabel: 'Devotional',
    badge: 'Catalogue Slot · Heritage',
    title: 'Devotional & Cultural',
    description:
      'Timeless sacred storytelling captured with dignity, intricate production design, lamp-lit depth, and deep respect for Indian cultural traditions.',
    metrics: [
      { label: 'Aesthetic', value: 'Sacred & Grand' },
      { label: 'Locations', value: 'Pan-India' },
      { label: 'Expertise', value: 'Period Framing' },
      { label: 'Credits List', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.journeyImg05,
    slotCode: 'JOURNEY 05 · 1280×800',
    filter: 'sepia(0.32) contrast(1.08) brightness(0.88) saturate(1.04)',
    ctaLabel: 'Discuss Concept',
  },
  {
    num: '06',
    shortLabel: 'Celebrity Collabs',
    badge: 'Talent Network · Casting',
    title: 'Celebrity Collaborations',
    description:
      'Dedicated artist coordination and hospitality pipelines enabling smooth shoots with actors, influencers, singers, and renowned performers.',
    metrics: [
      { label: 'Management', value: 'End-to-End' },
      { label: 'Base', value: 'Mumbai, India' },
      { label: 'Turnaround', value: 'Schedule-First' },
      { label: 'Roster Details', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.journeyImg06,
    slotCode: 'JOURNEY 06 · 1280×800',
    filter: 'sepia(0.26) contrast(1.06) brightness(0.82) saturate(0.74)',
    ctaLabel: 'Artist Coordination',
  },
  {
    num: '07',
    shortLabel: 'Label Releases',
    badge: 'Distribution Ready',
    title: 'Label Releases & Rollout',
    description:
      'Broadcast and streaming compliant finishing—from colour-calibrated DI masters to teaser reels—ready for major Indian music labels and digital channels.',
    metrics: [
      { label: 'Featured Label', value: 'Zee Music' },
      { label: 'Specs', value: 'Broadcast Grade' },
      { label: 'Assets', value: 'Teasers & Cuts' },
      { label: 'Links', value: 'Coming soon' },
    ],
    image: MEDIA_ASSETS.journeyImg07,
    slotCode: 'JOURNEY 07 · 1280×800',
    filter: 'sepia(0.22) contrast(1.1) brightness(0.86) saturate(0.76)',
    ctaLabel: 'Production Brief',
  },
  {
    num: '08',
    shortLabel: 'Upcoming Slate',
    badge: '2026 Development',
    title: 'Upcoming Music Slate',
    description:
      'An active pipeline of independent releases, artist partnerships, and concept-driven music videos slated for production across 2026.',
    metrics: [
      { label: 'Status', value: 'In Development' },
      { label: 'Open Slots', value: 'Available' },
      { label: 'Market', value: 'India & Global' },
      { label: 'Announcements', value: 'Official TBD' },
    ],
    image: MEDIA_ASSETS.journeyImg08,
    slotCode: 'JOURNEY 08 · 1280×800',
    filter: 'sepia(0.2) contrast(1.1) brightness(0.88) saturate(0.78)',
    ctaLabel: 'Pitch a Collaboration',
  },
];

export interface FilmFrame {
  code: string;
  num: string;
  type: string;
  title: string;
  subtitle: string;
  timecode: string;
  synopsis: string;
  credits: string;
  image: string;
  slotCode: string;
  filter: string;
  youtubeUrl?: string; // Paste YouTube URL here for instant modal playback
}

export const FILM_FRAMES: FilmFrame[] = [
  {
    code: '01A',
    num: '01',
    type: 'FEATURE FILM',
    title: 'FIRDOUS — The Whispers of Valley',
    subtitle: 'featuring Zoya Afroz & Ali Saffudin',
    timecode: 'TC 00:00:02:00',
    synopsis:
      'A poetic cinematic journey anchored in the breathtaking stillness of Kashmir. Featuring Zoya Afroz and Ali Saffudin, crafted as a flagship feature presentation from Kishore Film Productions.',
    credits: 'Production: Kishore Film Productions · Cast: Zoya Afroz, Ali Saffudin · Location: Kashmir',
    image: MEDIA_ASSETS.filmReel01,
    slotCode: 'REEL 01A · 1920×1080',
    filter: 'sepia(0.28) contrast(1.1) brightness(0.84) saturate(0.72)',
    youtubeUrl: '',
  },
  {
    code: '02A',
    num: '02',
    type: 'SHOWREEL',
    title: 'Official Company Showreel',
    subtitle: 'Music Videos · Commercials · Cinema',
    timecode: 'TC 00:01:14:18',
    synopsis:
      'A curated visual anthology bringing together highlights from 55+ music videos, 200+ commercial brand shoots, television narratives, and soundstage productions since December 2017.',
    credits: 'Studio: Kishore Film Productions · Mumbai, India · Reel video link to be provided',
    image: MEDIA_ASSETS.filmReel02,
    slotCode: 'REEL 02A · 1920×1080',
    filter: 'sepia(0.22) contrast(1.12) brightness(0.86) saturate(0.74)',
    youtubeUrl: '',
  },
  {
    code: '03A',
    num: '03',
    type: 'MUSIC TEASER',
    title: 'Pyaar Di Drift — Teaser',
    subtitle: 'Nakash Aziz ft. Prateek Gandhi · Dir. Aman Prajapat',
    timecode: 'TC 00:02:38:06',
    synopsis:
      'Official teaser cut for Pyaar Di Drift — the channel’s top release with 1.1M+ views on YouTube.',
    credits: 'Channel: @kishorefilmproductions · Vocal: Nakash Aziz · Feat: Prateek Gandhi',
    image: MEDIA_ASSETS.filmReel03,
    slotCode: 'REEL 03A · TEASER',
    filter: 'contrast(1.06) brightness(0.88) saturate(0.9)',
    youtubeUrl: 'https://www.youtube.com/watch?v=oN2ae5t6x4Q',
  },
  {
    code: '04A',
    num: '04',
    type: 'MUSIC TEASER',
    title: 'Tu Meri Heer — Teaser',
    subtitle: 'Abhishek Tiwari · Shikha Verma · Irshad Miran',
    timecode: 'TC 00:03:52:12',
    synopsis:
      'Official teaser preview for Tu Meri Heer, featuring atmospheric romantic framing and evocative melody.',
    credits: 'Channel: @kishorefilmproductions · 187K+ Views on full song',
    image: MEDIA_ASSETS.filmReel04,
    slotCode: 'REEL 04A · TEASER',
    filter: 'contrast(1.06) brightness(0.88) saturate(0.9)',
    youtubeUrl: 'https://www.youtube.com/watch?v=mq2uJYKtnrc',
  },
  {
    code: '05A',
    num: '05',
    type: 'MUSIC TEASER',
    title: 'Attitude — Teaser',
    subtitle: 'Reyen Eyes ft. Nita Shilimkar · Punjabi Party Song',
    timecode: 'TC 00:05:19:04',
    synopsis:
      'Official high-energy teaser for Attitude — Punjabi party anthem from Kishore Film Productions.',
    credits: 'Channel: @kishorefilmproductions · Vocal: Reyen Eyes · Feat: Nita Shilimkar',
    image: MEDIA_ASSETS.filmReel05,
    slotCode: 'REEL 05A · TEASER',
    filter: 'contrast(1.08) brightness(0.86) saturate(0.92)',
    youtubeUrl: 'https://www.youtube.com/watch?v=mpNLjPuVOk8',
  },
  {
    code: '06A',
    num: '06',
    type: 'MUSIC TEASER',
    title: 'NAAZ — Teaser',
    subtitle: 'Shivangi Bhayana & Anjana Ankur · Twinkle Vasisht',
    timecode: 'TC 00:06:41:22',
    synopsis:
      'Official teaser preview for NAAZ featuring Twinkle Vasisht and Manish Rana.',
    credits: 'Channel: @kishorefilmproductions · Shivangi Bhayana & Anjana Ankur',
    image: MEDIA_ASSETS.filmReel06,
    slotCode: 'REEL 06A · TEASER',
    filter: 'contrast(1.06) brightness(0.86) saturate(0.9)',
    youtubeUrl: 'https://www.youtube.com/watch?v=uhN3KVDb9VU',
  },
];

export interface StudioChapter {
  year: string;
  label: string;
  kicker: string;
  heading: string;
  body: string;
}

export const STUDIO_CHAPTERS: StudioChapter[] = [
  {
    year: '2009',
    label: "Akshat's Start",
    kicker: 'Chapter 01 · Origins',
    heading: 'Roots in Performance & Craft',
    body: 'Born in Kanpur with heritage in Kumaon, Uttarakhand, Co-Founder Akshat Joshi began his entertainment journey in 2009 through modelling and acting—gaining first-hand insight into cameras, storytelling, and production execution from the ground up.',
  },
  {
    year: '2016',
    label: "Karishma's Leap",
    kicker: 'Chapter 02 · Leadership',
    heading: 'Business Vision Meets Cinema',
    body: 'Armed with an MBA from Amity University, Founder Karishma Kishore stepped into the Mumbai entertainment industry in December 2016—bringing strategic clarity, structured production management, and fearless creative ambition.',
  },
  {
    year: '2017',
    label: 'Founded',
    kicker: 'Chapter 03 · Legacy',
    heading: 'Kishore Film Productions Is Born',
    body: 'Established in December 2017 as a heartfelt tribute to Karishma’s father, Kishore Film Productions opened its doors in Mumbai with a founding vow: Honouring Legacy. Creating Cinema. Inspiring Generations.',
  },
  {
    year: '2022–23',
    label: 'Honours',
    kicker: 'Chapter 04 · Recognition',
    heading: 'National Industry Acclaim',
    body: 'Years of disciplined execution across music videos, brand campaigns, and television earned consecutive Dadasaheb Phalke Awards in 2022 & 2023 (Best Producer & Best Production House), alongside Indian Excellence (2023) and Mid-Day recognition.',
  },
  {
    year: '2026',
    label: 'Global Vision',
    kicker: 'Chapter 05 · Horizon',
    heading: 'Scaling Feature Cinema & OTT',
    body: 'With 200+ commercials, 55+ music videos, and the feature film FIRDOUS — The Whispers of Valley anchoring the slate, the studio looks outward to bold international collaborations, OTT originals, and timeless theatrical stories.',
  },
];

export interface LeadershipPillar {
  id: string;
  label: string;
  role: string;
  summary: string;
}

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    id: 'karishma',
    label: 'Karishma Kishore',
    role: 'Founder & Producer · MBA, Amity University',
    summary:
      'Entered the Mumbai entertainment industry in December 2016 and founded Kishore Film Productions in December 2017 as a tribute to her father. Recognised for Best Producer and Youngest Producer honours.',
  },
  {
    id: 'akshat',
    label: 'Akshat Joshi',
    role: 'Co-Founder & Co-Producer',
    summary:
      'Originally from Kanpur with roots in Kumaon, Uttarakhand. Started in 2009 across modelling and acting, bringing performer intuition, visual discipline, and hands-on set leadership to every production.',
  },
  {
    id: 'mission',
    label: 'Mission',
    role: 'Disciplined Creative Execution',
    summary:
      'To deliver high-impact music videos, commercial campaigns, television, OTT, and feature cinema through transparent production planning, thoughtful storytelling, and dependable turnaround.',
  },
  {
    id: 'vision',
    label: 'Vision',
    role: 'India to Global Screens',
    summary:
      'To grow into an enduring independent entertainment house recognised globally for cinematic integrity, artist-first collaboration, and memorable Indian storytelling across every format.',
  },
  {
    id: 'philosophy',
    label: 'Creative Philosophy',
    role: 'Legacy · Craft · Resonance',
    summary:
      'Every frame carries intent. Whether a 30-second commercial film, a Zee Music single, or a feature set in Kashmir, we pair heartfelt emotion with precision line production.',
  },
];

export interface PortfolioTab {
  code: string;
  title: string;
  kicker: string;
  meta: string;
  description: string;
  highlights: { label: string; value: string }[];
  image: string;
  slotCode: string;
  filter: string;
  youtubeUrl?: string;
  groups?: { heading: string; items: string[] }[];
}

export const PORTFOLIO_TABS: PortfolioTab[] = [
  {
    code: 'FILM',
    title: 'FIRDOUS — The Whispers of Valley',
    kicker: 'Feature Film Showcase',
    meta: 'Kashmir · Zoya Afroz & Ali Saffudin',
    description:
      'A poetic feature film experience unfolding against the serene mountain valleys of Kashmir. Anchoring the studio’s evolution into theatrical and global cinema storytelling.',
    highlights: [
      { label: 'Featured Cast', value: 'Zoya Afroz & Ali Saffudin' },
      { label: 'Primary Setting', value: 'Kashmir Valley' },
      { label: 'Format', value: 'Feature Film' },
      { label: 'Official Press Kit', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.portfolioPoster01,
    slotCode: 'POSTER 01 · 4:5',
    filter: 'sepia(0.26) contrast(1.1) brightness(0.84) saturate(0.72)',
    youtubeUrl: '',
  },
  {
    code: 'TV',
    title: 'Mythological Television',
    kicker: 'Episodic Broadcast Craft',
    meta: 'Period Scale · Heritage Storytelling',
    description:
      'Epic Indian mythological and heritage television production demanding grand set design, continuity discipline, multi-unit scheduling, and reverence for cultural narrative.',
    highlights: [
      { label: 'Genre', value: 'Mythological & Period' },
      { label: 'Production Scope', value: 'Large-Scale Sets' },
      { label: 'Workflow', value: 'Multi-Camera Units' },
      { label: 'Show Credits', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.portfolioPoster02,
    slotCode: 'POSTER 02 · 4:5',
    filter: 'sepia(0.24) contrast(1.08) brightness(0.88) saturate(0.92)',
    youtubeUrl: '',
  },
  {
    code: 'ADS',
    title: 'Commercial & Brand Campaigns',
    kicker: 'Advertising & Product Films',
    meta: '200+ Commercial Shoots Delivered',
    description:
      'Over 200 commercial shoots executed with tight agency coordination, crisp art direction, lighting precision, and conversion-focused brand storytelling across digital and broadcast formats.',
    highlights: [
      { label: 'Total Volume', value: '200+ Shoots' },
      { label: 'Categories', value: 'TVCs, Digital & Print' },
      { label: 'Execution', value: 'Concept to Master' },
      { label: 'Client List', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.portfolioPoster03,
    slotCode: 'POSTER 03 · 4:5',
    filter: 'sepia(0.24) contrast(1.12) brightness(0.84) saturate(0.74)',
    youtubeUrl: '',
  },
  {
    code: 'OTT',
    title: 'OTT & Digital Originals',
    kicker: 'Streaming Ecosystem',
    meta: 'Netflix · Prime Video · Hotstar · ZEE5',
    description:
      'Series-ready production infrastructure engineered for contemporary digital narratives, web originals, and platform-standard technical delivery across India’s leading OTT platforms.',
    highlights: [
      { label: 'Platform Ecosystem', value: 'Netflix & Prime Video' },
      { label: 'Additional Reach', value: 'Disney+ Hotstar & ZEE5' },
      { label: 'Deliverables', value: '4K & Digital Masters' },
      { label: 'Title Slate', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.portfolioPoster04,
    slotCode: 'POSTER 04 · 4:5',
    filter: 'sepia(0.28) contrast(1.1) brightness(0.82) saturate(0.72)',
    youtubeUrl: '',
  },
  {
    code: 'SERV',
    title: '17 End-to-End Services',
    kicker: 'Full-Spectrum Production House',
    meta: 'Concept · Line Production · Post & Rollout',
    description:
      'A unified Mumbai production partner covering all 17 core disciplines from script development and casting through post-production mastering and promotional launch assets.',
    highlights: [
      { label: 'Capabilities', value: '17 Core Services' },
      { label: 'Operating Base', value: 'Mumbai & Pan-India' },
      { label: 'Model', value: 'Turnkey or Line Prod' },
      { label: 'Rate Card', value: 'On Enquiry' },
    ],
    image: MEDIA_ASSETS.portfolioPoster05,
    slotCode: 'POSTER 05 · 4:5',
    filter: 'sepia(0.24) contrast(1.08) brightness(0.82) saturate(0.74)',
    youtubeUrl: '',
    groups: [
      {
        heading: 'Formats & Content',
        items: [
          'Feature Films',
          'Television Shows',
          'OTT & Web Series',
          'Mythological Productions',
          'Music Videos',
        ],
      },
      {
        heading: 'Creative Direction & Scripts',
        items: [
          'Concept Development',
          'Script & Screenplay Support',
          'Creative Direction',
          'Storyboarding & Visualisation',
        ],
      },
      {
        heading: 'Line & Production Management',
        items: [
          'Budgeting & Scheduling',
          'Line Production',
          'Crew & Equipment Assembly',
          'On-Set Supervision',
        ],
      },
      {
        heading: 'Talent, Post & Rollout',
        items: [
          'Celebrity & Artist Coordination',
          'Location Scouting & Permits',
          'Edit, DI & Post-Production',
          'Promotional & Launch Assets',
        ],
      },
    ],
  },
  {
    code: 'NEXT',
    title: 'Upcoming Productions',
    kicker: 'Development Slate',
    meta: '2026 & Beyond · Mumbai',
    description:
      'New feature projects, OTT series pitches, commercial collaborations, and music singles advancing through scripting, packaging, and financing. Official announcements will appear here as confirmed.',
    highlights: [
      { label: 'Pipeline', value: 'Films, OTT & Music' },
      { label: 'Status', value: 'In Development' },
      { label: 'Co-Production', value: 'Open for Dialogue' },
      { label: 'Release Dates', value: 'To be provided' },
    ],
    image: MEDIA_ASSETS.portfolioPoster06,
    slotCode: 'POSTER 06 · 4:5',
    filter: 'sepia(0.22) contrast(1.1) brightness(0.86) saturate(0.78)',
    youtubeUrl: '',
  },
];

export interface SpotlightCard {
  num: string;
  title: string;
  badge: string;
  badgeStyle: 'gold' | 'accent' | 'cream';
  shortSummary: string;
  fullDetail: string;
  image: string;
  slotCode: string;
  filter: string;
}

export const SPOTLIGHT_CARDS: SpotlightCard[] = [
  {
    num: '01',
    title: 'Dadasaheb Phalke Awards',
    badge: '2022 & 2023',
    badgeStyle: 'gold',
    shortSummary: 'Consecutive honours for Best Producer & Best Production House.',
    fullDetail:
      'Recognised at the Dadasaheb Phalke Awards across consecutive years (2022 & 2023) for Best Producer and Best Production House, acknowledging consistent dedication to Indian music, commercial, and cinematic production.',
    image: MEDIA_ASSETS.spotlightImg01,
    slotCode: 'SPOTLIGHT 01 · 3:4',
    filter: 'sepia(0.28) brightness(0.82) contrast(1.08)',
  },
  {
    num: '02',
    title: 'LOT — Best Production Company',
    badge: '2025 HONOUR',
    badgeStyle: 'gold',
    shortSummary: 'Named Best Production Company 2025 for creative and operational excellence.',
    fullDetail:
      'Awarded Best Production Company 2025 by LOT, celebrating Kishore Film Productions’ sustained quality across 55+ music videos, 200+ brand shoots, and growing theatrical ambition.',
    image: MEDIA_ASSETS.spotlightImg02,
    slotCode: 'SPOTLIGHT 02 · 3:4',
    filter: 'sepia(0.32) brightness(0.8) contrast(1.1)',
  },
  {
    num: '03',
    title: 'Indian Excellence & Mid-Day',
    badge: '2023 RECOGNITION',
    badgeStyle: 'cream',
    shortSummary: 'Best Production House (2023) and Youngest Producer recognition.',
    fullDetail:
      'Honoured with Indian Excellence (2023) for Best Production House alongside Mid-Day recognition highlighting Founder Karishma Kishore’s journey as one of the industry’s notable youngest producers.',
    image: MEDIA_ASSETS.spotlightImg03,
    slotCode: 'SPOTLIGHT 03 · 3:4',
    filter: 'sepia(0.24) brightness(0.8) contrast(1.1)',
  },
  {
    num: '04',
    title: 'Celebrity Collaborations',
    badge: 'TALENT NETWORK',
    badgeStyle: 'accent',
    shortSummary: 'Collaborations spanning Arishfa Khan, Zoya Afroz, and Ali Saffudin.',
    fullDetail:
      'Verified on-screen collaborations include Arishfa Khan (Tere Mere Darmiyaan, Zee Music) and Zoya Afroz & Ali Saffudin (FIRDOUS — The Whispers of Valley). Additional artist credits to be provided upon official approval.',
    image: MEDIA_ASSETS.spotlightImg04,
    slotCode: 'SPOTLIGHT 04 · 3:4',
    filter: 'sepia(0.24) brightness(0.84) contrast(1.1)',
  },
  {
    num: '05',
    title: 'Press & Media',
    badge: 'ARCHIVE SLOT',
    badgeStyle: 'cream',
    shortSummary: 'Editorial mentions, interviews, and festival press clippings pending links.',
    fullDetail:
      'Official press features, founder interviews, and trade publication links are being compiled for this archive. Contact the studio desk directly for verified press kits and media queries.',
    image: MEDIA_ASSETS.spotlightImg05,
    slotCode: 'SPOTLIGHT 05 · 3:4',
    filter: 'sepia(0.26) brightness(0.8) contrast(1.08)',
  },
  {
    num: '06',
    title: 'BTS & Testimonials',
    badge: 'TO BE PROVIDED',
    badgeStyle: 'cream',
    shortSummary: 'Approved behind-the-scenes stills and partner quotes to be published here.',
    fullDetail:
      'In line with our commitment to authenticity, no placeholder testimonials are published on this page. Verified quotes from brand partners, artists, and labels will be added once signed off.',
    image: MEDIA_ASSETS.spotlightImg06,
    slotCode: 'SPOTLIGHT 06 · 3:4',
    filter: 'sepia(0.28) brightness(0.8) contrast(1.08)',
  },
];

export const MARQUEE_ITEMS = [
  'PYAAR DI DRIFT',
  'AAKHRI HADD',
  'TU MERI HEER',
  'TERE MERE DARMIYAAN',
  'ZEE MUSIC',
  '55+ MUSIC VIDEOS',
  'FIRDOUS',
  '200+ COMMERCIALS',
  'DADASAHEB PHALKE AWARD',
  'LOT 2025',
  'MUMBAI, INDIA',
];
