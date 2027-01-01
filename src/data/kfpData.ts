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

  // Section 01 · Custom Song Posters (drop crisp 1000×1000+ local path or HTTPS URL)
  // Leave '' to automatically use YouTube maxresdefault.jpg -> sddefault.jpg -> hqdefault.jpg.
  songPosters: {
    track01: '', // Pyaar Di Drift
    track02: '', // Aakhri Hadd
    track03: '', // Tu Meri Heer
    track04: '', // Tu Mera Mehboob Hai
    track05: '', // Attitude
    track06: '', // NAAZ
    track07: '', // Nigaah Tujh Par
  },

  // Section 01 · Music Release Covers (verified YouTube HD thumbnails — swap anytime)
  musicCoverA1: 'https://i.ytimg.com/vi/KOcOk9qzWAQ/maxresdefault.jpg',
  musicCoverA2: 'https://i.ytimg.com/vi/aPR0cuCN3EM/maxresdefault.jpg',
  musicCoverA3: 'https://i.ytimg.com/vi/qjpQnoN00GI/maxresdefault.jpg',
  musicCoverA4: 'https://i.ytimg.com/vi/NiLGi2JsQug/maxresdefault.jpg',
  musicCoverA5: 'https://i.ytimg.com/vi/5QHBg73mYNY/maxresdefault.jpg',
  musicCoverA6: 'https://i.ytimg.com/vi/awxoktUoS5M/maxresdefault.jpg',
  musicCoverA7: 'https://i.ytimg.com/vi/dDTYFnVCsSo/maxresdefault.jpg',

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

  // Films & Production Hero · 12 Distinct Cinema Backdrops (swap any path or HTTPS URL anytime)
  clapperScenes: {
    films: '/src/assets/images/cinema_soundstage_1798663190542.jpg',
    television: '/src/assets/images/clapper_television_studio_1798812529053.jpg',
    mythology: '/src/assets/images/mythological_temple_dusk_1798663192966.jpg',
    ott: '/src/assets/images/clapper_ott_noir_1798812527597.jpg',
    commercials: '/src/assets/images/clapper_commercial_rig_1798812526899.jpg',
    music: '/src/assets/images/concert_stage_lights_1798663190552.jpg',
    direction: '/src/assets/images/studio_chairs_minimal_1798663189577.jpg',
    scripting: '/src/assets/images/clapper_scripting_desk_1798812530292.jpg',
    editing: '/src/assets/images/clapper_editing_suite_1798812529986.jpg',
    casting: '/src/assets/images/clapper_casting_spotlight_1798812532165.jpg',
    locations: '/src/assets/images/hero_kashmir_twilight_1798663189699.jpg',
    promotions: '/src/assets/images/music_sleeve_romantic_1798663190798.jpg',
  },

  // Awards & Gallery Page · Empty-ready image slots (drop local paths or HTTPS URLs anytime)
  // Empty strings render silent matte obsidian <MediaSlot /> frames with zero text clutter.
  gallery: {
    // Section 01 · Featured Honours Spotlight (21:9)
    spotlight01: '', // Dadasaheb Phalke Award — Best Producer (2022 & 2023)
    spotlight02: '', // Dadasaheb Phalke Award — Best Production House (2022 & 2023)
    spotlight03: '', // LOT Award 2025 — Best Production Company
    spotlight04: '', // Indian Excellence Award (2023)
    spotlight05: '', // Mid-Day Award — Youngest Producer Recognition

    // Section 02 · The Wall Reel (12 archive slots: 5 Awards, 3 On Set, 2 Celebrity, 2 Press)
    award01: '',
    award02: '',
    award03: '',
    award04: '',
    award05: '',
    onSet01: '',
    onSet02: '',
    onSet03: '',
    celebrity01: '',
    celebrity02: '',
    press01: '',
    press02: '',

    // Section 03 · By Year Polaroid Prints (empty-ready)
    year2017a: '',
    year2017b: '',
    year2017c: '',
    year2019a: '',
    year2019b: '',
    year2019c: '',
    year2021a: '',
    year2021b: '',
    year2021c: '',
    year2022a: '',
    year2022b: '',
    year2022c: '',
    year2023a: '',
    year2023b: '',
    year2023c: '',
    year2025a: '',
    year2025b: '',
    year2025c: '',
    year2026a: '',
    year2026b: '',
    year2026c: '',

    // Section 04 · 3D Flip Polaroid Honours Fronts
    polaroid01: '',
    polaroid02: '',
    polaroid03: '',
    polaroid04: '',

    // Section 05 · Press Kit Thumbnails & Hover Peeks
    kitProfile: '',
    kitCertificates: '',
    kitLogos: '',
    kitFounders: '',
  },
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
  { name: 'Netflix', note: 'OTT & streaming ecosystem' },
  { name: 'Prime Video', note: 'OTT & streaming ecosystem' },
  { name: 'Disney+ Hotstar', note: 'OTT & streaming ecosystem' },
  { name: 'ZEE5', note: 'OTT & streaming ecosystem' },
  { name: 'Zee Music', note: 'Official music label partner' },
];

export interface SocialItem {
  label: string;
  status: string;
  url?: string;
}

export const SOCIAL_LINKS: SocialItem[] = [
  { label: 'Instagram', status: '@kishorefilmproductions' },
  {
    label: 'YouTube',
    status: 'Official Channel · 13K Subscribers',
    url: 'https://www.youtube.com/@kishorefilmproductions',
  },
  { label: 'Facebook', status: 'Kishore Film Productions' },
  { label: 'LinkedIn', status: 'Kishore Film Productions' },
];

