export const BLOG_CATEGORIES = [
  'All',
  'Cleaning Tips',
  'Before and After',
  'Residential',
  'Commercial',
  'Healthcare',
  'Videos',
];

export const BLOG_PHOTO_GALLERY = [
  {
    id: 'gal-1',
    src: '/images/services/res-villa.jpg',
    title: 'Villa Living Room Deep Clean',
    category: 'Residential',
  },
  {
    id: 'gal-2',
    src: '/images/ba/kitchen-after.jpg',
    title: 'Kitchen Hood & Backsplash Finish',
    category: 'Kitchen Care',
  },
  {
    id: 'gal-3',
    src: '/images/ba/bathroom-after.jpg',
    title: 'Glass Shower & Chrome Descaling',
    category: 'Bathroom Care',
  },
  {
    id: 'gal-4',
    src: '/images/services/com-office.jpg',
    title: 'IT Park Lobby & Glass Partitions',
    category: 'Commercial',
  },
  {
    id: 'gal-5',
    src: '/images/services/ind-warehouse.jpg',
    title: 'Warehouse Floor Scrubber Care',
    category: 'Industrial',
  },
  {
    id: 'gal-6',
    src: '/images/services/hlt-hospital.jpg',
    title: 'Clinic & Hospital Corridor Hygiene',
    category: 'Healthcare',
  },
];

