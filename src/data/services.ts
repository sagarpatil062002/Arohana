import { ServicePillar, EngagementModel, RetainerComparisonRow } from '@/types';

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Digital Brand Growth',
    subtitle: 'Strategy, social media, content systems, creative direction & performance.',
    description:
      'We work with businesses to build coherent brand ecosystems that communicate with clarity, engage target audiences, and drive measurable commercial growth across digital touchpoints.',
    capabilities: [
      'Brand strategy & digital positioning',
      'Content strategy & monthly narrative calendars',
      'Social media management & community growth',
      'Creative direction & visual identity',
      'Scripting & long/short-form copywriting',
      'Performance advertising (Meta & Google)',
      'Search engine optimization (SEO)',
      'Conversion rate optimization & lead generation',
    ],
    proofReferences: [
      'Raysons Group — Multi-entity corporate digital positioning',
      'Loom Crafts — Dual-journey luxury retail & prefab architecture growth',
      'RR Skins — Clinical reputation & patient education system',
      'PictureTime — High-altitude cinema digital storytelling',
    ],
    image: '/images/services/digital-growth.jpg',
    capabilityNotice:
      'Note on scope: Performance ad budgets, custom software/web architecture, and specialized CRO funnels are scoped intentionally based on commercial goals rather than bundled as generic social-media retainers.',
  },
  {
    number: '02',
    title: 'Hospitality Consulting',
    subtitle: 'Concept, menu engineering, operations, SOPs, revenue & marketing.',
    description:
      'Born from hands-on restaurant ownership and operations management, we diagnose and refine the culinary, operational, and financial fundamentals that make hospitality businesses sustainable.',
    capabilities: [
      'Restaurant, bar & café concept development',
      'Menu creation & food margin engineering',
      'Recipe standardization & cost control',
      'Kitchen workflow & pass Standard Operating Procedures (SOPs)',
      'Front-of-house & service staff training',
      'Table turn systems & average order value optimization',
      'OTA & digital distribution for boutique resorts',
      'Pre-launch operational setup & handover',
    ],
    proofReferences: [
      'Misu — Pan-Asian dining operations, menu margin engineering & visual direction',
      'Spice Goa — Culinary legacy positioning & kitchen workflow refinement',
      'Khana Khazana — Kitchen pass SOPs, portion control & local dining marketing',
      'Resort Blu & Holiday Village — Resort F&B revenue & guest experience systems',
    ],
    image: '/images/services/hospitality-consulting.jpg',
  },
  {
    number: '03',
    title: 'Content & Brand Production',
    subtitle: 'Films, documentaries, videos, scripting, shoot direction & post-production.',
    description:
      'We direct, shoot, script, and edit high-grade films, documentaries, and visual assets for businesses, institutions, and challenging on-ground terrains where authenticity is paramount.',
    capabilities: [
      'Corporate & industrial manufacturing films',
      'Brand films & manifestos',
      'Social impact & regional documentaries',
      'Institutional & ceremonial video archives',
      'Campaign commercials & short-form video reels',
      'Narrative & technical scripting',
      'High-altitude shoot direction & field logistics',
      'Color grading, sound design & master editing',
    ],
    proofReferences: [
      'Western Command Investiture Ceremony — Ceremonial film production in Feb 2026',
      'SHE Documentary — High-altitude women’s health initiative in 8 Ladakh villages',
      'Raysons Group — Industrial casting facility documentary film',
      'PictureTime — Mobile cinema coverage across Himalayan festivals',
    ],
    image: '/images/services/content-production.jpg',
  },
  {
    number: '04',
    title: 'Strategy & Advisory',
    subtitle: 'Brand architecture, commercial positioning, communication strategy & GTM.',
    description:
      'We help founders and executive leadership clarify what their business stands for, structure multi-vertical offerings, and build go-to-market roadmaps that eliminate audience confusion.',
    capabilities: [
      'Corporate brand architecture for multi-business groups',
      'Value proposition & competitive positioning',
      'Go-To-Market (GTM) strategy for new launches',
      'Investor & stakeholder communication frameworks',
      'Customer journey & touchpoint mapping',
      'Brand tone-of-voice & narrative guidelines',
    ],
    proofReferences: [
      'Raysons Group — Structuring B2B manufacturing vs B2C hospitality verticals',
      'Loom Crafts — Separating luxury outdoor retail from prefab infrastructure',
    ],
    image: '/images/home/madhura-editorial.jpg',
  },
  {
    number: '05',
    title: 'Design & Communication',
    subtitle: 'Brand identity, publications, coffee-table books & executive presentations.',
    description:
      'We create meticulous visual systems, publication layouts, and commemorative archives that convey authority, elegance, and institutional dignity.',
    capabilities: [
      'Visual identity design & design systems',
      'Coffee-table book design & archival curation',
      'Commemorative military & institutional publications',
      'Investor decks & executive presentations',
      'Editorial packaging & luxury print collateral',
      'Environmental graphics & exhibition signage',
    ],
    proofReferences: [
      'Rezang La War Memorial — Commemorative archival coffee-table book design',
      '69 Armoured Regiment — Regimental history publication design',
      '14 Corps HQ — Public information and ceremonial print assets',
    ],
    image: '/images/army/rezang-la-1.jpg',
  },
  {
    number: '06',
    title: 'On-ground Execution',
    subtitle: 'Campaigns, events, training workshops & community-led initiatives.',
    description:
      'Unlike purely remote agencies, Ārohana specializes in boots-on-the-ground execution — managing complex deployments across remote border regions, factories, and hospitality venues.',
    capabilities: [
      'High-altitude field training & community workshops',
      'Homestay operations & hospitality skill development',
      'Border tourism & vibrant village activations',
      'Live event video production & media choreography',
      'Health & hygiene outreach programs',
      'Multi-stakeholder field coordination',
    ],
    proofReferences: [
      'Operation Sampark — Border homestay training in remote Himalayan villages',
      'SHE Initiative — Rural health & menstrual hygiene field deployment',
      'Vibrant Villages Programme — Border tourism strategy & local empowerment',
    ],
    image: '/images/army/sampark-1.jpg',
  },
];