export interface MusicTrack {
  code: string;
  side: 'A' | 'B';
  title: string;
  subtitle: string;
  artist: string;
  meta: string;
  views: string;
  duration: string;
  durationSec: number;
  note: string;
  badge: string;
  image: string;
  customPoster?: string;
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
    code: '01',
    side: 'A',
    title: 'Pyaar Di Drift',
    subtitle: 'Nakash Aziz ft. Prateek Gandhi · 1.1M Views',
    artist: 'Nakash Aziz ft. Prateek Gandhi',
    meta: '1.1M Views · Dir. Aman Prajapat',
    views: '1.1M',
    duration: '3:15',
    durationSec: 195,
    badge: '1.1M Views',
    note: 'Lead track from the official Kishore Film Productions YouTube channel. Sung by Nakash Aziz featuring Prateek Gandhi, directed by Aman Prajapat.',
    image: MEDIA_ASSETS.musicCoverA1,
    customPoster: MEDIA_ASSETS.songPosters.track01,
    slotCode: 'COVER 01',
    filter: 'contrast(1.06) brightness(0.94) saturate(0.96)',
    youtubeId: 'KOcOk9qzWAQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=KOcOk9qzWAQ',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=KOcOk9qzWAQ',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: '02',
    side: 'A',
    title: 'Aakhri Hadd',
    subtitle: 'Madhur Sharma & Anjana Ankur Singh · 369K Views',
    artist: 'Madhur Sharma & Anjana Ankur Singh',
    meta: '369K Views · Taher Shabbir, Raviraa Bhardwaj',
    views: '369K',
    duration: '3:15',
    durationSec: 195,
    badge: '369K Views',
    note: 'Soulful full-length release by Madhur Sharma & Anjana Ankur Singh featuring Taher Shabbir and Raviraa Bhardwaj.',
    image: MEDIA_ASSETS.musicCoverA2,
    customPoster: MEDIA_ASSETS.songPosters.track02,
    slotCode: 'COVER 02',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.92)',
    youtubeId: 'aPR0cuCN3EM',
    youtubeUrl: 'https://www.youtube.com/watch?v=aPR0cuCN3EM',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=aPR0cuCN3EM',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: '03',
    side: 'A',
    title: 'Tu Meri Heer',
    subtitle: 'Abhishek Tiwari · Shikha Verma · 187K Views',
    artist: 'Abhishek Tiwari · Shikha Verma',
    meta: '187K Views · Irshad Miran',
    views: '187K',
    duration: '5:01',
    durationSec: 301,
    badge: '187K Views',
    note: 'Expansive romantic single featuring Abhishek Tiwari, Shikha Verma, and Irshad Miran. Full 5-minute official audio & visual release.',
    image: MEDIA_ASSETS.musicCoverA3,
    customPoster: MEDIA_ASSETS.songPosters.track03,
    slotCode: 'COVER 03',
    filter: 'contrast(1.05) brightness(0.92) saturate(0.94)',
    youtubeId: 'qjpQnoN00GI',
    youtubeUrl: 'https://www.youtube.com/watch?v=qjpQnoN00GI',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=qjpQnoN00GI',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: '04',
    side: 'A',
    title: 'Tu Mera Mehboob Hai',
    subtitle: 'Anjana Ankur Singh ft. Shariq Shez · 64K Views',
    artist: 'Anjana Ankur Singh ft. Shariq Shez',
    meta: '64K Views · Full Song',
    views: '64K',
    duration: '3:11',
    durationSec: 191,
    badge: '64K Views',
    note: 'Full song released under Kishore Film Productions featuring Anjana Ankur Singh and Shariq Shez.',
    image: MEDIA_ASSETS.musicCoverA4,
    customPoster: MEDIA_ASSETS.songPosters.track04,
    slotCode: 'COVER 04',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.94)',
    youtubeId: 'NiLGi2JsQug',
    youtubeUrl: 'https://www.youtube.com/watch?v=NiLGi2JsQug',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=NiLGi2JsQug',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: '05',
    side: 'A',
    title: 'Attitude',
    subtitle: 'Reyen Eyes ft. Nita Shilimkar · 19K Views',
    artist: 'Reyen Eyes ft. Nita Shilimkar',
    meta: '19K Views · Punjabi Party Song',
    views: '19K',
    duration: '3:06',
    durationSec: 186,
    badge: '19K Views',
    note: 'High-energy Punjabi party song performed by Reyen Eyes featuring Nita Shilimkar.',
    image: MEDIA_ASSETS.musicCoverA5,
    customPoster: MEDIA_ASSETS.songPosters.track05,
    slotCode: 'COVER 05',
    filter: 'contrast(1.08) brightness(0.9) saturate(0.96)',
    youtubeId: '5QHBg73mYNY',
    youtubeUrl: 'https://www.youtube.com/watch?v=5QHBg73mYNY',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=5QHBg73mYNY',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: '06',
    side: 'A',
    title: 'NAAZ',
    subtitle: 'Shivangi Bhayana & Anjana Ankur · 17K Views',
    artist: 'Shivangi Bhayana & Anjana Ankur',
    meta: '17K Views · Twinkle Vasisht, Manish Rana',
    views: '17K',
    duration: '3:41',
    durationSec: 221,
    badge: '17K Views',
    note: 'Contemporary melodic single by Shivangi Bhayana & Anjana Ankur featuring Twinkle Vasisht and Manish Rana.',
    image: MEDIA_ASSETS.musicCoverA6,
    customPoster: MEDIA_ASSETS.songPosters.track06,
    slotCode: 'COVER 06',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.92)',
    youtubeId: 'awxoktUoS5M',
    youtubeUrl: 'https://www.youtube.com/watch?v=awxoktUoS5M',
    youtubeMusicUrl: 'https://music.youtube.com/watch?v=awxoktUoS5M',
    audioUrl: '',
    spotifyUrl: '',
  },
  {
    code: '07',
    side: 'A',
    title: 'Nigaah Tujh Par',
    subtitle: 'Jubin Nautiyal & Anjana Ankur Singh · 10K Views',
    artist: 'Jubin Nautiyal & Anjana Ankur Singh',
    meta: '10K Views · Full Song',
    views: '10K',
    duration: '3:29',
    durationSec: 209,
    badge: '10K Views',
    note: 'Full romantic song sung by Jubin Nautiyal & Anjana Ankur Singh from the official Kishore Film Productions catalogue.',
    image: MEDIA_ASSETS.musicCoverA7,
    customPoster: MEDIA_ASSETS.songPosters.track07,
    slotCode: 'COVER 07',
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
    shortLabel: 'Pyaar Di Drift',
    badge: '1.1M Views · Top Release',
    title: 'Pyaar Di Drift',
    description:
      'Channel flagship single sung by Nakash Aziz featuring Prateek Gandhi and directed by Aman Prajapat. Surpassed 1.1 million views on the official Kishore Film Productions YouTube channel.',
    metrics: [
      { label: 'Views', value: '1.1M+' },
      { label: 'Vocalist', value: 'Nakash Aziz' },
      { label: 'Featuring', value: 'Prateek Gandhi' },
      { label: 'Director', value: 'Aman Prajapat' },
    ],
    image: MEDIA_ASSETS.musicCoverA1,
    slotCode: 'JOURNEY 01 · 1.1M',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.94)',
    ctaLabel: 'Enquire for Music',
  },
  {
    num: '02',
    shortLabel: 'Aakhri Hadd',
    badge: '369K Views · Full Song',
    title: 'Aakhri Hadd',
    description:
      'Soulful romantic single performed by Madhur Sharma & Anjana Ankur Singh, featuring Taher Shabbir and Raviraa Bhardwaj with atmospheric cinematic grading.',
    metrics: [
      { label: 'Views', value: '369K+' },
      { label: 'Vocals', value: 'Madhur · Anjana' },
      { label: 'Cast', value: 'Taher · Raviraa' },
      { label: 'Format', value: 'Full Music Video' },
    ],
    image: MEDIA_ASSETS.musicCoverA2,
    slotCode: 'JOURNEY 02 · 369K',
    filter: 'contrast(1.06) brightness(0.9) saturate(0.92)',
    ctaLabel: 'Book a Music Video',
  },
  {
    num: '03',
    shortLabel: 'Tu Meri Heer',
    badge: '187K Views · Romantic Single',
    title: 'Tu Meri Heer',
    description:
      'Expansive 5-minute romantic ballad featuring Abhishek Tiwari, Shikha Verma, and Irshad Miran — blending poetic dusk framing with melodic storytelling.',
    metrics: [
      { label: 'Views', value: '187K+' },
      { label: 'Lead Vocal', value: 'Abhishek Tiwari' },
      { label: 'Featuring', value: 'Shikha · Irshad' },
      { label: 'Runtime', value: '5:01 Master' },
    ],
    image: MEDIA_ASSETS.musicCoverA3,
    slotCode: 'JOURNEY 03 · 187K',
    filter: 'contrast(1.05) brightness(0.92) saturate(0.94)',
    ctaLabel: 'Enquire for Session',
  },
  {
    num: '04',
    shortLabel: 'Tere Mere Darmiyaan',
    badge: 'Zee Music · Arishfa Khan',
    title: 'Tere Mere Darmiyaan',
    description:
      'Signature romantic single featuring Arishfa Khan, released with Zee Music.',
    metrics: [
      { label: 'Label', value: 'Zee Music' },
      { label: 'Featuring', value: 'Arishfa Khan' },
      { label: 'Category', value: 'Romantic Single' },
      { label: 'Format', value: 'Music Video' },
    ],
    image: MEDIA_ASSETS.journeyImg01,
    slotCode: '',
    filter: 'sepia(0.18) contrast(1.08) brightness(0.9)',
    ctaLabel: 'Label Collaboration',
  },
  {
    num: '05',
    shortLabel: 'Tu Mera Mehboob Hai',
    badge: '64K Views · Full Song',
    title: 'Tu Mera Mehboob Hai',
    description:
      'Heartfelt melodic single featuring Anjana Ankur Singh and Shariq Shez, produced end-to-end by Kishore Film Productions out of Mumbai.',
    metrics: [
      { label: 'Views', value: '64K+' },
      { label: 'Vocalist', value: 'Anjana Ankur' },
      { label: 'Featuring', value: 'Shariq Shez' },
      { label: 'Runtime', value: '3:11 Master' },
    ],
    image: MEDIA_ASSETS.musicCoverA4,
    slotCode: 'JOURNEY 05 · 64K',
    filter: 'contrast(1.06) brightness(0.9) saturate(0.94)',
    ctaLabel: 'Discuss Concept',
  },
  {
    num: '06',
    shortLabel: 'Attitude',
    badge: '19K Views · Punjabi Party',
    title: 'Attitude',
    description:
      'High-energy Punjabi party single performed by Reyen Eyes featuring Nita Shilimkar, driven by vibrant choreography and bold concert-style lighting.',
    metrics: [
      { label: 'Views', value: '19K+' },
      { label: 'Vocalist', value: 'Reyen Eyes' },
      { label: 'Featuring', value: 'Nita Shilimkar' },
      { label: 'Genre', value: 'Punjabi Party' },
    ],
    image: MEDIA_ASSETS.musicCoverA5,
    slotCode: 'JOURNEY 06 · 19K',
    filter: 'contrast(1.08) brightness(0.9) saturate(0.96)',
    ctaLabel: 'Plan a Pop Shoot',
  },
  {
    num: '07',
    shortLabel: 'NAAZ',
    badge: '17K Views · Contemporary',
    title: 'NAAZ',
    description:
      'Contemporary melodic single by Shivangi Bhayana & Anjana Ankur featuring Twinkle Vasisht and Manish Rana — styled for replay-driven visual impact.',
    metrics: [
      { label: 'Views', value: '17K+' },
      { label: 'Vocals', value: 'Shivangi · Anjana' },
      { label: 'Cast', value: 'Twinkle · Manish' },
      { label: 'Runtime', value: '3:41 Master' },
    ],
    image: MEDIA_ASSETS.musicCoverA6,
    slotCode: 'JOURNEY 07 · 17K',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.92)',
    ctaLabel: 'Production Brief',
  },
  {
    num: '08',
    shortLabel: 'Nigaah Tujh Par',
    badge: '10K Views · Jubin Nautiyal',
    title: 'Nigaah Tujh Par',
    description:
      'Intimate romantic single sung by Jubin Nautiyal & Anjana Ankur Singh from the official Kishore Film Productions YouTube catalogue.',
    metrics: [
      { label: 'Views', value: '10K+' },
      { label: 'Lead Vocal', value: 'Jubin Nautiyal' },
      { label: 'Co-Vocal', value: 'Anjana Ankur' },
      { label: 'Runtime', value: '3:29 Master' },
    ],
    image: MEDIA_ASSETS.musicCoverA7,
    slotCode: 'JOURNEY 08 · 10K',
    filter: 'contrast(1.06) brightness(0.92) saturate(0.94)',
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

/** Dedicated Feature Film Spotlight used strictly on Films & Production page */
export const FIRDOUS_FEATURE: FilmFrame = {
  code: 'FILM-01',
  num: '01',
  type: 'FEATURE FILM',
  title: 'FIRDOUS — The Whispers of Valley',
  subtitle: 'featuring Zoya Afroz & Ali Saffudin',
  timecode: 'TC 00:00:02:00',
  synopsis:
    'A poetic cinematic journey anchored in the breathtaking stillness of Kashmir. Featuring Zoya Afroz and Ali Saffudin, crafted as a flagship theatrical presentation from Kishore Film Productions.',
  credits:
    'Production: Kishore Film Productions · Cast: Zoya Afroz, Ali Saffudin · Location: Kashmir',
  image: MEDIA_ASSETS.filmReel01,
  slotCode: 'FIRDOUS · KASHMIR 4K',
  filter: 'sepia(0.24) contrast(1.1) brightness(0.86) saturate(0.76)',
  youtubeUrl: '',
};

/** 35mm Stage strictly on the Music Page: 6 verified Music Video Teasers & Full Songs */
export const FILM_FRAMES: FilmFrame[] = [
  {
    code: '01A',
    num: '01',
    type: 'MUSIC TEASER',
    title: 'Pyaar Di Drift — Teaser',
    subtitle: 'Nakash Aziz ft. Prateek Gandhi · Dir. Aman Prajapat',
    timecode: 'TC 00:00:18:04',
    synopsis:
      'Official teaser cut for Pyaar Di Drift — the channel’s top release with 1.1M+ views on YouTube.',
    credits: 'Channel: @kishorefilmproductions · Vocal: Nakash Aziz · Feat: Prateek Gandhi',
    image: 'https://i.ytimg.com/vi/oN2ae5t6x4Q/hqdefault.jpg',
    slotCode: 'TEASER 01A · YT',
    filter: 'contrast(1.06) brightness(0.9) saturate(0.92)',
    youtubeUrl: 'https://www.youtube.com/watch?v=oN2ae5t6x4Q',
  },
  {
    code: '02A',
    num: '02',
    type: 'MUSIC TEASER',
    title: 'Tu Meri Heer — Teaser',
    subtitle: 'Abhishek Tiwari · Shikha Verma · Irshad Miran',
    timecode: 'TC 00:01:02:14',
    synopsis:
      'Official teaser preview for Tu Meri Heer, featuring atmospheric romantic framing and evocative melody.',
    credits: 'Channel: @kishorefilmproductions · 187K+ Views on full song',
    image: 'https://i.ytimg.com/vi/mq2uJYKtnrc/hqdefault.jpg',
    slotCode: 'TEASER 02A · YT',
    filter: 'contrast(1.06) brightness(0.9) saturate(0.92)',
    youtubeUrl: 'https://www.youtube.com/watch?v=mq2uJYKtnrc',
  },
  {
    code: '03A',
    num: '03',
    type: 'MUSIC TEASER',
    title: 'Attitude — Teaser',
    subtitle: 'Reyen Eyes ft. Nita Shilimkar · Punjabi Party Song',
    timecode: 'TC 00:01:44:08',
    synopsis:
      'Official high-energy teaser for Attitude — Punjabi party anthem from Kishore Film Productions.',
    credits: 'Channel: @kishorefilmproductions · Vocal: Reyen Eyes · Feat: Nita Shilimkar',
    image: 'https://i.ytimg.com/vi/mpNLjPuVOk8/hqdefault.jpg',
    slotCode: 'TEASER 03A · YT',
    filter: 'contrast(1.08) brightness(0.88) saturate(0.94)',
    youtubeUrl: 'https://www.youtube.com/watch?v=mpNLjPuVOk8',
  },
  {
    code: '04A',
    num: '04',
    type: 'MUSIC TEASER',
    title: 'NAAZ — Teaser',
    subtitle: 'Shivangi Bhayana & Anjana Ankur · Twinkle Vasisht',
    timecode: 'TC 00:02:29:19',
    synopsis:
      'Official teaser preview for NAAZ featuring Twinkle Vasisht and Manish Rana.',
    credits: 'Channel: @kishorefilmproductions · Shivangi Bhayana & Anjana Ankur',
    image: 'https://i.ytimg.com/vi/uhN3KVDb9VU/hqdefault.jpg',
    slotCode: 'TEASER 04A · YT',
    filter: 'contrast(1.06) brightness(0.88) saturate(0.92)',
    youtubeUrl: 'https://www.youtube.com/watch?v=uhN3KVDb9VU',
  },
  {
    code: '05A',
    num: '05',
    type: 'FULL SONG',
    title: 'Aakhri Hadd — Official Video',
    subtitle: 'Madhur Sharma & Anjana Ankur Singh · 369K Views',
    timecode: 'TC 00:03:15:00',
    synopsis:
      'Full official video for Aakhri Hadd starring Taher Shabbir and Raviraa Bhardwaj — over 369K views on YouTube.',
    credits: 'Channel: @kishorefilmproductions · Vocals: Madhur Sharma & Anjana Ankur Singh',
    image: 'https://i.ytimg.com/vi/aPR0cuCN3EM/hqdefault.jpg',
    slotCode: 'SONG 05A · 369K',
    filter: 'contrast(1.06) brightness(0.9) saturate(0.94)',
    youtubeUrl: 'https://www.youtube.com/watch?v=aPR0cuCN3EM',
  },
  {
    code: '06A',
    num: '06',
    type: 'FULL SONG',
    title: 'Nigaah Tujh Par — Official Video',
    subtitle: 'Jubin Nautiyal & Anjana Ankur Singh · 10K Views',
    timecode: 'TC 00:03:29:12',
    synopsis:
      'Full official music video sung by Jubin Nautiyal & Anjana Ankur Singh from the Kishore Film Productions catalogue.',
    credits: 'Channel: @kishorefilmproductions · Vocals: Jubin Nautiyal & Anjana Ankur Singh',
    image: 'https://i.ytimg.com/vi/dDTYFnVCsSo/hqdefault.jpg',
    slotCode: 'SONG 06A · JUBIN',
    filter: 'contrast(1.06) brightness(0.9) saturate(0.94)',
    youtubeUrl: 'https://www.youtube.com/watch?v=dDTYFnVCsSo',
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
    kicker: 'Feature Film',
    meta: 'Kashmir · Zoya Afroz & Ali Saffudin',
    description:
      'A poetic feature film set across the serene valleys of Kashmir, starring Zoya Afroz and Ali Saffudin.',
    highlights: [
      { label: 'Lead Cast', value: 'Zoya Afroz' },
      { label: 'Co-Lead', value: 'Ali Saffudin' },
      { label: 'Location', value: 'Kashmir Valley' },
      { label: 'Format', value: 'Feature Film' },
    ],
    image: MEDIA_ASSETS.portfolioPoster01,
    slotCode: '',
    filter: 'sepia(0.24) contrast(1.1) brightness(0.84) saturate(0.74)',
    youtubeUrl: '',
  },
  {
    code: 'TV',
    title: 'Mythological Television',
    kicker: 'Broadcast Series',
    meta: 'Heritage & Period Scale',
    description:
      'Grand Indian mythological television crafted with intricate production design and disciplined multi-unit shoots.',
    highlights: [
      { label: 'Genre', value: 'Mythological' },
      { label: 'Scale', value: 'Period Sets' },
      { label: 'Format', value: 'Episodic TV' },
      { label: 'Workflow', value: 'Multi-Unit' },
    ],
    image: MEDIA_ASSETS.portfolioPoster02,
    slotCode: '',
    filter: 'sepia(0.22) contrast(1.08) brightness(0.88) saturate(0.92)',
    youtubeUrl: '',
  },
  {
    code: 'ADS',
    title: 'Commercial & Brand Campaigns',
    kicker: 'Advertising Films',
    meta: '200+ Commercials Delivered',
    description:
      'High-precision TVCs, digital campaigns, and corporate brand films engineered from concept to final master.',
    highlights: [
      { label: 'Delivered', value: '200+ Shoots' },
      { label: 'Formats', value: 'TVCs & Digital' },
      { label: 'Scope', value: 'End-to-End' },
      { label: 'Base', value: 'Mumbai, India' },
    ],
    image: MEDIA_ASSETS.portfolioPoster03,
    slotCode: '',
    filter: 'sepia(0.22) contrast(1.12) brightness(0.84) saturate(0.74)',
    youtubeUrl: '',
  },
  {
    code: 'OTT',
    title: 'OTT & Digital Originals',
    kicker: 'Streaming Ecosystem',
    meta: 'Netflix · Prime Video · Hotstar · ZEE5',
    description:
      'Platform-ready episodic series and digital originals built to India’s leading OTT technical standards.',
    highlights: [
      { label: 'Platforms', value: 'Netflix · Prime' },
      { label: 'Ecosystem', value: 'Hotstar · ZEE5' },
      { label: 'Master', value: '4K Digital' },
      { label: 'Format', value: 'Web Originals' },
    ],
    image: MEDIA_ASSETS.portfolioPoster04,
    slotCode: '',
    filter: 'sepia(0.26) contrast(1.1) brightness(0.82) saturate(0.72)',
    youtubeUrl: '',
  },
  {
    code: 'NEXT',
    title: 'Upcoming Productions',
    kicker: '2026 Slate',
    meta: 'Films · OTT · Brand Cinema',
    description:
      'New theatrical features, series, and creative partnerships currently advancing through development in Mumbai.',
    highlights: [
      { label: 'Slate', value: 'Features & OTT' },
      { label: 'Stage', value: 'Development' },
      { label: 'Partnerships', value: 'Co-Production' },
      { label: 'Horizon', value: '2026 & Beyond' },
    ],
    image: MEDIA_ASSETS.portfolioPoster06,
    slotCode: '',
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
      'Recognised at the Dadasaheb Phalke Awards in 2022 and 2023 for Best Producer and Best Production House.',
    image: MEDIA_ASSETS.spotlightImg01,
    slotCode: '',
    filter: 'sepia(0.24) brightness(0.82) contrast(1.08)',
  },
  {
    num: '02',
    title: 'LOT — Best Production Company',
    badge: '2025',
    badgeStyle: 'gold',
    shortSummary: 'Named Best Production Company 2025 by LOT.',
    fullDetail:
      'Honoured by LOT as Best Production Company 2025 for sustained excellence across film, commercial, and music production.',
    image: MEDIA_ASSETS.spotlightImg02,
    slotCode: '',
    filter: 'sepia(0.28) brightness(0.8) contrast(1.1)',
  },
  {
    num: '03',
    title: 'Indian Excellence & Mid-Day',
    badge: '2023',
    badgeStyle: 'cream',
    shortSummary: 'Best Production House and Youngest Producer recognition.',
    fullDetail:
      'Winner of Indian Excellence 2023 for Best Production House alongside Mid-Day Youngest Producer honours for Karishma Kishore.',
    image: MEDIA_ASSETS.spotlightImg03,
    slotCode: '',
    filter: 'sepia(0.22) brightness(0.8) contrast(1.1)',
  },
  {
    num: '04',
    title: 'Notable Collaborations',
    badge: 'TALENT',
    badgeStyle: 'accent',
    shortSummary: 'Featuring Arishfa Khan, Zoya Afroz, and Ali Saffudin.',
    fullDetail:
      'On-screen collaborations include Arishfa Khan (Tere Mere Darmiyaan, Zee Music) and Zoya Afroz & Ali Saffudin (FIRDOUS).',
    image: MEDIA_ASSETS.spotlightImg04,
    slotCode: '',
    filter: 'sepia(0.22) brightness(0.84) contrast(1.1)',
  },
  {
    num: '05',
    title: 'Press & Media',
    badge: 'FEATURES',
    badgeStyle: 'cream',
    shortSummary: 'Editorial interviews and trade coverage from Mumbai.',
    fullDetail:
      'Press features and official media kits for Kishore Film Productions are available directly via the studio desk.',
    image: MEDIA_ASSETS.spotlightImg05,
    slotCode: '',
    filter: 'sepia(0.24) brightness(0.8) contrast(1.08)',
  },
  {
    num: '06',
    title: 'Studio Moments',
    badge: 'BTS',
    badgeStyle: 'cream',
    shortSummary: 'Behind-the-scenes craft from soundstage to valley locations.',
    fullDetail:
      'Curated stills spanning Kashmir location units, Mumbai soundstages, and brand campaign productions.',
    image: MEDIA_ASSETS.spotlightImg06,
    slotCode: '',
    filter: 'sepia(0.26) brightness(0.8) contrast(1.08)',
  },
];

export const MUSIC_MARQUEE_ITEMS = [
  'PYAAR DI DRIFT 1.1M',
  'AAKHRI HADD',
  'TU MERI HEER',
  'TERE MERE DARMIYAAN',
  'ZEE MUSIC',
  '55+ MUSIC VIDEOS',
  'JUBIN NAUTIYAL',
  'NAKASH AZIZ',
];

export const FILMS_MARQUEE_ITEMS = [
  'FIRDOUS',
  'KASHMIR CINEMA',
  '200+ COMMERCIALS',
  'MYTHOLOGICAL TV',
  'NETFLIX & PRIME',
  'DADASAHEB PHALKE AWARD',
  'LOT 2025',
  'MUMBAI, INDIA',
];

export const MARQUEE_ITEMS = MUSIC_MARQUEE_ITEMS;

export interface ClapperScene {
  index: string;
  scene: string;
  label: string;
  pill: string;
  thin: string;
  bold: string;
  desc: string;
  image: string;
}

export const CLAPPER_SCENES: ClapperScene[] = [
  {
    index: '00',
    scene: 'STUDIO',
    label: 'Studio',
    pill: 'FILMS & PRODUCTION',
    thin: 'KISHORE FILM',
    bold: 'PRODUCTIONS.',
    desc: 'Films, commercials, OTT originals & creative direction from Mumbai.',
    image: MEDIA_ASSETS.heroCover,
  },
  {
    index: '01',
    scene: 'FILMS',
    label: 'Films',
    pill: 'FEATURE FILMS',
    thin: 'CINEMATIC',
    bold: 'FILMS.',
    desc: 'Character-driven feature cinema crafted for big screens worldwide.',
    image: MEDIA_ASSETS.clapperScenes.films,
  },
  {
    index: '02',
    scene: 'TELEVISION',
    label: 'Television',
    pill: 'BROADCAST',
    thin: 'TELEVISION',
    bold: 'SERIALS.',
    desc: 'Engaging episodic drama built for Indian household audiences.',
    image: MEDIA_ASSETS.clapperScenes.television,
  },
  {
    index: '03',
    scene: 'MYTHOLOGY',
    label: 'Mythology',
    pill: 'HERITAGE',
    thin: 'MYTHOLOGICAL',
    bold: 'SAGAS.',
    desc: 'Culturally rooted narratives brought alive with monumental scale.',
    image: MEDIA_ASSETS.clapperScenes.mythology,
  },
  {
    index: '04',
    scene: 'OTT',
    label: 'OTT',
    pill: 'STREAMING',
    thin: 'OTT &',
    bold: 'WEB SERIES.',
    desc: 'Prestige digital storytelling for Netflix, Prime Video, Hotstar & ZEE5.',
    image: MEDIA_ASSETS.clapperScenes.ott,
  },
  {
    index: '05',
    scene: 'COMMERCIALS',
    label: 'Commercials',
    pill: '200+ SHOOTS',
    thin: 'COMMERCIAL',
    bold: 'AD FILMS.',
    desc: 'High-impact brand storytelling and corporate visual campaigns.',
    image: MEDIA_ASSETS.clapperScenes.commercials,
  },
  {
    index: '06',
    scene: 'MUSIC',
    label: 'Music',
    pill: '55+ VIDEOS',
    thin: 'MUSIC',
    bold: 'VIDEOS.',
    desc: 'Soulful visual worlds crafted alongside artists and leading labels.',
    image: MEDIA_ASSETS.clapperScenes.music,
  },
  {
    index: '07',
    scene: 'DIRECTION',
    label: 'Direction',
    pill: 'CREATIVE',
    thin: 'CREATIVE',
    bold: 'DIRECTION.',
    desc: 'Distinctive visual grammar, moodboards, and cohesive storytelling.',
    image: MEDIA_ASSETS.clapperScenes.direction,
  },
  {
    index: '08',
    scene: 'SCRIPTING',
    label: 'Scripting',
    pill: 'STORY',
    thin: 'SCRIPT &',
    bold: 'STORY.',
    desc: 'Original screenplays, narrative structure, and concept development.',
    image: MEDIA_ASSETS.clapperScenes.scripting,
  },
  {
    index: '09',
    scene: 'EDITING',
    label: 'Editing',
    pill: 'FINISHING',
    thin: 'POST &',
    bold: 'EDITING.',
    desc: 'Seamless offline cut, DI colour grading, and master delivery.',
    image: MEDIA_ASSETS.clapperScenes.editing,
  },
  {
    index: '10',
    scene: 'CASTING',
    label: 'Casting',
    pill: 'TALENT',
    thin: 'CELEBRITY &',
    bold: 'CASTING.',
    desc: 'Artist coordination across prominent actors, singers, and performers.',
    image: MEDIA_ASSETS.clapperScenes.casting,
  },
  {
    index: '11',
    scene: 'LOCATIONS',
    label: 'Locations',
    pill: 'EXECUTION',
    thin: 'LINE &',
    bold: 'LOCATIONS.',
    desc: 'Complete shoot logistics, scheduling, and unit execution pan-India.',
    image: MEDIA_ASSETS.clapperScenes.locations,
  },
  {
    index: '12',
    scene: 'PROMOTIONS',
    label: 'Promotions',
    pill: 'LAUNCH',
    thin: 'PROMO',
    bold: 'CAMPAIGNS.',
    desc: 'Strategic teasers, posters, digital buzz, and release rollouts.',
    image: MEDIA_ASSETS.clapperScenes.promotions,
  },
];

/* =========================================================================
   AWARDS & GALLERY PAGE DATA (#/awards-gallery)
   Verified Kishore Film Productions honours & empty-ready archive slots.
   ========================================================================= */

export type GalleryCategory = 'ALL' | 'AWARDS' | 'ON SET' | 'CELEBRITY' | 'PRESS';

export interface GalleryLightboxItem {
  id: string;
  indexLabel: string;
  category: Exclude<GalleryCategory, 'ALL'> | 'RECOGNITION';
  year: number;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
}

export const GALLERY_SPOTLIGHT: GalleryLightboxItem[] = [
  {
    id: 'spot-1',
    indexLabel: '01 / 05',
    category: 'AWARDS',
    year: 2023,
    title: 'Dadasaheb Phalke Award',
    subtitle: 'Best Producer · 2022 & 2023',
    caption:
      'Back-to-back Best Producer recognition at the Dadasaheb Phalke Awards honouring leadership across cinema, commercials, and music.',
    image: MEDIA_ASSETS.gallery.spotlight01,
  },
  {
    id: 'spot-2',
    indexLabel: '02 / 05',
    category: 'AWARDS',
    year: 2023,
    title: 'Dadasaheb Phalke Award',
    subtitle: 'Best Production House · 2022 & 2023',
    caption:
      'Two consecutive years recognised as Best Production House for consistent quality across ad shoots, music videos, and original content.',
    image: MEDIA_ASSETS.gallery.spotlight02,
  },
  {
    id: 'spot-3',
    indexLabel: '03 / 05',
    category: 'AWARDS',
    year: 2025,
    title: 'LOT Award 2025',
    subtitle: 'Best Production Company · 2025',
    caption:
      'Awarded Best Production Company at LOT Award 2025 following a landmark year of releases and brand collaborations.',
    image: MEDIA_ASSETS.gallery.spotlight03,
  },
  {
    id: 'spot-4',
    indexLabel: '04 / 05',
    category: 'AWARDS',
    year: 2023,
    title: 'Indian Excellence Award',
    subtitle: '2023 Honour',
    caption:
      'National recognition celebrating creative direction, production discipline, and contribution to contemporary Indian entertainment.',
    image: MEDIA_ASSETS.gallery.spotlight04,
  },
  {
    id: 'spot-5',
    indexLabel: '05 / 05',
    category: 'RECOGNITION',
    year: 2022,
    title: 'Mid-Day Award',
    subtitle: 'Best Production House · Youngest Producer Recognition',
    caption:
      'Honoured by Mid-Day as Best Production House alongside special recognition for Karishma Kishore as Youngest Producer.',
    image: MEDIA_ASSETS.gallery.spotlight05,
  },
];

export interface GalleryWallItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'ALL'>;
  year: number;
  honourKey?: string;
  caption: string;
  image: string;
}

