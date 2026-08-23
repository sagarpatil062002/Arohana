import {
  CaseStudyItem,
  WorkDirectoryItem,
  TourinPackageItem,
  ArmyProjectItem,
  ClientLogoItem,
  HomePageSingleton,
  AboutPageSingleton,
  ServicesPageSingleton,
  SeoMetadataCollection,
  CrmInquiry,
} from '@/types/cms';

export const SEED_CASE_STUDIES: CaseStudyItem[] = [
  {
    clientName: 'Raysons Group',
    slug: 'raysons-group',
    heroBusinessStatement: 'One group. Multiple businesses. Different communication needs.',
    heroMedia: '/images/case-studies/raysons-hero.jpg',
    heroMediaCaption: 'Raysons industrial manufacturing and development operations on-ground.',
    snapshot: {
      sector: 'Real Estate, Hospitality & Industrial Manufacturing',
      location: 'Kolhapur & Western Maharashtra',
      engagementType: 'Long-term Strategic & Production Partnership',
      duration: 'Multi-year engagement',
      coreCapabilities: [
        'Corporate Brand Architecture',
        'Industrial & Casting Film Production',
        'Hospitality Real Estate Marketing',
        'Digital Ecosystem Management',
      ],
    },
    theSituation: [
      'Raysons Group operates across very different business horizons — high-precision industrial engineering and casting, premium hospitality properties, and residential and commercial real estate.',
      'Historically, each entity communicated in silos. The industrial casting division needed international engineering credibility, while the hospitality and real estate projects required consumer trust, lifestyle aspiration, and local market authority.',
    ],
    theRealChallenge: [
      'How do you build a coherent group identity that commands respect from institutional partners and international buyers without creating a generic corporate shell that weakens the distinct positioning of individual businesses?',
      'The challenge was not to design a cosmetic logo overhaul, but to establish tailored communication languages for fundamentally different commercial audiences while anchoring them in common values of engineering precision and regional leadership.',
    ],
    theThinking: [
      'We separated the group narrative into two clear layers: the overarching institutional trust layer (precision, heritage, execution) and the vertical-specific commercial layers.',
      'For industrial casting, we eliminated generic corporate jargon and produced an authentic documentary-grade industrial film focused on foundry operations, metallurgical precision, and export-grade capabilities.',
      'For real estate and hospitality, we structured dedicated content calendars, on-site photography, and investor communication that reflected tangible ground reality.',
    ],
    theWork: [
      {
        workstreamTitle: 'Group Brand Architecture & Positioning',
        workstreamDetails:
          'Structured the clear distinction between group governance and independent operational verticals, establishing brand guidelines for industrial, real estate, and hospitality arms.',
        bullets: [
          'Unified group tone of voice',
          'Vertical-specific messaging hierarchy',
          'Editorial asset library',
        ],
      },
      {
        workstreamTitle: 'Industrial & Casting Film Production',
        workstreamDetails:
          'End-to-end production of an authentic, high-impact industrial film highlighting manufacturing capacity, furnace operations, and engineering compliance for global buyers.',
        bullets: [
          'Factory floor shoot direction',
          'Metallurgical narrative & technical scripting',
          'Cinematic sound design and color grading',
        ],
      },
      {
        workstreamTitle: 'Digital Ecosystem & Ongoing Execution',
        workstreamDetails:
          'Full digital management across social channels, web touchpoints, and investor presentations with continuous multi-vertical content creation.',
        bullets: [
          'Monthly production cycles in Kolhapur',
          'Recruitment and corporate employer branding',
          'Real-estate launch campaign assets',
        ],
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'Unified Corporate Identity',
        description: 'Successfully unified 3 major regional verticals under one clear institutional brand architecture.',
      },
      {
        metricOrChange: 'International Buyer Engagement',
        description: 'Industrial casting film deployed directly in global automotive and engineering supply chain pitch decks.',
      },
      {
        metricOrChange: 'Multi-Year Growth Partnership',
        description: 'Continuous retainer partnership covering end-to-end creative direction, site shoots, and digital campaigns.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/raysons-1.jpg',
        caption: 'Factory floor production: Capturing molten metal casting and high-precision furnace operations.',
        alt: 'Raysons foundry operations and casting process',
      },
      {
        src: '/images/case-studies/raysons-2.jpg',
        caption: 'Editorial brand guidelines and vertical-specific communication frameworks.',
        alt: 'Raysons brand guidelines and messaging system',
      },
      {
        src: '/images/case-studies/raysons-3.jpg',
        caption: 'On-site real estate development shoot documenting construction quality and lifestyle spaces.',
        alt: 'Raysons real estate development project on-site',
      },
    ],
    seo: {
      metaTitle: 'Raysons Group Case Study | Multi-Entity Brand Architecture & Industrial Film',
      metaDescription:
        'How Ārohana unified industrial casting, real estate, and hospitality under one coherent strategic identity for Raysons Group.',
      ogImage: '/images/case-studies/raysons-hero.jpg',
    },
    tags: ['Brand Strategy', 'Industrial Film', 'Multi-Entity Architecture', 'Digital Growth'],
  },
  {
    clientName: 'Loom Crafts',
    slug: 'loom-crafts',
    heroBusinessStatement: 'From outdoor luxury to high-altitude shelter innovation.',
    heroMedia: '/images/case-studies/loom-hero.jpg',
    heroMediaCaption: 'Loom Crafts high-performance outdoor and architectural shelter installations.',
    snapshot: {
      sector: 'Architectural Products, Luxury Outdoor & Defence Infrastructure',
      location: 'Delhi NCR, Ladakh & Pan-India',
      engagementType: 'Product Positioning & High-Altitude Content Production',
      duration: 'Ongoing Strategic Project Engagement',
      coreCapabilities: [
        'Product & Sector Positioning',
        'High-Altitude Shoot Direction',
        'B2B & Institutional Sales Enablement',
        'Catalogue & Architectural Documentation',
      ],
    },
    theSituation: [
      'Loom Crafts is India’s premier luxury outdoor furniture and architectural pod manufacturer. While their consumer and hospitality positioning was well established, their high-performance all-weather structures possessed unmatched structural durability.',
      'Their high-altitude insulated domes and pods were deployed in extreme sub-zero Himalayan locations including Ladakh and border bases.',
    ],
    theRealChallenge: [
      'Standard luxury furniture photography could not convey the engineering resilience of products enduring -30°C blizzard conditions.',
      'Loom Crafts needed authentic high-altitude visual proof and institutional communication to pitch to extreme-climate hospitality developers and institutional defense buyers.',
    ],
    theThinking: [
      'We took the production directly to Ladakh — documenting Loom Crafts installations under real Himalayan conditions, sub-zero snowfall, and raw mountain light.',
      'We positioned Loom Crafts not merely as a luxury brand, but as an advanced engineering manufacturer capable of delivering comfortable, architecturally stunning habitats in the world’s most hostile climates.',
    ],
    theWork: [
      {
        workstreamTitle: 'Ladakh High-Altitude Shoot Direction',
        workstreamDetails:
          'Comprehensive photographic and video production across remote Ladakh locations documenting installed geodesic domes and glamping units in situ.',
        bullets: ['Sub-zero filming logistics', 'Architectural lighting & drone cinematography', 'Guest experience narrative capture'],
      },
      {
        workstreamTitle: 'Institutional & Luxury B2B Enablement',
        workstreamDetails:
          'Created specialized sales literature, technical specification booklets, and digital showcase presentations for high-end resort owners and institutional buyers.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'High-Altitude Visual Proof',
        description: 'Captured definitive asset library of sub-zero installations deployed across national marketing.',
      },
      {
        metricOrChange: 'New Sector Penetration',
        description: 'Accelerated adoption across boutique high-altitude glamping resorts and remote hospitality ventures.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/loom-1.jpg',
        caption: 'High-altitude insulated geodesic dome installed in snowbound Ladakh landscape.',
        alt: 'Loom Crafts geodesic dome in Ladakh winter',
      },
      {
        src: '/images/case-studies/loom-2.jpg',
        caption: 'Luxury interior finishing and thermal comfort documented in sub-zero ambient temperatures.',
        alt: 'Loom Crafts dome interior in sub-zero conditions',
      },
    ],
    seo: {
      metaTitle: 'Loom Crafts Case Study | High-Altitude Shelter & Luxury Positioning',
      metaDescription: 'Documenting sub-zero architectural structures and extreme-climate hospitality in Ladakh for Loom Crafts.',
      ogImage: '/images/case-studies/loom-hero.jpg',
    },
    tags: ['High-Altitude Production', 'Architectural Products', 'Luxury B2B', 'Content Systems'],
  },
  {
    clientName: 'Picture Time',
    slug: 'picturetime',
    heroBusinessStatement: 'Bringing cinema to the world’s most remote and high-altitude locations.',
    heroMedia: '/images/case-studies/picturetime-hero.jpg',
    heroMediaCaption: 'Picture Time inflatable digital theatre deployed at 11,562 ft in Leh, Ladakh.',
    snapshot: {
      sector: 'Entertainment, Mobile Infrastructure & High-Altitude Media',
      location: 'Leh, Ladakh & Remote Indian Territorities',
      engagementType: 'Documentary Production & Strategic Storytelling',
      duration: 'Project-based Production & Launch Engagement',
      coreCapabilities: [
        'Documentary Film Production',
        'Remote Shoot Logistics',
        'National Media & PR Content Assets',
        'Cultural Impact Documentation',
      ],
    },
    theSituation: [
      'Picture Time pioneered mobile, inflatable, climate-controlled digital cinema theatres capable of bringing DCI-compliant first-day first-show releases to underserved and remote geographies.',
      'Their highest and most ambitious installation was in Leh, Ladakh — the highest-altitude cinema theatre in the world at 11,562 ft.',
    ],
    theRealChallenge: [
      'Capturing the emotional and cultural resonance of a mountain community experiencing theatre cinema for the first time required sensitive, authentic human storytelling rather than corporate tech marketing.',
    ],
    theThinking: [
      'We treated the story not as an equipment demonstration, but as a cultural event for the Ladakhi community — documenting the children, monks, local elders, and mountain landscapes.',
    ],
    theWork: [
      {
        workstreamTitle: 'World’s Highest Cinema Documentary Film',
        workstreamDetails:
          'Complete shoot direction, community interviews, cinematic drone sweeps, and emotional narrative editing capturing the historic Leh theatre launch.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'National Media Coverage',
        description: 'Films and photos featured widely across national print, digital news portals, and film festival showcases.',
      },
      {
        metricOrChange: 'Cultural Landmark Asset',
        description: 'Documentary serves as the definitive visual record of the highest inflatable cinema in the world.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/picturetime-1.jpg',
        caption: 'Inflatable cinema theatre illuminated under the starry Himalayan night sky in Leh.',
        alt: 'Picture Time theatre under night sky in Leh Ladakh',
      },
    ],
    seo: {
      metaTitle: 'Picture Time Case Study | World’s Highest Cinema in Ladakh',
      metaDescription: 'Documenting the highest inflatable digital cinema theatre in the world at 11,562 ft in Leh, Ladakh.',
      ogImage: '/images/case-studies/picturetime-hero.jpg',
    },
    tags: ['Documentary Production', 'High-Altitude Filming', 'Cultural Storytelling', 'Media Assets'],
  },
  {
    clientName: 'Misu Pan-Asian',
    slug: 'misu',
    heroBusinessStatement: 'Kitchen operations, margin engineering & contemporary restaurant branding.',
    heroMedia: '/images/case-studies/misu-hero.jpg',
    heroMediaCaption: 'Misu dining ambience, craft cocktail programme, and culinary service design.',
    snapshot: {
      sector: 'Hospitality, F&B Operations & Culinary Branding',
      location: 'Kolhapur & Goa',
      engagementType: 'Full-Scope Hospitality Consulting & Creative Direction',
      duration: 'Pre-opening through Ongoing Operations',
      coreCapabilities: [
        'F&B Concept Development',
        'Kitchen Workflow & Menu Margin Engineering',
        'Visual Identity & Interior Choreography',
        'Social & Digital Guest Acquisition',
      ],
    },
    theSituation: [
      'Launching a high-energy, premium Pan-Asian restaurant brand in a Tier-2 market requires balancing adventurous gourmet dining with regional ingredient availability, kitchen cost controls, and welcoming hospitality.',
    ],
    theRealChallenge: [
      'Many restaurant agencies only design menus and post food photos. When kitchen food costs spiral, dish preparation times stall, or service staff lack proper SOPs, branding cannot save the business.',
    ],
    theThinking: [
      'Ārohana stepped in directly on the operations side — optimizing recipe portioning, standardizing kitchen prep workflows, engineering high-margin cocktail and dim-sum offerings, and aligning social marketing with real seat-filling demand.',
    ],
    theWork: [
      {
        workstreamTitle: 'Operational SOPs & Menu Engineering',
        workstreamDetails:
          'Complete recipe costing, vendor supply-chain stabilization, and kitchen line choreography reducing ticket times and food wastage.',
      },
      {
        workstreamTitle: 'Visual Identity & Dynamic Content',
        workstreamDetails:
          'High-contrast food photography, neon-accented interior storytelling, and weekend buzz marketing.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'Sustained Full-House Weekends',
        description: 'Became the top-rated Pan-Asian dining destination in the region within 60 days of launch.',
      },
      {
        metricOrChange: 'Healthy Gross Margins',
        description: 'Menu re-engineering achieved an optimal 28% food cost baseline across core menu categories.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/misu-1.jpg',
        caption: 'Signature dim sum presentation and custom tableware curation.',
        alt: 'Misu Pan-Asian signature dim sum and dining setup',
      },
    ],
    seo: {
      metaTitle: 'Misu Case Study | Hospitality Consulting & Menu Margin Engineering',
      metaDescription: 'How Ārohana combined culinary operations, menu engineering, and brand direction for Misu Pan-Asian.',
      ogImage: '/images/case-studies/misu-hero.jpg',
    },
    tags: ['Hospitality Consulting', 'Menu Engineering', 'Kitchen Operations', 'Digital Growth'],
  },
  {
    clientName: 'Sorriso Gourmet',
    slug: 'sorriso',
    heroBusinessStatement: 'Authentic European dining & contemporary guest experience.',
    heroMedia: '/images/case-studies/sorriso-hero.jpg',
    heroMediaCaption: 'Sorriso artisan pizza, wood-fired kitchen, and dining atmosphere.',
    snapshot: {
      sector: 'Gourmet Dining & Lifestyle Hospitality',
      location: 'Kolhapur',
      engagementType: 'Brand Direction & Digital Content Production',
      duration: 'Ongoing Creative Retainer',
      coreCapabilities: [
        'Brand Narrative & Voice',
        'Food & Beverage Photography',
        'Seasonal Menu Launches',
        'Guest Relationship Management',
      ],
    },
    theSituation: [
      'Sorriso delivers authentic wood-fired Italian and European gourmet dining. The brand required sophisticated visual marketing that celebrated artisan cooking methods.',
    ],
    theRealChallenge: [
      'Translating the tactile beauty of handcrafted pasta, slow-fermented pizza dough, and bespoke dining into high-engagement digital media.',
    ],
    theThinking: [
      'We focused on cinematic kitchen close-ups, behind-the-scenes chef technique, and intimate dining mood captures.',
    ],
    theWork: [
      {
        workstreamTitle: 'Cinematic Culinary Production',
        workstreamDetails:
          'Regular high-production photography and short-form video capturing artisanal wood-fired baking and cocktail artistry.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'High Guest Recall',
        description: 'Established the venue as the definitive destination for celebratory dining and European cuisine.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/sorriso-1.jpg',
        caption: 'Artisan wood-fired sourdough pizza preparation.',
        alt: 'Sorriso wood-fired pizza and ingredients',
      },
    ],
    seo: {
      metaTitle: 'Sorriso Gourmet Case Study | Culinary Branding & Visual Storytelling',
      metaDescription: 'Visual storytelling, brand direction, and digital guest acquisition for Sorriso Gourmet.',
      ogImage: '/images/case-studies/sorriso-hero.jpg',
    },
    tags: ['Gourmet Dining', 'Content Systems', 'Creative Direction', 'Social Growth'],
  },
  {
    clientName: 'Western Command — Indian Army',
    slug: 'western-command',
    heroBusinessStatement: 'Ceremonial investiture documentation & institutional film production.',
    heroMedia: '/images/case-studies/western-command-hero.jpg',
    heroMediaCaption: 'Western Command Investiture Ceremony video direction and honors documentation.',
    snapshot: {
      sector: 'Defence, Institutional & Commemorative Media',
      location: 'Chandimandir & Northern Command',
      engagementType: 'High-Security Shoot Direction & Rapid Post-Production',
      duration: 'Specialized Production Commission',
      coreCapabilities: [
        'Multi-Camera Protocol Shoot Direction',
        'Rapid Turnaround Post-Production',
        'Ceremonial Sound Choreography',
        'Archival Master Delivery',
      ],
    },
    theSituation: [
      'The Western Command Investiture Ceremony in February 2026 honored gallantry awardees, distinguished service medal recipients, and unit citations. The event demanded flawless military decorum, precise camera choreography, and rapid film delivery.',
    ],
    theRealChallenge: [
      'In military investiture ceremonies, there are no retakes. Every salute, medal pinning, guard of honor, and ceremonial march happens once in real time under strict protocol constraints.',
    ],
    theThinking: [
      'Ārohana deployed an elite multi-camera production crew briefed on army protocol, capturing multi-angle coverage with disciplined silence, followed by expedited same-day broadcast-grade editing and master archival packaging.',
    ],
    theWork: [
      {
        workstreamTitle: 'Protocol Shoot Direction & Film Editing',
        workstreamDetails:
          'Flawless live multi-camera coverage of honors presentation followed by master color grading, ceremonial music synchronization, and archival package delivery.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'Zero-Error Protocol Execution',
        description: 'Delivered ceremonial highlight films and master archive approved by Western Command leadership.',
      },
    ],
    gallery: [
      {
        src: '/images/army/western-command-1.jpg',
        caption: 'Multi-camera protocol coverage of honors and awards presentation.',
        alt: 'Western Command Investiture ceremony honors presentation',
      },
      {
        src: '/images/army/western-command-2.jpg',
        caption: 'Master sound choreography and archival footage curation.',
        alt: 'Western Command ceremonial archive and editing',
      },
    ],
    seo: {
      metaTitle: 'Western Command Case Study | Indian Army Investiture Ceremony Production',
      metaDescription: 'Ceremonial documentation and institutional video production for Western Command Indian Army.',
      ogImage: '/images/case-studies/western-command-hero.jpg',
    },
    tags: ['Shoot Direction', 'Video Production', 'Post-Production', 'Ceremonial Film'],
  },
];

