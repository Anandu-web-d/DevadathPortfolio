export interface Project {
  id: string
  number: string
  title: string
  category: 'video' | 'poster' | 'photography'
  categoryLabel: string
  description: string
  visualSummary: string
  thumbnail: string
  mediaSource: string
  externalProjectLink: string
  mediaType: 'video' | 'image'
  accessibilityText: string
  year: string
  role: string
  tags: string[]
  clientOrTheme: string
  duration?: string
  aspectRatio: string
}

export const projects: Project[] = [
  {
    id: 'fast-cut-montage',
    number: '01',
    title: 'Fast Cut Montage',
    category: 'video',
    categoryLabel: 'Video / Short-Form',
    description:
      'High-energy, rhythmic cuts synchronized with punchy sound design and micro-stems. Built to capture instant attention with aggressive momentum, dynamic zooms, and frame-accurate beat alignment.',
    visualSummary: 'Rhythmic cuts & punchy audio sync with hyper-kinetic motion.',
    thumbnail: '/work-covers/fast-cut-montage.webp',
    mediaSource: '/videos/fast-cut-montage.mp4',
    externalProjectLink: 'https://www.instagram.com/reel/DZM4sRAv0Nq/',
    mediaType: 'video',
    accessibilityText: 'Preview poster for Fast Cut Montage video edit by Devadathan R',
    year: '2024',
    role: 'Lead Video Editor & Sound Designer',
    tags: ['Short-Form', 'Fast Cut', 'Sound Design', 'Speed Ramping'],
    clientOrTheme: 'Independent Short-Form Visual',
    duration: '0:20',
    aspectRatio: '16:9',
  },
  {
    id: 'travel-cinematography',
    number: '02',
    title: 'Travel Cinematography',
    category: 'video',
    categoryLabel: 'Video / Travel Cine',
    description:
      'Atmospheric travel reel capturing raw geography, tranquil natural motion, ambient soundscapes, and patient cinematic pacing. Color graded with earthy organic tones to preserve documentary realism.',
    visualSummary: 'Atmospheric pacing & organic color-grading through natural landscapes.',
    thumbnail: '/work-covers/travel-cinematography.webp',
    mediaSource: '/videos/travel-cinematography.mp4',
    externalProjectLink: 'https://www.instagram.com/reel/DUDjTxekvzZ/',
    mediaType: 'video',
    accessibilityText: 'Preview poster for Travel Cinematography reel by Devadathan R',
    year: '2024',
    role: 'Cinematographer & Colorist',
    tags: ['Cinematography', 'Travel', 'Pacing', 'Landscape', 'Soundscape'],
    clientOrTheme: 'Travel Diary Sequence',
    duration: '1:08',
    aspectRatio: '9:16',
  },
  {
    id: 'cinematic-film-tribute',
    number: '03',
    title: 'Cinematic Film Tribute',
    category: 'video',
    categoryLabel: 'Video / Tribute',
    description:
      'A deeply emotive tribute sequence honoring classical film framing, expressive character glances, and sustained dramatic tension. Sculpted with deliberate stillness and crescendo audio.',
    visualSummary: 'Emotive character framing & slow-burn narrative tension.',
    thumbnail: '/work-covers/cinematic-film-tribute.webp',
    mediaSource: '/videos/cinematic-film-tribute.mp4',
    externalProjectLink: 'https://www.instagram.com/reel/C26_534P3Dp/',
    mediaType: 'video',
    accessibilityText: 'Preview poster for Cinematic Film Tribute by Devadathan R',
    year: '2024',
    role: 'Editorial Montage & Archival Curation',
    tags: ['Film Tribute', 'Storytelling', 'Emotion', 'Cinema', 'Pacing'],
    clientOrTheme: 'Cinema Retrospective',
    duration: '0:40',
    aspectRatio: '16:9',
  },
  {
    id: 'effects-based-cine-edit',
    number: '04',
    title: 'Effects-Based Cine Edit',
    category: 'video',
    categoryLabel: 'Video / VFX Editing',
    description:
      'A dynamic showcase combining seamless match cuts, speed ramps, rotational whip pans, and intricate spatial audio transitions to create continuous motion flow.',
    visualSummary: 'Speed ramps & seamless whip pans with continuous motion flow.',
    thumbnail: '/work-covers/effects-based-cine-edit.webp',
    mediaSource: '/videos/effects-based-cine-edit.mp4',
    externalProjectLink: 'https://www.instagram.com/reel/C6Vv3LCP8O7/',
    mediaType: 'video',
    accessibilityText: 'Preview poster for Effects-Based Cine Edit by Devadathan R',
    year: '2024',
    role: 'VFX Editor & Motion Designer',
    tags: ['VFX Editing', 'Transitions', 'Speed Ramps', 'Match Cuts'],
    clientOrTheme: 'Visual Rhythm Exploration',
    duration: '0:36',
    aspectRatio: '9:16',
  },
  {
    id: 'christopher-nolan-tribute',
    number: '05',
    title: 'Christopher Nolan Tribute',
    category: 'video',
    categoryLabel: 'Video / Cinema Tribute',
    description:
      'Homage to Christopher Nolan’s hallmark narrative cross-cutting, acoustic tension, ticking watch motifs, and layered orchestral crescendo. Edited to create palpable suspense across multiple temporal planes.',
    visualSummary: 'Non-linear tension & orchestral rhythm honoring Nolan cinematic scale.',
    thumbnail: '/work-covers/christopher-nolan-tribute.webp',
    mediaSource: '/videos/nolan-tribute.mp4',
    externalProjectLink: 'https://www.instagram.com/reel/Cr-BCvyoj8Q/',
    mediaType: 'video',
    accessibilityText: 'Preview poster for Christopher Nolan Tribute edit by Devadathan R',
    year: '2023',
    role: 'Editorial Director & Sound Arranger',
    tags: ['Nolan', 'Cinema', 'Non-linear', 'Orchestral', 'Sound Sync'],
    clientOrTheme: 'Director Tribute Series',
    duration: '0:43',
    aspectRatio: '16:9',
  },
  {
    id: 'concert-edit',
    number: '06',
    title: 'Concert Edit',
    category: 'video',
    categoryLabel: 'Video / Live Performance',
    description:
      'High-voltage live music performance edit capturing crowd adrenaline, reactive strobe illumination, visceral sub-bass hits, and rhythmic audio sync that puts the viewer in the front row.',
    visualSummary: 'Reactive lighting & rhythmic beat sync capturing live crowd energy.',
    thumbnail: '/work-covers/concert-edit.webp',
    mediaSource: '/videos/concert-edit.mp4',
    externalProjectLink: 'https://www.instagram.com/reel/DfSTY66vYt-/',
    mediaType: 'video',
    accessibilityText: 'Preview poster for Live Concert Edit by Devadathan R',
    year: '2024',
    role: 'Concert Editor & Audio Mixer',
    tags: ['Live Event', 'Concert', 'Rhythm', 'Strobe Sync', 'Music'],
    clientOrTheme: 'Live Music Performance',
    duration: '0:40',
    aspectRatio: '9:16',
  },
  {
    id: 'matchday-poster',
    number: '07',
    title: 'Matchday Poster',
    category: 'poster',
    categoryLabel: 'Poster / Sports Design',
    description:
      'Bold typographic sports matchday poster combining razor-sharp player isolation, dynamic perspective diagonals, high-contrast textures, and strict Swiss grid structure.',
    visualSummary: 'Bold typography & player isolation in a high-impact fixture layout.',
    thumbnail: '/work-covers/matchday-poster.webp',
    mediaSource: '',
    externalProjectLink: 'https://www.instagram.com/p/Da9-40fj1id/',
    mediaType: 'image',
    accessibilityText: 'High-contrast Matchday Poster artwork designed by Devadathan R',
    year: '2024',
    role: 'Graphic Designer & Typographer',
    tags: ['Poster Art', 'Sports Design', 'Typography', 'Swiss Grid', 'Layout'],
    clientOrTheme: 'Athletic Fixture Promotion',
    aspectRatio: '4:5',
  },
  {
    id: 'golden-turtle',
    number: '08',
    title: 'Golden Turtle',
    category: 'photography',
    categoryLabel: 'Photography / Visual Art',
    description:
      'Evocative visual art and minimalist composition exploring delicate golden-hour lighting, organic aquatic textures, and contemplative balance. Prepared for gallery and editorial display.',
    visualSummary: 'Lighting, organic texture & contemplative minimalist visual art.',
    thumbnail: '/work-covers/golden-turtle.webp',
    mediaSource: '',
    externalProjectLink: 'https://www.instagram.com/p/Da_fcXsEtEa/',
    mediaType: 'image',
    accessibilityText: 'Golden Turtle concept art and contemplative photography by Devadathan R',
    year: '2024',
    role: 'Visual Artist & Photographer',
    tags: ['Concept Design', 'Visual Art', 'Composition', 'Texture', 'Lighting'],
    clientOrTheme: 'Nature & Concept Series',
    aspectRatio: '4:5',
  },
]