// Exactly 12 items: 5 AWARDS, 3 ON SET, 2 CELEBRITY, 2 PRESS
export const GALLERY_WALL_ITEMS: GalleryWallItem[] = [
  {
    id: 'w-01',
    num: '01',
    title: 'Dadasaheb Phalke · Best Producer',
    subtitle: 'Ceremony Stage Honour · 2022 & 2023',
    category: 'AWARDS',
    year: 2023,
    honourKey: 'dadasaheb-producer',
    caption: 'Dadasaheb Phalke Award stage recognition for Best Producer (2022 & 2023).',
    image: MEDIA_ASSETS.gallery.award01,
  },
  {
    id: 'w-02',
    num: '02',
    title: 'Dadasaheb Phalke · Production House',
    subtitle: 'Trophy Presentation · 2022 & 2023',
    category: 'AWARDS',
    year: 2022,
    honourKey: 'dadasaheb-house',
    caption: 'Best Production House recognition across back-to-back award seasons.',
    image: MEDIA_ASSETS.gallery.award02,
  },
  {
    id: 'w-03',
    num: '03',
    title: 'FIRDOUS · Kashmir Location Unit',
    subtitle: 'Principal Production Still',
    category: 'ON SET',
    year: 2025,
    caption: 'On-location production frame from the priority feature film FIRDOUS — The Whispers of Valley.',
    image: MEDIA_ASSETS.gallery.onSet01,
  },
  {
    id: 'w-04',
    num: '04',
    title: 'LOT Award 2025 · Best Company',
    subtitle: 'Ceremony Moment · 2025',
    category: 'AWARDS',
    year: 2025,
    honourKey: 'lot-2025',
    caption: 'LOT Award 2025 honouring Kishore Film Productions as Best Production Company.',
    image: MEDIA_ASSETS.gallery.award03,
  },
  {
    id: 'w-05',
    num: '05',
    title: 'Artist & Talent Collaboration',
    subtitle: 'Featured Cast & Singers',
    category: 'CELEBRITY',
    year: 2023,
    caption: 'Archive moment with leading actors, vocalists, and creative collaborators.',
    image: MEDIA_ASSETS.gallery.celebrity01,
  },
  {
    id: 'w-06',
    num: '06',
    title: 'Indian Excellence Award 2023',
    subtitle: 'Official Ceremony Archive',
    category: 'AWARDS',
    year: 2023,
    honourKey: 'indian-excellence-midday',
    caption: 'Indian Excellence Award 2023 recognising creative excellence in Indian production.',
    image: MEDIA_ASSETS.gallery.award04,
  },
  {
    id: 'w-07',
    num: '07',
    title: 'Studio Foundations · First Slate',
    subtitle: 'Mumbai Inaugural Productions',
    category: 'ON SET',
    year: 2017,
    caption: 'Early production setups marking the launch of Kishore Film Productions in December 2017.',
    image: MEDIA_ASSETS.gallery.onSet02,
  },
  {
    id: 'w-08',
    num: '08',
    title: 'Brand & Media Press Feature',
    subtitle: 'Editorial Coverage · Print & Digital',
    category: 'PRESS',
    year: 2021,
    caption: 'Editorial feature highlighting growth across 200+ commercial shoots and music releases.',
    image: MEDIA_ASSETS.gallery.press01,
  },
  {
    id: 'w-09',
    num: '09',
    title: 'Mid-Day Award · Youngest Producer',
    subtitle: 'Best Production House Recognition',
    category: 'AWARDS',
    year: 2022,
    honourKey: 'indian-excellence-midday',
    caption: 'Mid-Day Award recognition honouring Best Production House and Youngest Producer.',
    image: MEDIA_ASSETS.gallery.award05,
  },
  {
    id: 'w-10',
    num: '10',
    title: 'Music Video Floor & Lighting Rig',
    subtitle: 'Zee Music & Independent Releases',
    category: 'ON SET',
    year: 2019,
    caption: 'Behind-the-scenes unit frame from the growing 55+ music video production slate.',
    image: MEDIA_ASSETS.gallery.onSet03,
  },
  {
    id: 'w-11',
    num: '11',
    title: 'Red Carpet & Guest Appearances',
    subtitle: 'Industry Evenings · Mumbai',
    category: 'CELEBRITY',
    year: 2025,
    caption: 'Evening ceremony and screening appearances across the Mumbai entertainment circuit.',
    image: MEDIA_ASSETS.gallery.celebrity02,
  },
  {
    id: 'w-12',
    num: '12',
    title: 'Upcoming 2026 Feature & OTT Slate',
    subtitle: 'Press Announcements & Lookbooks',
    category: 'PRESS',
    year: 2026,
    caption: 'Press stills and official launch announcements preparing the 2026 theatrical and OTT slate.',
    image: MEDIA_ASSETS.gallery.press02,
  },
];