export const SEED_WORK_DIRECTORY: WorkDirectoryItem[] = [
  {
    id: 'misu',
    projectTitle: 'Misu Pan-Asian',
    client: 'Misu Hospitality Group',
    sector: 'Hospitality & F&B',
    shortDescription: 'Contemporary Pan-Asian dining brand. Kitchen operations, menu margin engineering, and integrated visual storytelling.',
    thumbnail: '/images/work/misu-thumb.jpg',
    tags: ['Hospitality Consulting', 'Menu Engineering', 'Digital Execution'],
    caseStudyLink: '/work/misu',
  },
  {
    id: 'neora-deck',
    projectTitle: 'Neora Deck',
    client: 'Neora Hospitality',
    sector: 'Hospitality & F&B',
    shortDescription: 'High-end experiential rooftop dining space. Concept positioning, menu communication, and luxury guest acquisition.',
    thumbnail: '/images/work/neora-thumb.jpg',
    tags: ['Brand Concept', 'Digital Marketing', 'Launch Strategy'],
  },
  {
    id: 'blu-resorts',
    projectTitle: 'Blu Resorts',
    client: 'Blu Leisure Group',
    sector: 'Hospitality & F&B',
    shortDescription: 'Destination leisure resort. F&B revenue optimization, guest stay communication, and multi-season brand campaigns.',
    thumbnail: '/images/work/blu-thumb.jpg',
    tags: ['Resort Hospitality', 'F&B Operations', 'Digital Strategy'],
  },
  {
    id: 'raysons-realty',
    projectTitle: 'Raysons Parkview & Commercial',
    client: 'Raysons Realty',
    sector: 'Real Estate & Built Environment',
    shortDescription: 'Premium residential towers and commercial spaces. Architectural shoot direction, brochure design, and investor pitch books.',
    thumbnail: '/images/work/raysons-realty-thumb.jpg',
    tags: ['Real Estate Marketing', 'Brochure Design', 'Investor Presentations'],
    caseStudyLink: '/work/raysons-group',
  },
  {
    id: 'loom-crafts-pods',
    projectTitle: 'Loom Crafts Extreme Habitats',
    client: 'Loom Crafts Luxury Outdoors',
    sector: 'Real Estate & Built Environment',
    shortDescription: 'High-altitude insulated geodesic domes and pods. Ladakh field shoot direction and institutional sales literature.',
    thumbnail: '/images/work/loom-thumb.jpg',
    tags: ['High-Altitude Shoot', 'Architectural Products', 'B2B Sales Enablement'],
    caseStudyLink: '/work/loom-crafts',
  },
  {
    id: 'tourin-ladakh',
    projectTitle: 'Tourin — Ladakh Journeys',
    client: 'Ārohana Owned Venture',
    sector: 'Travel & Tourism',
    shortDescription: 'Experiential Himalayan travel brand conceived, branded, and run by Ārohana. 15+ curated journeys conducted to date.',
    thumbnail: '/images/work/tourin-thumb.jpg',
    tags: ['Brand Conception', 'Experiential Travel', 'Content Production'],
    caseStudyLink: '/tourin',
  },
  {
    id: 'western-command-film',
    projectTitle: 'Western Command Investiture',
    client: 'Western Command Indian Army',
    sector: 'Institutional / Community',
    shortDescription: 'Protocol video shoot, ceremonial sound design, and master documentary edit for the 2026 Investiture Ceremony.',
    thumbnail: '/images/work/western-command-thumb.jpg',
    tags: ['Ceremonial Shoot', 'Documentary Film', 'Rapid Post-Production'],
    caseStudyLink: '/work/western-command',
  },
  {
    id: 'picturetime-leh',
    projectTitle: 'World’s Highest Cinema',
    client: 'Picture Time Digiplex',
    sector: 'Entertainment & Media',
    shortDescription: 'Documentary production documenting the highest inflatable digital cinema theatre in the world at 11,562 ft in Leh, Ladakh.',
    thumbnail: '/images/work/picturetime-thumb.jpg',
    tags: ['Documentary Production', 'High-Altitude Shoot', 'Cultural Storytelling'],
    caseStudyLink: '/work/picturetime',
  },
];

