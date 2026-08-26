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
    clientName: 'SHE',
    slug: 'she',
    heroBusinessStatement: 'A community initiative built around health, dignity and sustainability.',
    heroMedia: '/images/case-studies/she-hero.jpg',
    heroMediaCaption: 'SHE community outreach and sustainable hygiene workshops in high-altitude Ladakh.',
    snapshot: {
      sector: 'Healthcare & Community Outreach',
      location: '8 Remote Border Villages, Ladakh',
      engagementType: 'Identity, Communication & Documentary Production',
      duration: 'Field-based initiative under Operation Sadbhavana',
      coreCapabilities: [
        'Naming & Visual Identity',
        'Bilingual Educational Design',
        'Field-Level Sensitivity & Workshops',
        'Documentary Film Production',
      ],
    },
    theSituation: [
      'In remote high-altitude villages across Ladakh, women faced severe challenges regarding menstrual hygiene, access to sustainable sanitation products, and basic health awareness.',
      'Aligned with the Indian Army’s Operation Sadbhavana, a comprehensive health empowerment program was initiated across eight remote villages.',
    ],
    theRealChallenge: [
      'Menstrual hygiene in traditional Himalayan communities is culturally sensitive and rarely discussed openly.',
      'Generic corporate health campaigns, patronising language, or complex medical terminology would trigger resistance.',
    ],
    theThinking: [
      'We created the brand identity "SHE — Sustainable Health Empowerment", designing warm, dignified visual emblems that avoided clinical coldness.',
      'We produced intuitive, illustrated educational guides translated into local context, focusing on hygiene, comfort, and sustainable reuse.',
    ],
    theWork: [
      {
        workstreamTitle: 'Identity & Dignified Visual System',
        workstreamDetails:
          'Created the name SHE and developed an empathetic visual language that celebrated local Ladakhi culture, mountain resilience, and personal wellbeing.',
      },
      {
        workstreamTitle: 'Bilingual Educational Collateral & Film',
        workstreamDetails:
          'Designed simplified, illustrated health education materials and directed an on-ground documentary film chronicling the journey across eight high-altitude villages.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: '8 High-Altitude Villages Reached',
        description: 'Initiative implemented across 8 remote villages in Ladakh under Operation Sadbhavana.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/she-hero.jpg',
        caption: 'On-ground engagement: Conducting health and hygiene sessions with village elders and young women.',
        alt: 'SHE community session in Ladakh',
      },
    ],
    seo: {
      metaTitle: 'SHE Case Study | Community Health Empowerment in Ladakh',
      metaDescription: 'Empathetic healthcare communication and documentary storytelling in remote Himalayan settlements.',
      ogImage: '/images/case-studies/she-hero.jpg',
    },
    tags: ['Naming & Identity', 'Community Communication', 'Documentary Film', 'Field Execution'],
  },
  {
    clientName: 'RR Skins',
    slug: 'rr-skins',
    heroBusinessStatement: 'Making a specialised healthcare offering easier to understand and trust.',
    heroMedia: '/images/case-studies/rrskins-hero.jpg',
    heroMediaCaption: 'RR Skins clinical dermatology consultation: patient-first medical communication.',
    snapshot: {
      sector: 'Healthcare & Clinical Dermatology',
      location: 'Kolhapur & Regional Healthcare Hub',
      engagementType: 'Strategic Brand & Patient Education Partnership',
      duration: 'Ongoing Digital & Communication Retainer',
      coreCapabilities: [
        'Healthcare Communication Strategy',
        'Doctor-Led Video Education',
        'Patient Journey Demystification',
        'Ethical Clinical Positioning',
      ],
    },
    theSituation: [
      'RR Skins is a specialised clinical dermatology and advanced aesthetic healthcare practice providing treatments ranging from chronic conditions to cutting-edge laser aesthetics.',
    ],
    theRealChallenge: [
      'How do you build a healthcare brand that stands apart from aggressive commercial cosmetic noise without sounding intimidatingly technical or clinical?',
    ],
    theThinking: [
      'We completely rejected discount-driven cosmetic marketing in favor of doctor-led medical education and patient clarity.',
      'We positioned the chief dermatologists as trusted educators, creating video explainers addressing common myths.',
    ],
    theWork: [
      {
        workstreamTitle: 'Doctor-Led Educational Content System',
        workstreamDetails:
          'Produced bite-sized, accessible video explainers where dermatologists address patient questions regarding acne, pigmentation, lasers, and hair loss.',
      },
    ],
    proofOutcomes: [
      {
        metricOrChange: 'High Patient Trust & High-Intent Bookings',
        description: 'Shifted patient acquisition to informed, high-intent consultation bookings.',
      },
    ],
    gallery: [
      {
        src: '/images/case-studies/rrskins-hero.jpg',
        caption: 'Clinical consultation: Fostering doctor-patient trust through empathetic, evidence-based dialogue.',
        alt: 'RR Skins clinical consultation',
      },
    ],
    seo: {
      metaTitle: 'RR Skins Case Study | Clinical Healthcare & Patient Education',
      metaDescription: 'Building medical trust and demystifying specialized dermatology through doctor-led education.',
      ogImage: '/images/case-studies/rrskins-hero.jpg',
    },
    tags: ['Medical Trust', 'Patient Education', 'Doctor Positioning', 'Digital Strategy'],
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
      'The Western Command Investiture Ceremony in February 2026 honored gallantry awardees, distinguished service medal recipients, and unit citations.',
    ],
    theRealChallenge: [
      'In military investiture ceremonies, there are no retakes. Every salute, medal pinning, and ceremonial march happens once in real time under strict protocol constraints.',
    ],
    theThinking: [
      'Ārohana deployed an elite multi-camera production crew briefed on army protocol, capturing multi-angle coverage followed by expedited broadcast-grade editing.',
    ],
    theWork: [
      {
        workstreamTitle: 'Protocol Shoot Direction & Film Editing',
        workstreamDetails:
          'Flawless live multi-camera coverage followed by master color grading and archival package delivery.',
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
  // Hospitality & F&B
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
    id: 'qubice',
    projectTitle: 'Qubice Lounge & Dine',
    client: 'Qubice Hospitality',
    sector: 'Hospitality & F&B',
    shortDescription: 'Modern lounge and urban dining format. Bar concepting, menu engineering, and local customer acquisition.',
    thumbnail: '/images/work/misu-thumb.jpg',
    tags: ['Lounge Concept', 'Menu Engineering', 'Digital Marketing'],
  },
  {
    id: 'kanopy',
    projectTitle: 'Kanopy Cafe & Bistro',
    client: 'Kanopy Dining',
    sector: 'Hospitality & F&B',
    shortDescription: 'Boutique garden café. Menu development, kitchen pass systems, and visual identity rollout.',
    thumbnail: '/images/about/mother-india-cafe.jpg',
    tags: ['Café Consulting', 'Kitchen Systems', 'Brand Direction'],
  },
  {
    id: 'sorriso',
    projectTitle: 'Sorriso Gourmet',
    client: 'Sorriso Hospitality',
    sector: 'Hospitality & F&B',
    shortDescription: 'Artisanal Italian dining. Food cost controls, recipe standardization, and digital storytelling.',
    thumbnail: '/images/about/passcode-ops.jpg',
    tags: ['Culinary Advisory', 'Food Cost Control', 'Content Direction'],
  },
  {
    id: 'spice-goa',
    projectTitle: 'Spice Goa',
    client: 'Spice Goa Culinary',
    sector: 'Hospitality & F&B',
    shortDescription: 'Authentic coastal culinary institution. Brand positioning, kitchen workflow, and digital engagement.',
    thumbnail: '/images/about/hospitality-muscat.jpg',
    tags: ['Culinary Legacy', 'Workflow Systems', 'Digital Growth'],
  },
  {
    id: 'khana-khazana',
    projectTitle: 'Khana Khazana',
    client: 'Khana Khazana Dining',
    sector: 'Hospitality & F&B',
    shortDescription: 'Multi-cuisine family dining. Kitchen pass SOPs, portion control, and local dining marketing.',
    thumbnail: '/images/work/misu-thumb.jpg',
    tags: ['Kitchen SOPs', 'Portion Control', 'Local Marketing'],
  },
  {
    id: 'khau-gali',
    projectTitle: 'Khau Gali Street Food',
    client: 'Khau Gali Concepts',
    sector: 'Hospitality & F&B',
    shortDescription: 'Curated street food destination. QSR operational systems, franchise SOPs, and visual branding.',
    thumbnail: '/images/work/neora-thumb.jpg',
    tags: ['QSR Systems', 'Franchise SOPs', 'Brand Rollout'],
  },

  // Real Estate & Built Environment
  {
    id: 'raysons-realty',
    projectTitle: 'Raysons Group — Built Environment',
    client: 'Raysons Group',
    sector: 'Real Estate & Built Environment',
    shortDescription: 'One group. Multiple businesses. Different communication needs across commercial realty, casting and hospitality.',
    thumbnail: '/images/work/raysons-realty-thumb.jpg',
    tags: ['Brand Strategy', 'Corporate Communication', 'Digital Retainer'],
    caseStudyLink: '/work/raysons-group',
  },
  {
    id: 'citron-spaces',
    projectTitle: 'Citron Commercial & Workspaces',
    client: 'Citron Living & Commercial',
    sector: 'Real Estate & Built Environment',
    shortDescription: 'Contemporary commercial spaces and lifestyle developments. Positioning, sales collateral, and campaign rollout.',
    thumbnail: '/images/work/raysons-realty-thumb.jpg',
    tags: ['Commercial Realty', 'Sales Collateral', 'Digital Presence'],
  },
  {
    id: 'loom-crafts-pods',
    projectTitle: 'Loom Crafts Extreme Habitats & Living',
    client: 'Loom Crafts Luxury Outdoors',
    sector: 'Real Estate & Built Environment',
    shortDescription: 'One brand, two very different buying journeys across luxury outdoor furniture and high-altitude modular habitats.',
    thumbnail: '/images/work/loom-thumb.jpg',
    tags: ['Dual Buying Journey', 'Luxury Retail', 'High-Altitude Shoot'],
    caseStudyLink: '/work/loom-crafts',
  },

  // Healthcare
  {
    id: 'rr-skins',
    projectTitle: 'RR Skins Dermatology & Aesthetics',
    client: 'RR Skins Healthcare',
    sector: 'Healthcare',
    shortDescription: 'Making a specialised healthcare offering easier to understand and trust through clinical reputation and patient education.',
    thumbnail: '/images/case-studies/rr-skins-hero.jpg',
    tags: ['Healthcare Trust', 'Patient Education', 'Brand Positioning'],
    caseStudyLink: '/work/rr-skins',
  },

  // Lifestyle & Consumer
  {
    id: 'dtk-karekar',
    projectTitle: 'DTK Karekar Jewellery',
    client: 'DTK Karekar Jewellers',
    sector: 'Lifestyle & Consumer',
    shortDescription: 'Heritage fine jewellery brand. Digital brand storytelling, festive collection launches, and luxury visual direction.',
    thumbnail: '/images/about/arohana-today.jpg',
    tags: ['Luxury Retail', 'Heritage Brand', 'Collection Launches'],
  },
  {
    id: 'fraganta-perfumery',
    projectTitle: 'Fraganta Artisanal Fragrances',
    client: 'Fraganta Consumer Brands',
    sector: 'Lifestyle & Consumer',
    shortDescription: 'Niche fragrance and lifestyle brand. Packaging design, e-commerce brand presence, and visual campaigns.',
    thumbnail: '/images/about/passcode-ops.jpg',
    tags: ['Packaging Design', 'E-commerce Brand', 'Visual Direction'],
  },

  // Entertainment & Media
  {
    id: 'picturetime-leh',
    projectTitle: 'PictureTime — Cinema & Beyond',
    client: 'Picture Time Digiplex',
    sector: 'Entertainment & Media',
    shortDescription: 'From cinema promotion to a broader brand story. World’s highest digital cinema documentary and on-ground cultural documentation.',
    thumbnail: '/images/work/picturetime-thumb.jpg',
    tags: ['Brand Narrative', 'Documentary Production', 'On-Ground Content'],
    caseStudyLink: '/work/picturetime',
  },

  // Travel & Tourism
  {
    id: 'tourin-ladakh',
    projectTitle: 'Tourin — Experiential Ladakh',
    client: 'Ārohana Owned Venture',
    sector: 'Travel & Tourism',
    shortDescription: 'An experiential travel brand beginning with Ladakh — built from lived experience rather than a generic destination catalogue. 15+ curated journeys conducted.',
    thumbnail: '/images/work/tourin-thumb.jpg',
    tags: ['Experiential Brand', '15+ Journeys', 'Content Production'],
    caseStudyLink: '/tourin',
  },
  {
    id: 'holiday-village-resort',
    projectTitle: 'Holiday Village Resort',
    client: 'Holiday Village Hospitality',
    sector: 'Travel & Tourism',
    shortDescription: 'Eco-resort and experiential leisure getaway. Guest experience curation, digital distribution, and seasonal marketing.',
    thumbnail: '/images/work/blu-thumb.jpg',
    tags: ['Eco-Tourism', 'Guest Experience', 'Digital Distribution'],
  },

  // Institutional / Community
  {
    id: 'she-initiative',
    projectTitle: 'SHE — Women’s Health in Ladakh',
    client: 'SHE Foundation / Ladakh Outreach',
    sector: 'Institutional / Community',
    shortDescription: 'A community initiative built around health, dignity and sustainability across 8 remote villages in Ladakh.',
    thumbnail: '/images/case-studies/she-hero.jpg',
    tags: ['Institutional Communication', 'Remote Outreach', 'Documentary Film'],
    caseStudyLink: '/work/she',
  },
  {
    id: 'operation-sampark',
    projectTitle: 'Operation Sampark — Homestay Skill Development',
    client: 'Community & Tourism Development',
    sector: 'Institutional / Community',
    shortDescription: 'Hospitality training, sanitation standards, and operational coaching for remote Himalayan border homestays.',
    thumbnail: '/images/about/ladakh-field.jpg',
    tags: ['Homestay Training', 'Skill Development', 'Border Communities'],
  },
  {
    id: 'western-command-film',
    projectTitle: 'Western Command Investiture Ceremony',
    client: 'Western Command Indian Army',
    sector: 'Institutional / Community',
    shortDescription: 'Ceremonial video shoot, protocol direction, and rapid post-production for the prestigious 2026 investiture.',
    thumbnail: '/images/army/western-command-1.jpg',
    tags: ['Ceremonial Shoot', 'Protocol Film', 'Military Archive'],
    caseStudyLink: '/army-projects',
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
    tags: ['Shoot', 'Production', 'Post-production'],
    narrative:
      'Ārohana handled the shoot and post-production for the Western Command Investiture Ceremony in February 2026.',
    gallery: [
      { image: '/images/army/western-command-1.jpg', caption: 'Ceremony still: Honors and awards presentation documentation at Western Command.', alt: 'Western Command Investiture Ceremony honors' },
      { image: '/images/army/western-command-2.jpg', caption: 'Production still: Post-production editing, ceremonial sound choreography and master film.', alt: 'Western Command ceremonial film editing' },
    ],
    isTextOnly: false,
  },
  {
    id: '14-corps-hq',
    title: '14 Corps Headquarters — Communication & Production',
    unitOrContext: 'HQ 14 Corps, Ladakh',
    tags: ['Visual Communication', 'Video Production', 'Scripting & Sound'],
    narrative:
      'Ārohana has undertaken communication, design and video-production work for 14 Corps Headquarters, including visual communication and films developed through scripting, voice-over, editing and sound.',
    gallery: [
      { image: '/images/army/14corps-1.jpg', caption: 'Visual communication: Institutional storytelling and graphic asset design.', alt: '14 Corps Headquarters visual communication' },
      { image: '/images/army/14corps-2.jpg', caption: 'Video still: High-altitude filming, professional narration, and master audio-visual editing.', alt: '14 Corps production in Ladakh' },
    ],
    isTextOnly: false,
  },
  {
    id: 'rezang-la',
    title: 'Rezang La War Memorial — Coffee-Table Book',
    unitOrContext: 'Fire & Fury Corps',
    tags: ['Publication Design', 'Coffee-Table Book', 'Visual Communication'],
    narrative:
      'Coffee-table book design and visual communication for the Rezang La War Memorial.',
    gallery: [
      { image: '/images/army/rezang-la-1.jpg', caption: 'Cover: Hardbound commemorative publication for Rezang La War Memorial.', alt: 'Rezang La commemorative book cover' },
      { image: '/images/army/rezang-la-2.jpg', caption: 'Interior spread: Archival curation, historical records, and battlefield chronicle layout.', alt: 'Rezang La book interior layout' },
    ],
    isTextOnly: false,
  },
  {
    id: '69-armoured',
    title: '69 Armoured Regiment — Coffee-Table Book',
    unitOrContext: 'Fire & Fury Corps',
    tags: ['Publication Design', 'Regimental History', 'Visual Communication'],
    narrative:
      'Coffee-table book design and visual communication for 69 Armoured Regiment.',
    gallery: [
      { image: '/images/army/69armoured-1.jpg', caption: 'Cover: Heritage coffee-table volume for 69 Armoured Regiment.', alt: '69 Armoured Regiment volume cover' },
      { image: '/images/army/69armoured-2.jpg', caption: 'Interior spread: Regimental heritage, chronicles, and armored vehicle photography.', alt: '69 Armoured Regiment interior spread' },
    ],
    isTextOnly: false,
  },
  {
    id: 'she-sadbhavana',
    title: 'SHE — Sustainable Health Empowerment',
    unitOrContext: 'Operation Sadbhavana / Fire & Fury Corps',
    tags: ['Operation Sadbhavana', 'Brand Identity', 'Documentary Film'],
    narrative:
      'A health and hygiene initiative developed in alignment with the objectives of Operation Sadbhavana and implemented across eight remote villages. Ārohana developed the initiative’s name and identity and worked across its communication and documentary content.',
    gallery: [
      { image: '/images/case-studies/she-hero.jpg', caption: 'SHE initiative: On-ground health workshops and hygiene education modules in remote Ladakh villages.', alt: 'SHE workshop in Ladakh' },
    ],
    isTextOnly: false,
  },
  {
    id: 'operation-sampark',
    title: 'Operation Sampark',
    unitOrContext: 'Fire & Fury Corps',
    tags: ['Hospitality Training', 'Border Communities', 'Social Video'],
    narrative:
      'Ārohana worked with homestay owners in border communities on practical hospitality, hygiene and guest relations. The engagement also included training material and a supporting video produced for Fire & Fury’s social media.',
    gallery: [
      { image: '/images/army/sampark-1.jpg', caption: 'On-ground training: Practical hospitality and guest relations workshop with border homestay hosts.', alt: 'Operation Sampark training workshop' },
    ],
    isTextOnly: false,
  },
  {
    id: 'vibrant-villages',
    title: 'Vibrant Villages Programme & Border Tourism',
    unitOrContext: 'Government of India Scheme / Ladakh Tourism',
    tags: ['Border Tourism', 'Scripting & Voice-over', 'Video Production'],
    narrative:
      'Ārohana contributed communication and video work connected with the Vibrant Villages Programme and border-tourism initiatives in Ladakh, including scripting, voice-over and production.',
    gallery: [
      { image: '/images/army/vibrant-villages-1.jpg', caption: 'Border tourism storytelling: Showcasing village community life, cultural landscapes, and sustainable local enterprise.', alt: 'Vibrant Villages border tourism' },
    ],
    isTextOnly: false,
  },
  {
    id: '12-rr-confidential',
    title: '12 Rashtriya Rifles / Delta Force — Selected Project Work',
    unitOrContext: '12 Rashtriya Rifles / Delta Force',
    tags: ['Operational Communication', 'Confidential Brief'],
    narrative:
      'Ārohana has also undertaken project work associated with 12 Rashtriya Rifles under Delta Force. No project details are to be published. Text-only mention under standard information security and clearance protocols.',
    gallery: [],
    isTextOnly: true,
  },
];