export interface GalleryYearBook {
  year: number;
  shade: string;
  heightPct: number;
  title: string;
  summary: string;
  prints: [string, string, string];
  printLabels: [string, string, string];
}

export const GALLERY_YEAR_BOOKS: GalleryYearBook[] = [
  {
    year: 2017,
    shade: '#1c1917',
    heightPct: 76,
    title: 'Studio Founded',
    summary:
      'Kishore Film Productions launches in December 2017 in Mumbai as a tribute to legacy and cinema.',
    prints: [
      MEDIA_ASSETS.gallery.year2017a,
      MEDIA_ASSETS.gallery.year2017b,
      MEDIA_ASSETS.gallery.year2017c,
    ],
    printLabels: ['Inaugural Slate', 'Mumbai Office', 'First Unit'],
  },
  {
    year: 2019,
    shade: '#211d1a',
    heightPct: 84,
    title: 'Commercial Momentum',
    summary:
      'Scaling rapidly into brand films, television commercials, and early independent music video sets.',
    prints: [
      MEDIA_ASSETS.gallery.year2019a,
      MEDIA_ASSETS.gallery.year2019b,
      MEDIA_ASSETS.gallery.year2019c,
    ],
    printLabels: ['Ad Floor', 'Soundstage', 'Music Unit'],
  },
  {
    year: 2021,
    shade: '#191715',
    heightPct: 80,
    title: 'Zee Music & Scale',
    summary:
      'Expanding music video partnerships including Tere Mere Darmiyaan alongside growing brand campaigns.',
    prints: [
      MEDIA_ASSETS.gallery.year2021a,
      MEDIA_ASSETS.gallery.year2021b,
      MEDIA_ASSETS.gallery.year2021c,
    ],
    printLabels: ['Label Release', 'Press Feature', 'Camera Crew'],
  },
  {
    year: 2022,
    shade: '#25201b',
    heightPct: 92,
    title: 'First National Honours',
    summary:
      'Dadasaheb Phalke Award year one for Best Producer and Best Production House, plus Mid-Day recognition.',
    prints: [
      MEDIA_ASSETS.gallery.year2022a,
      MEDIA_ASSETS.gallery.year2022b,
      MEDIA_ASSETS.gallery.year2022c,
    ],
    printLabels: ['Phalke Stage', 'Mid-Day Award', 'Trophy Night'],
  },
  {
    year: 2023,
    shade: '#2b241d',
    heightPct: 96,
    title: 'Back-to-Back Acclaim',
    summary:
      'Second consecutive Dadasaheb Phalke Award season alongside the Indian Excellence Award 2023.',
    prints: [
      MEDIA_ASSETS.gallery.year2023a,
      MEDIA_ASSETS.gallery.year2023b,
      MEDIA_ASSETS.gallery.year2023c,
    ],
    printLabels: ['Phalke 2023', 'Excellence Award', 'Artist Night'],
  },
  {
    year: 2025,
    shade: '#201c19',
    heightPct: 88,
    title: 'LOT Award & FIRDOUS',
    summary:
      'Best Production Company at LOT Award 2025 with Pyaar Di Drift crossing 1.1M+ views and FIRDOUS in focus.',
    prints: [
      MEDIA_ASSETS.gallery.year2025a,
      MEDIA_ASSETS.gallery.year2025b,
      MEDIA_ASSETS.gallery.year2025c,
    ],
    printLabels: ['LOT 2025', 'FIRDOUS Unit', 'Red Carpet'],
  },
  {
    year: 2026,
    shade: '#1e1b18',
    heightPct: 82,
    title: 'Next Cinema Chapter',
    summary:
      '200+ ad shoots, 55+ music videos, 5 verified honours, and an ambitious theatrical and OTT slate ahead.',
    prints: [
      MEDIA_ASSETS.gallery.year2026a,
      MEDIA_ASSETS.gallery.year2026b,
      MEDIA_ASSETS.gallery.year2026c,
    ],
    printLabels: ['Press Slate', 'OTT Originals', 'Studio Look'],
  },
];