export const SEED_TOURIN_PACKAGES: TourinPackageItem[] = [
  {
    id: 'slower-nubra-sham',
    title: 'The Slower Valley: Sham & Nubra Beyond Dunes',
    subtitle: '7 Days · Cultural Immersion, Apricot Orchards & High Passes',
    region: 'Sham Valley & Nubra (Turtuk / Hunder)',
    pacingStyle: 'Unhurried · Gentle Acclimatisation',
    overview:
      'A journey designed around gentle acclimatisation in lower Ladakh, moving through centuries-old apricot villages, historic monasteries, and the remote Balti culture of Turtuk.',
    itinerary: [
      { dayOrPhase: 'Day 1–2', title: 'Arrival in Leh & Lower Indus Valley', description: 'Rest, gentle walks through old town, and slow acclimatisation.' },
      { dayOrPhase: 'Day 3–4', title: 'Sham Valley Apricot Orchards', description: 'Homestays in Alchi, village heritage trails, and monastery frescoes.' },
      { dayOrPhase: 'Day 5–7', title: 'Across Khardung La to Turtuk', description: 'Crossing to Nubra Valley, staying with Balti custodians in Turtuk.' },
    ],
    gallery: ['/images/tourin/tourin-1.jpg', '/images/tourin/tourin-2.jpg'],
    displayOrder: 1,
  },
  {
    id: 'changthang-nomads',
    title: 'High Plains & Silent Lakes: Changthang & Hanle',
    subtitle: '8 Days · High-Altitude Wilderness & Dark Sky Sanctuary',
    region: 'Changthang Plateau, Tso Moriri & Hanle',
    pacingStyle: 'Deep Wilderness · High Altitude',
    overview:
      'An expedition into the raw windswept plateau of eastern Ladakh — home to Changpa nomads, cashmere goats, and India’s first Dark Sky Reserve in Hanle.',
    itinerary: [
      { dayOrPhase: 'Day 1–3', title: 'Acclimatisation & Indus Canyon', description: 'Preparation in Leh and travel through scenic Indus river canyons.' },
      { dayOrPhase: 'Day 4–5', title: 'Hanle Dark Sky Sanctuary', description: 'Stargazing at the high-altitude astronomical observatory at 14,764 ft.' },
      { dayOrPhase: 'Day 6–8', title: 'Tso Moriri & Changpa Settlements', description: 'High-altitude turquoise lake and encounters with nomadic herders.' },
    ],
    gallery: ['/images/tourin/tourin-2.jpg', '/images/tourin/tourin-1.jpg'],
    displayOrder: 2,
  },
];