export const SEED_CLIENT_LOGOS: ClientLogoItem[] = [
  { id: '1', brandName: 'Raysons Group', logoFile: '/images/logos/raysons.svg', isPublicApproved: true, sector: 'Industry & Realty' },
  { id: '2', brandName: 'PictureTime', logoFile: '/images/logos/picturetime.svg', isPublicApproved: true, sector: 'Entertainment' },
  { id: '3', brandName: 'Loom Crafts', logoFile: '/images/logos/loom-crafts.svg', isPublicApproved: true, sector: 'Luxury & Architecture' },
  { id: '4', brandName: 'Neora Deck', logoFile: '/images/logos/neora.svg', isPublicApproved: true, sector: 'Hospitality' },
  { id: '5', brandName: 'Misu', logoFile: '/images/logos/misu.svg', isPublicApproved: true, sector: 'Hospitality' },
  { id: '6', brandName: 'RR Skins', logoFile: '/images/logos/rrskins.svg', isPublicApproved: true, sector: 'Healthcare' },
  { id: '7', brandName: 'Blu Resorts', logoFile: '/images/logos/blu.svg', isPublicApproved: true, sector: 'Hospitality' },
  { id: '8', brandName: 'Qubice', logoFile: '/images/logos/qubice.svg', isPublicApproved: true, sector: 'Design & Realty' },
  { id: '9', brandName: 'Kanopy', logoFile: '/images/logos/kanopy.svg', isPublicApproved: true, sector: 'Lifestyle' },
  { id: '10', brandName: 'Citron', logoFile: '/images/logos/citron.svg', isPublicApproved: true, sector: 'Hospitality' },
  { id: '11', brandName: 'DTK Karekar Jewellery', logoFile: '/images/logos/dtk.svg', isPublicApproved: true, sector: 'Luxury Retail' },
  { id: '12', brandName: 'Western Command', logoFile: '/images/logos/western-command.svg', isPublicApproved: true, sector: 'Defence' },
  { id: '13', brandName: '14 Corps', logoFile: '/images/logos/14-corps.svg', isPublicApproved: true, sector: 'Defence' },
  { id: '14', brandName: 'Fire & Fury', logoFile: '/images/logos/fire-fury.svg', isPublicApproved: true, sector: 'Defence' },
];