export interface GalleryHonourPolaroid {
  id: string;
  honourKey: string;
  title: string;
  yearTag: string;
  category: string;
  citation: string;
  tiltDeg: string;
  tapeDeg: string;
  image: string;
  filterYear?: number;
}

export const GALLERY_HONOUR_CARDS: GalleryHonourPolaroid[] = [
  {
    id: 'pol-1',
    honourKey: 'dadasaheb-producer',
    title: 'Dadasaheb Phalke',
    yearTag: '2022 & 2023',
    category: 'BEST PRODUCER',
    citation:
      'Two consecutive years recognising Karishma Kishore for executive leadership across film, ad, and music production.',
    tiltDeg: '-4deg',
    tapeDeg: '-7deg',
    image: MEDIA_ASSETS.gallery.polaroid01,
    filterYear: 2023,
  },
  {
    id: 'pol-2',
    honourKey: 'dadasaheb-house',
    title: 'Dadasaheb Phalke',
    yearTag: '2022 & 2023',
    category: 'PRODUCTION HOUSE',
    citation:
      'Honoured back-to-back as Best Production House for disciplined execution across 200+ commercials and 55+ music videos.',
    tiltDeg: '3deg',
    tapeDeg: '5deg',
    image: MEDIA_ASSETS.gallery.polaroid02,
    filterYear: 2022,
  },
  {
    id: 'pol-3',
    honourKey: 'lot-2025',
    title: 'LOT Award 2025',
    yearTag: '2025',
    category: 'BEST COMPANY',
    citation:
      'Awarded Best Production Company at LOT Award 2025 celebrating creative impact and growing digital reach.',
    tiltDeg: '-2deg',
    tapeDeg: '-4deg',
    image: MEDIA_ASSETS.gallery.polaroid03,
    filterYear: 2025,
  },
  {
    id: 'pol-4',
    honourKey: 'indian-excellence-midday',
    title: 'Indian Excellence & Mid-Day',
    yearTag: '2022 & 2023',
    category: 'YOUNGEST PRODUCER',
    citation:
      'Dual recognition spanning the Indian Excellence Award 2023 and Mid-Day Award for Best Production House.',
    tiltDeg: '5deg',
    tapeDeg: '6deg',
    image: MEDIA_ASSETS.gallery.polaroid04,
    filterYear: 2023,
  },
];