export const SEED_ARMY_PROJECTS: ArmyProjectItem[] = [
  {
    id: 'western-command',
    title: 'Western Command — Investiture Ceremony',
    unitOrContext: 'Ceremonial Documentation & Post-Production',
    tags: ['Shoot Direction', 'Video Production', 'Post-Production', 'Ceremonial Film'],
    narrative:
      'Ārohana handled the comprehensive video shoot and post-production for the prestigious Western Command Investiture Ceremony in February 2026. The engagement demanded military-precision camera choreography, multi-angle coverage of honors and awards presentation, and rapid turnaround of ceremonial highlight films.',
    gallery: [
      { image: '/images/army/western-command-1.jpg', caption: 'Ceremonial documentation: Multi-camera coverage of honors presentation at Western Command.', alt: 'Western Command Investiture honors' },
      { image: '/images/army/western-command-2.jpg', caption: 'Post-production: Master editing, ceremonial sound choreography, and archive curation.', alt: 'Western Command ceremonial film editing' },
    ],
    isTextOnly: false,
  },
  {
    id: '14-corps-hq',
    title: '14 Corps Headquarters — Communication & Production',
    unitOrContext: 'HQ 14 Corps, Ladakh',
    tags: ['Institutional Films', 'Scripting & Voice-over', 'Visual Design', 'Audio-Visual Production'],
    narrative:
      'High-level communication, graphic design, and video-production engagements for 14 Corps Headquarters. Projects included institutional visual communication, documentary films, and strategic briefing assets developed through meticulous scripting, professional voice-over direction, editing, and sound design.',
    gallery: [
      { image: '/images/army/14corps-1.jpg', caption: 'Institutional communication: Visual storytelling and video production for Corps Headquarters.', alt: '14 Corps headquarters communication' },
      { image: '/images/army/14corps-2.jpg', caption: 'Production execution: High-altitude filming, professional narration, and sound engineering.', alt: '14 Corps production in Ladakh' },
    ],
    isTextOnly: false,
  },
  {
    id: 'rezang-la',
    title: 'Rezang La War Memorial — Commemorative Book',
    unitOrContext: 'Historical Commemoration & Publication Design',
    tags: ['Publication Design', 'Coffee Table Book', 'Archival Research', 'Editorial Direction'],
    narrative:
      'A hardbound commemorative publication documenting the epic battle of Rezang La and the renovation of the War Memorial at 15,000 ft in Chushul, Ladakh. Ārohana directed the complete editorial layout, historical photograph curation, battle-map choreography, typography, and luxury print production.',
    gallery: [
      { image: '/images/army/rezang-la-1.jpg', caption: 'Editorial curation: Commemorative book design for the battle of Rezang La.', alt: 'Rezang La commemorative book' },
    ],
    isTextOnly: false,
  },
  {
    id: '12-rr-confidential',
    title: '12 Rashtriya Rifles — Operational Outreach & Welfare',
    unitOrContext: 'Confidential Operational Documentation',
    tags: ['Operational Welfare', 'Documentation', 'Community Relations'],
    narrative:
      'Internal documentation and welfare communication assets produced under strict confidentiality protocols. Imagery and operational parameters are protected under standard security classification.',
    gallery: [],
    isTextOnly: true,
  },
];

