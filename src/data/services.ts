import { ServicePillar, EngagementModel } from '@/types';

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    title: 'Digital Brand Growth',
    subtitle: 'Strategic communication, creative content, and digital execution.',
    description:
      'We work with businesses to build coherent brand ecosystems that communicate with clarity, engage target audiences, and support commercial objectives across platforms.',
    capabilities: [
      'Brand strategy and positioning',
      'Strategic communication',
      'Content strategy and monthly calendars',
      'Social media management',
      'Creative direction',
      'Copywriting and scripting',
      'Graphic design',
      'Photography and videography',
      'Video production and editing',
      'Campaign development',
      'Meta advertising',
      'Google advertising',
      'SEO',
      'Website strategy & design',
      'Lead generation',
    ],
    proofReferences: [
      'Raysons Group — Multi-entity corporate communication & digital positioning',
      'Loom Crafts — Dual-journey luxury retail & prefab architecture marketing',
      'RR Skins — Doctor-led patient education and clinical reputation building',
      'PictureTime — High-altitude and festival digital storytelling',
    ],
    image: '/images/services/digital-growth.jpg',
    capabilityNotice:
      'Note on scope: Performance marketing, SEO, custom website design/strategy, and paid lead generation campaigns are specialised capabilities deployed according to specific commercial objectives. They are scoped intentionally rather than bundled automatically as generic social-media retainer inclusions.',
  },
  {
    number: '02',
    title: 'Hospitality Consulting',
    subtitle: 'Business-side operations, menu engineering, and revenue systems.',
    description:
      'Born from hands-on restaurant ownership and operations management, we diagnose and refine the operational, culinary, and financial fundamentals that make hospitality businesses sustainable.',
    capabilities: [
      'Restaurant / café concept development',
      'Menu creation and menu engineering',
      'Recipe and product development',
      'Pricing and food-cost control',
      'Kitchen and operational systems',
      'Standard Operating Procedures (SOPs)',
      'Front-of-house & kitchen staff training',
      'Service flow & table turn systems',
      'Revenue optimisation',
      'Social-media and digital dining marketing',
      'Zomato / Swiggy menu management where required',
      'OTA consulting and digital distribution for resorts',
      'Operational setup and launch handover',
    ],
    proofReferences: [
      'Misu — Pan-Asian dining operations, menu margin engineering & visual direction',
      'Spice Goa — Culinary legacy positioning & kitchen workflow refinement',
      'Khana Khazana — Kitchen pass SOPs, portion control & local dining marketing',
      'Khau Gali — Quick-service operational systems & brand rollout',
      'Resort Blu & Holiday Village — Resort F&B revenue & guest experience consulting',
    ],
    image: '/images/services/hospitality-consulting.jpg',
  },
  {
    number: '03',
    title: 'Content & Brand Production',
    subtitle: 'Documentaries, corporate films, and high-impact visual assets.',
    description:
      'We direct, shoot, script, and edit high-grade films, documentaries, and visual assets for businesses, institutions, and complex on-ground environments where authenticity is paramount.',
    capabilities: [
      'Corporate & industrial films',
      'Brand films & brand manifestos',
      'Documentaries & social impact films',
      'Institutional & ceremonial films',
      'Campaign films & launch videos',
      'Promotional films and short-form reels',
      'Narrative & technical scripting',
      'Voice-over curation and direction',
      'On-ground shoot direction in complex terrains',
      'Video editing & color grading',
      'Sound design and post-production',
    ],
    proofReferences: [
      'SHE Documentary — High-altitude women’s health initiative across 8 Ladakh villages',
      'Western Command Investiture Ceremony — Shoot and post-production in Feb 2026',
      'Indian Army Project Films — Scripting, editing & visual communication across 14 Corps',
      'PictureTime — Documentary coverage at IFFI Goa and remote mountain settlements',
      'Raysons Group — Industrial casting & precision manufacturing plant film',
    ],
    image: '/images/services/content-production.jpg',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    name: 'Ongoing Digital Partnership',
    bestFor: 'Brands needing continuous strategy, content, creative direction and platform management.',
    description:
      'A structured monthly partnership where Ārohana acts as your embedded brand and digital team, steering strategy, content generation, and brand consistency.',
  },
  {
    name: 'Hospitality Consulting',
    bestFor: 'Restaurants, cafés, resorts and hospitality businesses needing operational or commercial intervention.',
    description:
      'A hands-on advisory and execution engagement focused on menu engineering, kitchen systems, SOP formulation, staff training, and revenue turnarounds.',
  },
  {
    name: 'Project Production',
    bestFor: 'Films, documentaries, launches, campaigns, exhibitions or other defined milestone deliverables.',
    description:
      'A focused, outcome-driven engagement designed around a specific production brief — from industrial films and documentaries to comprehensive brand launches.',
  },
  {
    name: 'Hybrid Engagement',
    bestFor: 'Businesses where business consulting and digital communication need to move together seamlessly.',
    description:
      'An integrated model combining commercial thinking, operational problem-solving, and ongoing creative execution for businesses undergoing transformation.',
  },
];