export const CAPABILITIES_VS_RETAINER: RetainerComparisonRow[] = [
  {
    capability: 'Brand Strategy & Ongoing Narrative Calendars',
    category: 'Digital Brand Growth',
    inRetainer: true,
    notes: 'Included in monthly digital retainer with weekly planning.',
  },
  {
    capability: 'Social Media Management & Creative Production',
    category: 'Digital Brand Growth',
    inRetainer: true,
    notes: 'Static posts, carousel designs, reels editing, copy & scheduling.',
  },
  {
    capability: 'Performance Ad Campaign Management (Meta / Google)',
    category: 'Digital Brand Growth',
    inRetainer: true,
    notes: 'Ad account management and creative setup (ad spends paid directly by client).',
  },
  {
    capability: 'SEO & Technical Website Optimization',
    category: 'Digital Brand Growth',
    inRetainer: false,
    notes: 'Scoped as a standalone milestone or dedicated growth add-on.',
  },
  {
    capability: 'Restaurant / Café Menu Margin Engineering',
    category: 'Hospitality Consulting',
    inRetainer: false,
    notes: 'Scoped under Hospitality Advisory sprint (4-8 weeks).',
  },
  {
    capability: 'Kitchen Pass SOPs & Staff Operations Training',
    category: 'Hospitality Consulting',
    inRetainer: false,
    notes: 'Hands-on on-site intervention with defined operational milestones.',
  },
  {
    capability: 'Corporate & Industrial Documentary Films',
    category: 'Content Production',
    inRetainer: false,
    notes: 'Scoped as milestone-based film project (pre-production to color/sound mastering).',
  },
  {
    capability: 'Short-form Social Reel Shoots & Micro-Content',
    category: 'Content Production',
    inRetainer: true,
    notes: 'Covered within monthly retainer shoot quotas for local clients.',
  },
  {
    capability: 'Corporate Brand Architecture & Positioning Frameworks',
    category: 'Strategy & Advisory',
    inRetainer: false,
    notes: 'Foundational advisory engagement prior to brand launch or retainer.',
  },
  {
    capability: 'Archival Coffee-Table Book & Publication Design',
    category: 'Design & Communication',
    inRetainer: false,
    notes: 'Custom milestone engagement including research, layout, and print coordination.',
  },
  {
    capability: 'On-ground Community & High-Altitude Field Execution',
    category: 'On-ground Execution',
    inRetainer: false,
    notes: 'Specialized project deployment with dedicated field team logistics.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    name: 'Ongoing Digital Retainer',
    bestFor: 'Brands needing continuous strategy, content systems, creative direction and digital growth.',
    description:
      'A structured monthly partnership where Ārohana acts as your embedded brand and digital team, steering strategy, content generation, and commercial consistency.',
  },
  {
    name: 'Hospitality Consulting Sprint',
    bestFor: 'Restaurants, cafés, resorts and dining groups needing operational, menu or commercial intervention.',
    description:
      'A hands-on advisory and execution engagement focused on menu engineering, kitchen systems, SOP formulation, staff training, and revenue turnarounds.',
  },
  {
    name: 'Project-Based Production',
    bestFor: 'Industrial films, documentaries, brand manifestos, publications or ceremonial coverage.',
    description:
      'A focused, milestone-driven engagement designed around a specific production brief — from high-altitude documentaries to comprehensive group brand architectures.',
  },
  {
    name: 'Hybrid Advisory & Execution',
    bestFor: 'Businesses where business model refinement and ongoing creative communication must move together.',
    description:
      'An integrated model combining commercial diagnosis, operational problem-solving, and continuous creative execution for businesses undergoing growth or turnaround.',
  },
];