export const SEED_CLIENT_LOGOS: ClientLogoItem[] = [
  { id: '1', brandName: 'Western Command', logoFile: '/images/logos/western-command.svg', isPublicApproved: true, sector: 'Defence' },
  { id: '2', brandName: '14 Corps', logoFile: '/images/logos/14-corps.svg', isPublicApproved: true, sector: 'Defence' },
  { id: '3', brandName: 'Fire & Fury', logoFile: '/images/logos/fire-fury.svg', isPublicApproved: true, sector: 'Defence' },
  { id: '4', brandName: 'Raysons Group', logoFile: '/images/logos/raysons.svg', isPublicApproved: true, sector: 'Industry & Realty' },
  { id: '5', brandName: 'Loom Crafts', logoFile: '/images/logos/loom-crafts.svg', isPublicApproved: true, sector: 'Luxury & Architecture' },
  { id: '6', brandName: 'Picture Time', logoFile: '/images/logos/picturetime.svg', isPublicApproved: true, sector: 'Entertainment' },
  { id: '7', brandName: 'Misu Pan-Asian', logoFile: '/images/logos/misu.svg', isPublicApproved: true, sector: 'Hospitality' },
  { id: '8', brandName: 'Tourin Ladakh', logoFile: '/images/logos/tourin.svg', isPublicApproved: true, sector: 'Travel' },
];