export const SEED_HOME_PAGE: HomePageSingleton = {
  heroVideoUrl: '/videos/hero-montage.mp4',
  heroFallbackImage: '/images/home/hero-poster.jpg',
  heroTagline: 'Brands, Businesses & Experiences',
  heroHeadline: 'We build brands, businesses & experiences.',
  heroDescription:
    'Ārohana brings together business thinking, creative communication and execution — from digital brand growth and content to hospitality consulting and complex on-ground projects.',
  heroPrimaryCtaText: 'Start a conversation',
  heroPrimaryCtaLink: '/contact',
  heroSecondaryCtaText: 'See our work',
  heroSecondaryCtaLink: '/work',
  povSection: {
    tag: 'A Point of View',
    headline: 'Some businesses need better marketing. Others need a better way of thinking about the business itself.',
    bodyNarrative1:
      'Ārohana works where those two things meet. We bring the commercial context, sector understanding and creative execution needed to move from an idea to something people can actually see, understand and act on.',
    bodyNarrative2:
      'We do not separate business strategy from creative execution. The team that defines your market positioning directs your video shoots, structures your operational SOPs, and manages your brand rollout.',
    portraitImage: '/images/home/madhura-editorial.jpg',
    portraitAlt: 'Madhura Hawal on-ground directing a project in Ladakh',
    portraitCaption: 'Madhura Hawal on-ground directing projects across Ladakh and regional commercial hubs.',
    founderBadge: 'Madhura Hawal · Founder',
  },
  featuredCaseStudySlugs: ['raysons-group', 'loom-crafts', 'picturetime', 'she', 'misu', 'rr-skins'],
  armyTeaserImages: ['/images/army/western-command-1.jpg', '/images/army/rezang-la-1.jpg'],
  tourinTeaserImages: ['/images/tourin/tourin-1.jpg', '/images/tourin/tourin-2.jpg'],
  contactDetails: {
    email: 'founder@byarohana.com',
    phone: '+918380092241',
    displayPhone: '+91 8380092241',
  },
};