export interface PressKitAsset {
  id: string;
  title: string;
  subtitle: string;
  webSpec: string;
  printSpec: string;
  creditLine: string;
  image: string;
}

export const PRESS_KIT_ASSETS: PressKitAsset[] = [
  {
    id: 'kit-profile',
    title: 'Company Profile Deck',
    subtitle: 'PDF · Brand & Investor Overview',
    webSpec: 'PDF · 4.2 MB · 150 DPI',
    printSpec: 'PDF/X · 24 MB · 300 DPI',
    creditLine: 'Courtesy: Kishore Film Productions (Mumbai, Est. 2017)',
    image: MEDIA_ASSETS.gallery.kitProfile,
  },
  {
    id: 'kit-certs',
    title: 'Award Certificates & Photos',
    subtitle: 'High-Res Ceremony Pack',
    webSpec: 'ZIP · 18 MB · sRGB JPG',
    printSpec: 'ZIP · 110 MB · CMYK TIFF',
    creditLine: 'Award Archive © Kishore Film Productions · Mumbai',
    image: MEDIA_ASSETS.gallery.kitCertificates,
  },
  {
    id: 'kit-logos',
    title: 'Official Logos & Brand Kit',
    subtitle: 'Monogram & Wordmarks',
    webSpec: 'ZIP · 2.4 MB · SVG / PNG',
    printSpec: 'ZIP · 14 MB · EPS / PDF',
    creditLine: 'Official Brand Mark — Kishore Film Productions',
    image: MEDIA_ASSETS.gallery.kitLogos,
  },
  {
    id: 'kit-founders',
    title: 'Founder & Studio Stills',
    subtitle: 'Press-Ready Portraits',
    webSpec: 'ZIP · 9.6 MB · 2000px JPG',
    printSpec: 'ZIP · 64 MB · 300 DPI TIFF',
    creditLine: 'Portraits © Kishore Film Productions · Editorial Use',
    image: MEDIA_ASSETS.gallery.kitFounders,
  },
];

export const GALLERY_YEAR_RULER = [
  2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026,
] as const;