export const SEED_HOME_PAGE: HomePageSingleton = {
  heroVideoUrl: '/videos/hero-montage.mp4',
  heroFallbackImage: '/images/home/hero-poster.jpg',
  heroTagline: 'Next-Gen Creative Consultancy',
  heroHeadline: 'We build brands, businesses & experiences.',
  heroDescription:
    'Ārohana brings together business thinking, creative communication, and disciplined execution — from digital brand growth and content systems to hospitality consulting and complex on-ground projects.',
  heroPrimaryCtaText: 'Start a Conversation',
  heroPrimaryCtaLink: '/contact',
  heroSecondaryCtaText: 'View Selected Work',
  heroSecondaryCtaLink: '/work',
  povSection: {
    tag: 'Our Point of View',
    headline: '“Some businesses need better marketing. Others need a better way of thinking about the business itself.”',
    bodyNarrative1:
      'Most creative agencies start and end with campaigns, posts, and aesthetic treatments. But when a restaurant is bleeding margins, an industrial group has confusing vertical messaging, or a high-altitude initiative requires sensitive local adoption, marketing templates fall apart.',
    bodyNarrative2:
      'Ārohana works at the intersection where commercial reality and creative execution meet. We combine business-side hospitality experience, sector-specific insight, and disciplined on-ground production to solve root challenges — making businesses clearer, more credible, and commercially resilient.',
    portraitImage: '/images/home/madhura-editorial.jpg',
    portraitAlt: 'Madhura Hawal directing on-ground in the field',
    portraitCaption: 'On-ground direction and operational execution across remote Himalayan and commercial environments.',
    founderBadge: 'Madhura Hawal · Founder',
  },
  featuredCaseStudySlugs: ['raysons-group', 'loom-crafts', 'picturetime', 'misu', 'sorriso', 'western-command'],
  armyTeaserImages: ['/images/army/western-command-1.jpg', '/images/army/rezang-la-1.jpg'],
  tourinTeaserImages: ['/images/tourin/tourin-1.jpg', '/images/tourin/tourin-2.jpg'],
  contactDetails: {
    email: 'founder@byarohana.com',
    phone: '+918380092241',
    displayPhone: '+91 83800 92241',
  },
};