export const SEED_ABOUT_PAGE: AboutPageSingleton = {
  heroQuote: 'The road to Ārohana was anything but straight. I built it after spending years inside businesses — learning what makes them work, what makes them struggle, and what people see only after they become responsible for the whole thing.',
  heroSubheadline: 'Founder Story & Philosophy · Madhura Hawal',
  founderStory: [
    {
      title: 'It Started With Hospitality',
      content:
        'My first world was hospitality. I studied Hospitality Management in Muscat before completing my degree in Goa. While I was studying in Goa, I was selected among the Top 13 finalists from the West Zone for Femina Miss India — an unexpected opportunity that took me into a completely different world and taught me a great deal about confidence, communication and being comfortable outside my comfort zone. Not long after, I was selected as one of just 16 students from across India for the Taj Management Training Programme.\n\nOver the years, I worked in Muscat, returned to Kolhapur and eventually decided to build something of my own — Mother India Cafe. Running a café teaches you things no business textbook can quite prepare you for. You learn about people, margins, suppliers, staff, customers, bad days, good days and the uncomfortable reality that every decision eventually shows up in the numbers.\n\nWhile the café was still running, another opportunity took me to Goa. I joined Passcode Hospitality as Operations Head and worked on two upcoming restaurants, Pings Bia Hoi and Jamun. That experience took me deeper into the machinery behind a hospitality business — not just how a brand looks, but how an experience is actually built.\n\nLater, I moved into institutional business and sales with Latambarcem Brewers Private Limited, working across Goa and Delhi. It gave me another perspective on business: relationships, commercial thinking, negotiation and growth.\n\nBy then, I had understood something that would eventually become central to Ārohana: a business can have a great-looking brand and still have a problem underneath it. And sometimes what looks like a marketing problem isn’t a marketing problem at all.',
    },
    {
      title: 'There Were a Few Unexpected Detours',
      content:
        'And then, like it did for so many people, COVID changed the direction of things. The café had to close. My work in hospitality was disrupted. What came next wasn’t a carefully planned five-year strategy. It was the beginning of a different kind of work. That work gradually became Ārohana.',
    },
    {
      title: 'And Then, The Work Got Interesting',
      content:
        'What began with digital marketing projects slowly expanded. We found ourselves working with restaurants and resorts, real-estate businesses, healthcare brands, consumer businesses and entertainment companies. Sometimes the requirement was a brand strategy. Sometimes it was a complete digital presence. Sometimes it was a campaign, a film, a new menu or an operational problem inside a restaurant.\n\nAnd sometimes the brief took us somewhere completely unexpected. My work in Ladakh became one of those chapters. There, I worked on projects associated with the Indian Army, including work connected with 14 Corps, Fire & Fury Corps, Operation Sadbhavana and Operation Sampark. That work eventually extended to other Army environments as well, including Western Command and 12 Rashtriya Rifles under Delta Force.\n\nThe environments were different. The audiences were different. The responsibility was different. And that experience reinforced something I had already learnt from hospitality: you cannot create meaningful communication without understanding the people, the environment and the reality behind it.',
    },
    {
      title: 'Where Ārohana Stands Today',
      content:
        'What remains constant is the standard: clear thinking, sector-aware strategy, strong creative work and disciplined execution — brought together to make the business more visible, more relevant and more valuable to the people it is trying to reach.\n\nThat is also why our work can move from a real-estate brand to a healthcare practice, from a restaurant to a consumer brand, or from a commercial campaign to a project in an entirely different environment. The category changes. The thinking has to change with it.\n\nThe work may begin with a brand question, a business challenge or simply the sense that something is not working as it should. From there, strategy, communication, creative and execution come together around what the business actually needs — rather than around a fixed list of deliverables.\n\nWe work with businesses at points where a standard agency approach is not enough — when a brand needs sharper positioning, a stronger market presence, a more deliberate digital strategy, or a hospitality business needs to rethink the experience it is creating.\n\nToday, Ārohana sits at the intersection of brand thinking, business understanding and execution.',
    },
  ],
  founderPortraits: [
    {
      src: '/images/about/madhura-portrait.jpg',
      alt: 'Madhura Hawal, Founder of Ārohana',
      caption: 'Madhura Hawal · Founder & Principal Consultant',
    },
    {
      src: '/images/about/mother-india-cafe.jpg',
      alt: 'Mother India Cafe in Kolhapur',
      caption: 'Mother India Cafe: Entrepreneurial operations on the ground.',
    },
    {
      src: '/images/about/hospitality-muscat.jpg',
      alt: 'Hospitality Management in Muscat & Goa',
      caption: 'Hospitality operations & guest experience management.',
    },
    {
      src: '/images/about/passcode-ops.jpg',
      alt: 'Passcode Hospitality operations',
      caption: 'Passcode Hospitality: Pre-opening and floor operations.',
    },
    {
      src: '/images/about/covid-pivot.jpg',
      alt: 'Transition during COVID period',
      caption: 'The pivot towards multi-sector creative consulting.',
    },
    {
      src: '/images/about/ladakh-field.jpg',
      alt: 'Ladakh on-ground project work',
      caption: 'High-altitude production and field execution in Ladakh.',
    },
    {
      src: '/images/about/arohana-today.jpg',
      alt: 'Ārohana today: Strategy & execution',
      caption: 'Where Ārohana stands today: Brand thinking & execution.',
    },
  ],
  pullQuotes: [
    '“A business can have a great-looking brand and still have a problem underneath it. And sometimes what looks like a marketing problem isn’t a marketing problem at all.”',
    '“You cannot create meaningful communication without understanding the people, the environment and the reality behind it.”',
    '“A brand is only as strong as the thinking behind it.”',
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
    metaTitle: 'Tourin | Experiential Ladakh Travel & Journeys',
    metaDescription: 'Tourin creates thoughtful, experiential journeys beginning with Ladakh — for travellers who want to experience a place beyond the usual itinerary.',
    canonicalUrl: 'https://byarohana.com/tourin',
    ogImage: '/images/tourin/tourin-hero.jpg',
  },
  armyProjects: {
    metaTitle: 'Indian Army Projects | Ārohana Consultancy',
    metaDescription: 'Selected Indian Army projects by Ārohana across communication, design, publications, storytelling, video production and community-focused initiatives.',
    canonicalUrl: 'https://byarohana.com/indian-army-projects',
    ogImage: '/images/army/army-hero.jpg',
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