export const BLOG_POSTS = [
  {
    id: 'blog-1',
    slug: 'top-10-deep-cleaning-tips-for-a-healthier-home',
    title: 'Top 10 Deep Cleaning Tips for a Healthier Home',
    category: 'Cleaning Tips',
    date: '2026-11-12',
    dateFormatted: 'Nov 12, 2026',
    readingTime: '6 min read',
    featured: true,
    isVideo: false,
    videoDuration: null,
    image: '/images/service-residential.jpg',
    gallery: [
      {
        src: '/images/services/res-2bhk.jpg',
        alt: 'Bright deep-cleaned living and dining apartment',
        caption: 'Top-to-bottom dusting keeps open living and dining spaces crisp longer.',
      },
      {
        src: '/images/about-equipment.jpg',
        alt: 'HEPA vacuum and color-coded microfiber cloths',
        caption: 'Segregated microfiber cloths prevent cross-room residue transfer.',
      },
      {
        src: '/images/ba/bathroom-after.jpg',
        alt: 'Spotless glass shower enclosure after descaling',
        caption: 'Mild neutral-pH descaling preserves chrome and tempered glass.',
      },
    ],
    author: {
      name: 'Vijay Laxmi Deep Cleaning Editorial Team',
      role: 'Residential Hygiene Specialists',
    },
    excerpt:
      'Practical, systematic techniques to tackle hidden dust traps, kitchen grease films, and bathroom limescale without damaging delicate home finishes.',
    introduction:
      'Routine sweeping keeps floors tidy day to day, but dust inside window channels, airborne grease on kitchen cabinets, and mineral scale on bathroom fittings quietly build up over months. Following a top-to-bottom sequence makes deep cleaning faster, safer for surfaces, and noticeably longer-lasting.',
    sections: [
      {
        id: 'work-top-to-bottom',
        heading: '1. Always Clean From Top to Bottom',
        paragraphs: [
          'Start with ceiling corners, fan blades, curtain pelmets, and upper AC vents before touching tables or floors. Gravity pulls dislodged dust downward, so dusting high zones first prevents re-soiling freshly mopped floors.',
        ],
      },
      {
        id: 'dry-before-wet',
        heading: '2. Vacuum Dry Dust Before Using Wet Cloths',
        paragraphs: [
          'Wiping thick dust directly with a wet rag creates grey streaks—especially on sliding window tracks and textured tiles. Always run a dry brush attachment on your vacuum first, then follow with a lightly dampened microfiber cloth.',
        ],
      },
      {
        id: 'color-coded-microfiber',
        heading: '3. Separate Cloths by Zone',
        paragraphs: [
          'Use distinct colors for kitchen counters, bathroom fixtures, and bedroom glass. Keeping microfiber cloths segregated prevents kitchen grease or bathroom residue from spreading onto living area surfaces.',
        ],
        bullets: [
          'Blue or green microfiber for glass and living room surfaces',
          'Yellow microfiber dedicated to kitchen countertops and appliances',
          'Red microfiber reserved strictly for washroom tiles and fittings',
        ],
      },
      {
        id: 'neutral-ph-surfaces',
        heading: '4. Respect Stone and Wood Finishes',
        paragraphs: [
          'Acidic descalers can etch natural marble, granite, and brass fixtures within seconds. Check surface compatibility first and reserve mild neutral-pH cleaners for sealed stone and engineered wood.',
        ],
      },
      {
        id: 'schedule-periodic-resets',
        heading: '5. Plan Seasonal Deep Cleaning Resets',
        paragraphs: [
          'Most households benefit from a comprehensive deep clean every 3 to 6 months, or ahead of festive gatherings and monsoon transitions, keeping daily upkeep effortless.',
        ],
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'sofa-deep-cleaning-before-and-after-results',
    title: 'Sofa Deep Cleaning: Before and After Results',
    category: 'Before and After',
    date: '2026-10-28',
    dateFormatted: 'Oct 28, 2026',
    readingTime: '5 min read',
    featured: true,
    isVideo: true,
    videoDuration: '0:10',
    video: {
      src: '/videos/sofa-deep-cleaning-results.mp4',
      poster: '/images/ba/sofa-after.jpg',
      duration: '0:10',
      caption: 'Illustrative process reel: dry HEPA extraction and low-moisture upholstery care.',
    },
    image: '/images/ba/sofa-after.jpg',
    gallery: [
      {
        src: '/images/ba/sofa-before.jpg',
        alt: 'Beige sofa upholstery showing dust and dullness before deep clean',
        caption: 'Before: embedded dust and surface spots on living room fabric cushions.',
      },
      {
        src: '/images/ba/sofa-after.jpg',
        alt: 'Clean bright beige sofa after deep cleaning',
        caption: 'After: brightened weave and refreshed upholstery texture.',
      },
      {
        src: '/images/services/res-1bhk.jpg',
        alt: 'Refreshed modern apartment living area sofa',
        caption: 'Completed living room upholstery care ready for use.',
      },
    ],
    author: {
      name: 'Vijay Laxmi Deep Cleaning Editorial Team',
      role: 'Upholstery Care Desk',
    },
    excerpt:
      'See how multi-stage HEPA extraction and fabric-safe spotting restore dull living room upholstery without overwetting foam cushions.',
    introduction:
      'Living room sofas absorb daily dust, skin oils, snack crumbs, and pet dander deep within their weave. Surface brushing rarely lifts embedded particles—and overwetting fabric DIY-style often leaves water rings or musty dampness.',
    sections: [
      {
        id: 'dry-hepa-extraction',
        heading: 'Stage 1: Deep Dry HEPA Extraction',
        paragraphs: [
          'Every sofa service begins with thorough dry vacuuming across backrest seams, piping, armrests, and under-cushion crevices. Removing dry grit before moisture is introduced prevents muddying the fabric weave.',
        ],
      },
      {
        id: 'fabric-testing-spotting',
        heading: 'Stage 2: Fabric Check & Targeted Spotting',
        paragraphs: [
          'Cotton-linen blends, chenille, velvet, and microsuede each react differently to moisture. Our team tests a hidden seam first, then treats high-contact areas like armrests and headrests gently.',
        ],
      },
      {
        id: 'controlled-moisture-lift',
        heading: 'Stage 3: Low-Moisture Lifting & Drying Time',
        paragraphs: [
          'Using controlled extraction keeps inner cushion foam from soaking. With normal indoor ventilation or a ceiling fan running, most fabric sofas feel crisp and dry within a few hours.',
        ],
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'how-we-deep-clean-a-home-complete-process',
    title: 'How We Deep Clean a Home – Complete Process',
    category: 'Residential',
    date: '2026-10-14',
    dateFormatted: 'Oct 14, 2026',
    readingTime: '7 min read',
    featured: true,
    isVideo: false,
    videoDuration: null,
    image: '/images/about-team.jpg',
    gallery: [
      {
        src: '/images/hero-specialist.jpg',
        alt: 'Uniformed specialist with steam wand',
        caption: 'Trained specialists arrive equipped for room-by-room detailing.',
      },
      {
        src: '/images/services/res-3bhk.jpg',
        alt: 'Clean spacious 3 BHK living room',
        caption: 'Floor care and window-track vacuuming across spacious living zones.',
      },
      {
        src: '/images/ba/floor-after.jpg',
        alt: 'Gleaming hardwood residential floor after deep clean',
        caption: 'Streak-free microfiber finishing across wood, marble, and vitrified tiles.',
      },
    ],
    author: {
      name: 'Vijay Laxmi Deep Cleaning Operations',
      role: 'Field Supervision Team',
    },
    excerpt:
      'An inside look at our 4-step area-wise deep cleaning workflow—from initial walkthrough and equipment prep to final quality sign-off.',
    introduction:
      'Consistent deep cleaning results come from process discipline, not guesswork. Whether our crew enters a compact 1 BHK apartment or a multi-floor villa, every assignment follows four structured stages.',
    sections: [
      {
        id: 'step-1-assessment',
        heading: 'Step 01: Understand Your Space & Protect Delicate Items',
        paragraphs: [
          'Upon arrival, the team lead walks through each room with you to note special finishes—such as unsealed marble, solid teak, or delicate upholstery—and confirms priorities.',
        ],
      },
      {
        id: 'step-2-plan-prep',
        heading: 'Step 02: Zone Assignment & Equipment Setup',
        paragraphs: [
          'Specialists divide tasks across dry dusting, kitchen degreasing, washroom descaling, and upholstery care, laying down protective cloths before bringing machines inside.',
        ],
      },
      {
        id: 'step-3-deep-execution',
        heading: 'Step 03: Systematic Room-by-Room Deep Cleaning',
        paragraphs: [
          'Working from high fixtures down to window tracks and floors ensures dust never settles onto cleaned zones. Kitchens and washrooms receive dedicated color-coded tools.',
        ],
      },
      {
        id: 'step-4-inspection',
        heading: 'Step 04: Final Walkthrough & Feedback',
        paragraphs: [
          'Before packing up, the supervisor checks every point on the scope checklist with you—confirming switches, glass clarity, corners, and dry floors meet expectations.',
        ],
      },
    ],
  },
  {
    id: 'blog-4',
    slug: 'after-hours-office-deep-cleaning-checklist',
    title: 'After-Hours Office & IT Park Deep Cleaning Checklist',
    category: 'Commercial',
    date: '2026-09-26',
    dateFormatted: 'Sep 26, 2026',
    readingTime: '5 min read',
    featured: false,
    isVideo: true,
    videoDuration: '0:10',
    video: {
      src: '/videos/commercial-office-refresh.mp4',
      poster: '/images/services/com-office.jpg',
      duration: '0:10',
      caption: 'Commercial workstation, acoustic glass, and lobby deep cleaning walkthrough.',
    },
    image: '/images/service-commercial.jpg',
    gallery: [
      {
        src: '/images/services/com-office.jpg',
        alt: 'Gleaming corporate IT park lobby',
        caption: 'Polished stone reception floors and glass facades.',
      },
      {
        src: '/images/services/com-coworking.jpg',
        alt: 'Clean modern co-working desks and seating',
        caption: 'Workstations and task chairs refreshed outside office hours.',
      },
    ],
    author: {
      name: 'Vijay Laxmi Deep Cleaning Commercial Desk',
      role: 'Facility Services',
    },
    excerpt:
      'How facility managers plan quarterly workstation, glass partition, pantry, and lobby deep cleans without interrupting weekday teams.',
    introduction:
      'Daily office housekeeping empties bins and mops main aisles, yet workstation undersides, fabric task chairs, glass partition edges, and pantry corners gradually lose their polish.',
    sections: [
      {
        id: 'workstation-zones',
        heading: 'Workstations, Chairs & Cable Trays',
        paragraphs: [
          'Dust builds up rapidly around monitor stands, keyboard trays, and chair bases. Periodic HEPA vacuuming of fabric seating and dry wiping of desk frames keeps workbays crisp.',
        ],
      },
      {
        id: 'lobbies-and-glass',
        heading: 'Reception Lobbies & Acoustic Glass',
        paragraphs: [
          'Smudge-free conference glass and machine-scrubbed lobby floors create an immediate impression of care for visiting clients and leadership.',
        ],
      },
    ],
  },
  {
    id: 'blog-5',
    slug: 'color-coded-cleaning-for-clinics-and-healthcare-waiting-zones',
    title: 'Why Color-Coded Tools Matter in Clinics & Healthcare Spaces',
    category: 'Healthcare',
    date: '2026-09-10',
    dateFormatted: 'Sep 10, 2026',
    readingTime: '4 min read',
    featured: false,
    isVideo: false,
    videoDuration: null,
    image: '/images/service-healthcare.jpg',
    gallery: [
      {
        src: '/images/services/hlt-hospital.jpg',
        alt: 'Clean modern hospital corridor and reception glass',
        caption: 'Strict zone separation across waiting rooms and consultation corridors.',
      },
      {
        src: '/images/services/hlt-clinic.jpg',
        alt: 'Spotless outpatient clinic suite',
        caption: 'After-OPD deep cleaning tailored to outpatient clinic schedules.',
      },
    ],
    author: {
      name: 'Vijay Laxmi Deep Cleaning Operations',
      role: 'Facility Hygiene Standards',
    },
    excerpt:
      'How strict zone separation using color-coded mops and microfiber cloths maintains clean boundaries across clinics and diagnostic waiting areas.',
    introduction:
      'In outpatient clinics, nursing homes, and diagnostic lobbies, visual discipline and tool separation are fundamental. Color-coding ensures a cloth used in a washroom never touches a reception counter or waiting-room chair.',
    sections: [
      {
        id: 'zone-segregation',
        heading: 'Clear Visual Accountability Across Every Shift',
        paragraphs: [
          'Assigning dedicated colors to washrooms, corridors, waiting seating, and pantry surfaces eliminates guesswork and aligns smoothly with clinic coordinator protocols.',
        ],
      },
      {
        id: 'low-noise-approach',
        heading: 'Quiet, Patient-Considerate Scheduling',
        paragraphs: [
          'Using low-noise HEPA vacuums and scheduling deep floor work after OPD hours keeps patient comfort front and centre.',
        ],
      },
    ],
  },
  {
    id: 'blog-6',
    slug: 'walkthrough-kitchen-grease-and-bathroom-descaling-process',
    title: 'Inside Our Kitchen Degreasing & Bathroom Descaling Walkthrough',
    category: 'Videos',
    date: '2026-08-29',
    dateFormatted: 'Aug 29, 2026',
    readingTime: '4 min read',
    featured: false,
    isVideo: true,
    videoDuration: '0:10',
    video: {
      src: '/videos/kitchen-degreasing-walkthrough.mp4',
      poster: '/images/ba/kitchen-after.jpg',
      duration: '0:10',
      caption: 'Illustrative process video: steam degreasing on kitchen tiles, hood, and sink fixtures.',
    },
    image: '/images/ba/kitchen-after.jpg',
    gallery: [
      {
        src: '/images/ba/kitchen-before.jpg',
        alt: 'Kitchen backsplash with grease residue before cleaning',
        caption: 'Before: cooking oil mist and residue along subway tile backsplash.',
      },
      {
        src: '/images/ba/kitchen-after.jpg',
        alt: 'Spotless modern kitchen backsplash and hood after cleaning',
        caption: 'After: restored stainless hood and grout-clean backsplash.',
      },
      {
        src: '/images/ba/bathroom-after.jpg',
        alt: 'Clean bathroom shower glass and vanity',
        caption: 'Mineral scale lifted cleanly from glass enclosures and chrome taps.',
      },
    ],
    author: {
      name: 'Vijay Laxmi Deep Cleaning Training Team',
      role: 'Process Demonstration',
    },
    excerpt:
      'Watch how steam detailing, non-scratch pads, and surface-safe descalers restore kitchen backsplashes and shower glass.',
    introduction:
      'Grease vapour in Indian kitchens and hard-water mineral rings in bathrooms are two of the toughest household cleaning challenges. Watch the walkthrough video and step-by-step guide below.',
    sections: [
      {
        id: 'steam-and-degrease',
        heading: 'Softening Stubborn Oil Films Without Harsh Abrasion',
        paragraphs: [
          'Controlled steam loosens sticky residue along tile grout and chimney hoods so non-scratch microfiber pads lift grime cleanly without dulling stainless steel.',
        ],
      },
      {
        id: 'chrome-and-glass-care',
        heading: 'Safe Descaling for Shower Glass & Chrome Taps',
        paragraphs: [
          'Targeted dwell times loosen white mineral deposits on taps and glass enclosures before rinsing and buffing completely dry.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}

export function getRelatedBlogs(currentPost, limit = 3) {
  return BLOG_POSTS.filter((p) => p.id !== currentPost.id).slice(0, limit);
}