export const SEED_ABOUT_PAGE: AboutPageSingleton = {
  heroQuote: '“I didn’t start Ārohana to build a traditional advertising agency. I started it because I saw businesses struggling with problems that marketing alone could never solve.”',
  heroSubheadline: 'Founder Story & Philosophy · Madhura Hawal',
  founderStory: [
    {
      title: 'It Started With Hospitality',
      content:
        'My background began deep in the operational trenches of hospitality and F&B. When you manage a kitchen, balance razor-thin food margins, choreograph service staff, and try to keep 100 tables happy every night, you quickly learn that superficial branding is useless if the core operation fails.',
    },
    {
      title: 'Unexpected Detours & High-Altitude Terrains',
      content:
        'Our journey took an unexpected and defining turn when we began working on complex communication and film projects in Ladakh and remote border sectors with the Indian Army. Working at 14,000 ft in sub-zero temperatures strips away agency fluff — you learn extreme discipline, resilience, and logistical precision.',
    },
    {
      title: 'The Work Got Interesting',
      content:
        'We realized our greatest strength is operating where creative storytelling, rigorous operational understanding, and boots-on-the-ground execution intersect. Whether launching a boutique resort, producing an industrial documentary for global manufacturing buyers, or authoring a historical military book — we dive directly into the reality of the business.',
    },
    {
      title: 'Where Ārohana Stands Today',
      content:
        'Today, Ārohana operates across Kolhapur, Goa, Delhi, and Ladakh. We work with a select portfolio of clients who value direct founder access, uncompromised craft, and commercial clarity over cookie-cutter retainers.',
    },
  ],
  founderPortraits: [
    {
      src: '/images/home/madhura-editorial.jpg',
      alt: 'Madhura Hawal directing on-ground in Ladakh',
      caption: 'Directing documentary production in remote Himalayan locations.',
    },
    {
      src: '/images/about/madhura-field.jpg',
      alt: 'Madhura Hawal on location shoot',
      caption: 'Boots-on-the-ground operational review with client leadership.',
    },
  ],
  pullQuotes: [
    '“Proof over claims. Discipline over hype. Commercial reality over vanity metrics.”',
    '“When you understand the root business challenge, the creative solution becomes obvious and powerful.”',
  ],
};

export const SEED_SERVICES_PAGE: ServicesPageSingleton = {
  digitalBrandGrowthItems: [
    'Brand Architecture & Identity Systems',
    'High-Velocity Digital Growth & Content Systems',
    'Go-To-Market & Commercial Launch Strategy',
    'Multi-Entity Corporate Communication Hierarchies',
    'Website & Digital Experience Direction',
  ],
  hospitalityConsultingItems: [
    'Pre-Opening F&B Concept & Space Positioning',
    'Menu Margin Engineering & Kitchen Recipe Costing',
    'Service SOPs & Operational Workflow Audits',
    'Guest Acquisition & Event Programming',
    'Staff Protocol & Service Choreography Training',
  ],
  contentProductionItems: [
    'Documentary & High-Altitude Film Production',
    'Industrial & Foundry Process Cinematography',
    'Protocol & Ceremonial Live Shoot Direction',
    'Coffee Table Books & Hardbound Publication Design',
    'Architectural, Drone & Interior Photography',
  ],
  engagementModels: [
    {
      modelName: 'Strategic Retainer Partnership',
      bestForDescription:
        'Ongoing end-to-end creative direction, monthly production shoots, digital growth management, and senior leadership advisory.',
      scopeSummary: 'Monthly Retainer · 6 or 12-Month Engagements',
    },
    {
      modelName: 'Standalone Project & Production Sprint',
      bestForDescription:
        'Fixed-scope deliverables such as documentary films, brand launches, commemorative publications, or operational F&B audits.',
      scopeSummary: 'Fixed-Scope Milestone Deliveries',
    },
    {
      modelName: 'Embedded Operational Consulting',
      bestForDescription:
        'Deep-dive on-ground hospitality consulting, menu engineering, and operational restructuring for resorts and dining brands.',
      scopeSummary: 'On-Site Diagnostic & Execution Phase',
    },
  ],
};

export const SEED_SEO_METADATA: SeoMetadataCollection = {
  home: {
    metaTitle: 'Ārohana Consultancy | Brand Strategy, Hospitality & Experience Design',
    metaDescription: 'Ārohana builds brands, businesses & experiences combining commercial strategy, culinary consulting, and disciplined production.',
    canonicalUrl: 'https://byarohana.com',
    ogImage: '/images/home/hero-poster.jpg',
  },
  about: {
    metaTitle: 'About Ārohana | Founder Story & Philosophy — Madhura Hawal',
    metaDescription: 'Discover the founder story, philosophy, and cross-sector capability behind Ārohana Consultancy.',
    canonicalUrl: 'https://byarohana.com/about',
    ogImage: '/images/home/madhura-editorial.jpg',
  },
  services: {
    metaTitle: 'Services & Capabilities | Ārohana Consultancy',
    metaDescription: 'Explore our core capability pillars: Brand Growth, Hospitality Consulting, and Film & Content Production.',
    canonicalUrl: 'https://byarohana.com/services',
    ogImage: '/images/case-studies/raysons-hero.jpg',
  },
  work: {
    metaTitle: 'Selected Work & Case Studies | Ārohana Consultancy',
    metaDescription: 'Explore six primary case studies and our project directory across hospitality, industry, defence, and travel.',
    canonicalUrl: 'https://byarohana.com/work',
    ogImage: '/images/case-studies/loom-hero.jpg',
  },
  tourin: {
    metaTitle: 'Tourin | Experiential Ladakh Journeys by Ārohana',
    metaDescription: 'Thoughtful, experiential journeys into the high-altitude landscape of Ladakh conceived and run by Ārohana.',
    canonicalUrl: 'https://byarohana.com/tourin',
    ogImage: '/images/tourin/tourin-1.jpg',
  },
  armyProjects: {
    metaTitle: 'Indian Army Projects | Ārohana Consultancy',
    metaDescription: 'Specialised communication, publication design, and documentary production for Western Command, 14 Corps, and Fire & Fury.',
    canonicalUrl: 'https://byarohana.com/army-projects',
    ogImage: '/images/army/western-command-1.jpg',
  },
  contact: {
    metaTitle: 'Contact Ārohana | Start a Conversation',
    metaDescription: 'Have a brand, hospitality, or production challenge? Connect directly with the founder.',
    canonicalUrl: 'https://byarohana.com/contact',
    ogImage: '/images/home/hero-poster.jpg',
  },
};

export const SEED_INQUIRIES: CrmInquiry[] = [
  {
    id: 'inq-1001',
    name: 'Vikramaditya Shinde',
    email: 'vikram@shindegroup.in',
    phone: '+91 98220 11445',
    company: 'Shinde Hospitality & Estates',
    service: 'Hospitality Operations & Consulting',
    message: 'Opening a 45-key boutique resort in Assagao, Goa. Require full pre-opening F&B concept design and operational SOPs.',
    status: 'new',
    createdAt: '2026-08-22T14:32:00.000Z',
    notes: 'Urgent inquiry. Target opening Q4 2026. Preliminary discovery call scheduled.',
  },
  {
    id: 'inq-1002',
    name: 'Col. Ranjit Verma (Retd.)',
    email: 'ranjit.verma@westerncommand-trust.org',
    phone: '+91 94191 88231',
    company: 'Western Command Heritage Cell',
    service: 'Content, Documentary & Film Production',
    message: 'Looking for documentary production and hardbound commemorative book for Corps Raising Day.',
    status: 'proposal_sent',
    createdAt: '2026-08-20T09:15:00.000Z',
    notes: 'Draft proposal and sample spreads submitted.',
  },
];
