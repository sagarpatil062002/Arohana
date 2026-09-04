import fs from 'fs';
import path from 'path';

const assets = [
  // Home
  { path: 'public/images/home/hero-poster.jpg', title: 'Ārohana Consultancy', subtitle: 'We build brands, businesses & experiences', category: 'Master Montage Fallback', tone: '#1C1B1A', accent: '#E06338' },
  { path: 'public/images/home/madhura-editorial.jpg', title: 'Madhura Hawal', subtitle: 'Founder & Strategic Director', category: 'A Point of View — Field Image', tone: '#22201E', accent: '#E06338' },
  { path: 'public/images/home/strip-she.jpg', title: 'SHE Initiative', subtitle: 'Himalayan Community Health', category: 'Sadbhavana Documentation', tone: '#262220', accent: '#E06338' },
  { path: 'public/images/home/strip-sampark.jpg', title: 'Operation Sampark', subtitle: 'Border Community Homestay Training', category: 'Fire & Fury Initiatives', tone: '#1F2420', accent: '#E06338' },
  { path: 'public/images/home/strip-army.jpg', title: 'Western Command', subtitle: 'Investiture Ceremony Production', category: 'Military Video Production', tone: '#1D2024', accent: '#E06338' },

  // About
  { path: 'public/images/about/madhura-portrait.jpg', title: 'Madhura Hawal', subtitle: 'Founder, Ārohana Consultancy', category: 'Approved Portrait', tone: '#21201F', accent: '#E06338' },
  { path: 'public/images/about/hospitality-muscat.jpg', title: 'Hospitality Foundations', subtitle: 'Muscat & Taj Management Training', category: 'Operational Roots', tone: '#242220', accent: '#E06338' },
  { path: 'public/images/about/mother-india-cafe.jpg', title: 'Mother India Cafe', subtitle: 'Entrepreneurship & Independent Cafe Operations', category: 'Founder Journey', tone: '#28211E', accent: '#E06338' },
  { path: 'public/images/about/passcode-ops.jpg', title: 'Passcode Hospitality', subtitle: 'Operations Head — Ping’s & Jamun', category: 'Scale & Systems', tone: '#1E2124', accent: '#E06338' },
  { path: 'public/images/about/covid-pivot.jpg', title: 'The Pivot', subtitle: 'From Cafe Disruptions to Strategic Consulting', category: 'Evolution', tone: '#232221', accent: '#E06338' },
  { path: 'public/images/about/ladakh-field.jpg', title: 'Ladakh & High-Altitude Projects', subtitle: '14 Corps, Sadbhavana & Border Initiatives', category: 'Frontier Execution', tone: '#1E2226', accent: '#E06338' },
  { path: 'public/images/about/arohana-today.jpg', title: 'Ārohana Today', subtitle: 'Where Business Thinking & Creative Meet', category: 'Brand Philosophy', tone: '#22201E', accent: '#E06338' },

  // Services
  { path: 'public/images/services/digital-growth.jpg', title: '01 — Digital Brand Growth', subtitle: 'Positioning, Content, Platforms & Campaigns', category: 'Service Pillar', tone: '#1D2024', accent: '#E06338' },
  { path: 'public/images/services/hospitality-consulting.jpg', title: '02 — Hospitality Consulting', subtitle: 'Menu Engineering, Food Cost, SOPs & Revenue', category: 'Service Pillar', tone: '#24211E', accent: '#E06338' },
  { path: 'public/images/services/content-production.jpg', title: '03 — Content & Brand Production', subtitle: 'Documentaries, Corporate Films & Post-Production', category: 'Service Pillar', tone: '#221E24', accent: '#E06338' },

  // Case Studies
  { path: 'public/images/case-studies/raysons-hero.jpg', title: 'Raysons Group', subtitle: 'Industrial Precision, Real Estate & Hospitality', category: 'Featured Case Study', tone: '#212224', accent: '#E06338' },
  { path: 'public/images/case-studies/raysons-1.jpg', title: 'Raysons Industrial Casting', subtitle: 'High-Temperature Foundry Documentation', category: 'On-Ground Execution', tone: '#25211E', accent: '#E06338' },
  { path: 'public/images/case-studies/raysons-2.jpg', title: 'Raysons Real Estate', subtitle: 'Architectural Project Milestone Releases', category: 'Brand Architecture', tone: '#1E2225', accent: '#E06338' },

  { path: 'public/images/case-studies/loom-hero.jpg', title: 'Loom Crafts', subtitle: 'Outdoor Living & Modular Prefab Architecture', category: 'Featured Case Study', tone: '#212420', accent: '#E06338' },
  { path: 'public/images/case-studies/loom-1.jpg', title: 'Loom Prefab Pods', subtitle: 'Engineering Clarity & Rapid Structural Deployment', category: 'Architectural Systems', tone: '#1F2225', accent: '#E06338' },
  { path: 'public/images/case-studies/loom-2.jpg', title: 'Loom Luxury Furniture', subtitle: 'Textile Tactility & All-Weather Provenance', category: 'Luxury Brand Narrative', tone: '#25221F', accent: '#E06338' },

  { path: 'public/images/case-studies/picturetime-hero.jpg', title: 'PictureTime', subtitle: 'High-Altitude Mobile Inflatable Cinema', category: 'Featured Case Study', tone: '#1E2028', accent: '#E06338' },
  { path: 'public/images/case-studies/picturetime-1.jpg', title: 'PictureTime Ladakh', subtitle: 'Border Community Cinema Access at 11,500ft', category: 'Cultural Infrastructure', tone: '#1C2226', accent: '#E06338' },
  { path: 'public/images/case-studies/picturetime-2.jpg', title: 'PictureTime at IFFI', subtitle: 'DCI-Compliant Mobile Screening at Global Festival', category: 'Institutional Showcase', tone: '#241E26', accent: '#E06338' },

  { path: 'public/images/case-studies/she-hero.jpg', title: 'SHE Initiative', subtitle: 'Sustainable Health Empowerment in Ladakh', category: 'Featured Case Study', tone: '#282022', accent: '#E06338' },
  { path: 'public/images/case-studies/she-1.jpg', title: 'SHE Educational Guides', subtitle: 'Bilingual Illustrated Health & Hygiene Materials', category: 'Community Design', tone: '#252120', accent: '#E06338' },
  { path: 'public/images/case-studies/she-2.jpg', title: 'SHE Documentary', subtitle: 'Filming Stories of Resilience across 8 Remote Hamlets', category: 'Impact Film Production', tone: '#221F26', accent: '#E06338' },

  { path: 'public/images/case-studies/misu-hero.jpg', title: 'Misu Pan-Asian', subtitle: 'Hospitality Thinking Beyond the Dining Room', category: 'Featured Case Study', tone: '#28201D', accent: '#E06338' },
  { path: 'public/images/case-studies/misu-1.jpg', title: 'Misu Menu Engineering', subtitle: 'Ingredient Yields, Pass Times & Cost Control', category: 'Hospitality Operations', tone: '#25211B', accent: '#E06338' },
  { path: 'public/images/case-studies/misu-2.jpg', title: 'Misu Cocktail Program', subtitle: 'High-Margin Mixology & Sensory Storytelling', category: 'Sensory Direction', tone: '#241D24', accent: '#E06338' },

  { path: 'public/images/case-studies/rrskins-hero.jpg', title: 'RR Skins', subtitle: 'Demystifying Advanced Clinical Dermatology', category: 'Featured Case Study', tone: '#1D2425', accent: '#E06338' },
  { path: 'public/images/case-studies/rrskins-1.jpg', title: 'Doctor-Led Education', subtitle: 'Evidence-Based Video Explainers & Patient Trust', category: 'Ethical Healthcare', tone: '#1F2422', accent: '#E06338' },
  { path: 'public/images/case-studies/rrskins-2.jpg', title: 'Clinical Spaces', subtitle: 'Reassuring Environment & Transparent Care', category: 'Patient Journey', tone: '#1E2226', accent: '#E06338' },

  // Work Directory Thumbnails
  { path: 'public/images/work/misu-thumb.jpg', title: 'Misu', subtitle: 'Pan-Asian Hospitality & Operations', category: 'Hospitality & F&B', tone: '#28201D', accent: '#E06338' },
  { path: 'public/images/work/neora-thumb.jpg', title: 'Neora Deck', subtitle: 'Luxury Experiential Rooftop Dining', category: 'Hospitality & F&B', tone: '#202227', accent: '#E06338' },
  { path: 'public/images/work/blu-thumb.jpg', title: 'Blu Resorts', subtitle: 'Destination Resort F&B Operations', category: 'Hospitality & F&B', tone: '#1D2226', accent: '#E06338' },
  { path: 'public/images/work/qubice-thumb.jpg', title: 'Qubice', subtitle: 'Artisanal Modern Café Concept', category: 'Hospitality & F&B', tone: '#24211D', accent: '#E06338' },
  { path: 'public/images/work/kanopy-thumb.jpg', title: 'Kanopy', subtitle: 'Nature-Immersed Dining Concept', category: 'Hospitality & F&B', tone: '#1E2421', accent: '#E06338' },
  { path: 'public/images/work/sorriso-thumb.jpg', title: 'Sorriso', subtitle: 'Italian Culinary Dining Experience', category: 'Hospitality & F&B', tone: '#26201F', accent: '#E06338' },
  { path: 'public/images/work/spicegoa-thumb.jpg', title: 'Spice Goa', subtitle: 'Iconic Authentic Seafood Legacy', category: 'Hospitality & F&B', tone: '#27201D', accent: '#E06338' },
  { path: 'public/images/work/khanakhazana-thumb.jpg', title: 'Khana Khazana', subtitle: 'High-Volume Family Dining Systems', category: 'Hospitality & F&B', tone: '#24231E', accent: '#E06338' },
  { path: 'public/images/work/khaugali-thumb.jpg', title: 'Khau Gali', subtitle: 'Street Food Quick-Service Systems', category: 'Hospitality & F&B', tone: '#25211D', accent: '#E06338' },
  { path: 'public/images/work/raysons-thumb.jpg', title: 'Raysons Group', subtitle: 'Multi-Entity Industrial & Real Estate', category: 'Real Estate & Built', tone: '#212326', accent: '#E06338' },
  { path: 'public/images/work/citron-thumb.jpg', title: 'Citron', subtitle: 'Contemporary Residential Built Environment', category: 'Real Estate & Built', tone: '#1F2421', accent: '#E06338' },
  { path: 'public/images/work/loom-thumb.jpg', title: 'Loom Crafts', subtitle: 'Luxury Outdoor & Modular Prefab', category: 'Real Estate & Built', tone: '#222520', accent: '#E06338' },
  { path: 'public/images/work/rrskins-thumb.jpg', title: 'RR Skins', subtitle: 'Clinical Dermatology & Patient Trust', category: 'Healthcare', tone: '#1D2425', accent: '#E06338' },
  { path: 'public/images/work/dtk-thumb.jpg', title: 'DTK Karekar Jewellery', subtitle: 'Generational Fine Jewellery House', category: 'Lifestyle & Consumer', tone: '#27221C', accent: '#E06338' },
  { path: 'public/images/work/fraganta-thumb.jpg', title: 'Fraganta', subtitle: 'Artisanal Luxury Fragrance Brand', category: 'Lifestyle & Consumer', tone: '#241F25', accent: '#E06338' },
  { path: 'public/images/work/picturetime-thumb.jpg', title: 'PictureTime', subtitle: 'Mobile Inflatable Cinema Network', category: 'Entertainment & Media', tone: '#1E2028', accent: '#E06338' },
  { path: 'public/images/work/tourin-thumb.jpg', title: 'Tourin Ladakh', subtitle: 'Experiential Non-Itinerary Travel', category: 'Travel & Tourism', tone: '#26231F', accent: '#E06338' },
  { path: 'public/images/work/holidayvillage-thumb.jpg', title: 'Holiday Village', subtitle: 'Eco-Resort & Retreat Hospitality', category: 'Travel & Tourism', tone: '#1F241E', accent: '#E06338' },
  { path: 'public/images/work/she-thumb.jpg', title: 'SHE Initiative', subtitle: 'Operation Sadbhavana Ladakh', category: 'Institutional / Community', tone: '#282022', accent: '#E06338' },
  { path: 'public/images/work/sampark-thumb.jpg', title: 'Operation Sampark', subtitle: 'Border Homestay Capacity Building', category: 'Institutional / Community', tone: '#1F2420', accent: '#E06338' },
  { path: 'public/images/work/army-thumb.jpg', title: 'Indian Army Projects', subtitle: 'Publications, Film & Ceremonial Media', category: 'Institutional / Community', tone: '#202227', accent: '#E06338' },

  // Tourin
  { path: 'public/images/tourin/tourin-hero.jpg', title: 'Tourin Ladakh', subtitle: 'Travel Beyond The Itinerary', category: 'Owned Experiential Brand', tone: '#26231F', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-1.jpg', title: 'The Slower Valley: Sham & Nubra', subtitle: 'Gentle Pacing, Apricot Orchards & Turtuk Heritage', category: 'Curated Journey', tone: '#28221D', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-2.jpg', title: 'Silent Frontiers: Changthang & Lakes', subtitle: 'High Plateau, Nomadic Encampments & Hanle Dark Skies', category: 'Curated Journey', tone: '#1E2428', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-3.jpg', title: 'Ancient Kingdom: Zanskar Traverse', subtitle: 'Cliffside Gompas & High-Altitude River Gorges', category: 'Curated Journey', tone: '#25211C', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-gallery-1.jpg', title: 'Ladakhi Home Kitchens', subtitle: 'Warm hospitality and traditional Himalayan meals', category: 'Lived Experience', tone: '#28231E', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-gallery-2.jpg', title: 'High Mountain Silences', subtitle: 'Time and space to actually notice the land', category: 'Lived Experience', tone: '#202226', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-gallery-3.jpg', title: 'Monastery Conversations', subtitle: 'Encounters with caretakers and living Buddhist traditions', category: 'Lived Experience', tone: '#27221E', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-gallery-4.jpg', title: 'Unhurried Mountain Roads', subtitle: 'Pacing that respects acclimatisation and exploration', category: 'Lived Experience', tone: '#212325', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-gallery-5.jpg', title: 'Nomadic Changthang', subtitle: 'High-altitude plateaus and Changpa pastoral rhythms', category: 'Lived Experience', tone: '#1D2227', accent: '#E06338' },
  { path: 'public/images/tourin/tourin-gallery-6.jpg', title: 'Curated Boutique Stays', subtitle: 'Restored heritage properties and sustainable eco-lodges', category: 'Lived Experience', tone: '#26221F', accent: '#E06338' },

  // Army
  { path: 'public/images/army/army-hero.jpg', title: 'Selected Indian Army Projects', subtitle: 'Communication, storytelling & production across Army environments', category: 'Specialist Portfolio', tone: '#1F2126', accent: '#E06338' },
  { path: 'public/images/army/western-command-1.jpg', title: 'Western Command', subtitle: 'Investiture Ceremony Shoot (Feb 2026)', category: 'Shoot Direction', tone: '#212328', accent: '#E06338' },
  { path: 'public/images/army/western-command-2.jpg', title: 'Western Command', subtitle: 'Master Post-Production & Ceremonial Archive', category: 'Post-Production', tone: '#1F2125', accent: '#E06338' },
  { path: 'public/images/army/14corps-1.jpg', title: '14 Corps Headquarters', subtitle: 'Institutional Visual Communication & Films', category: 'Communication & Production', tone: '#202427', accent: '#E06338' },
  { path: 'public/images/army/14corps-2.jpg', title: '14 Corps Headquarters', subtitle: 'High-Altitude Filming & Sound Engineering', category: 'Communication & Production', tone: '#1D2226', accent: '#E06338' },
  { path: 'public/images/army/fire-fury-1.jpg', title: 'Fire & Fury Corps', subtitle: 'Selected Public Information & Publication Design', category: 'Corps Publications', tone: '#212226', accent: '#E06338' },
  { path: 'public/images/army/rezang-la-1.jpg', title: 'Rezang La War Memorial', subtitle: 'Coffee-Table Book Cover & Archival Restoration', category: 'Historical Commemoration', tone: '#26221E', accent: '#E06338' },
  { path: 'public/images/army/rezang-la-2.jpg', title: 'Rezang La War Memorial', subtitle: 'Topography Maps & Interior Spreads', category: 'Publication Design', tone: '#25211D', accent: '#E06338' },
  { path: 'public/images/army/69armoured-1.jpg', title: '69 Armoured Regiment', subtitle: 'Official Regimental Coffee-Table Book Design', category: 'Regimental Heritage', tone: '#27221E', accent: '#E06338' },
  { path: 'public/images/army/69armoured-2.jpg', title: '69 Armoured Regiment', subtitle: 'Interior Chronicles & Battle Milestone Layouts', category: 'Regimental Heritage', tone: '#24211D', accent: '#E06338' },
  { path: 'public/images/army/sampark-1.jpg', title: 'Operation Sampark', subtitle: 'Homestay Owner Hospitality & Hygiene Workshops', category: 'Border Capacity Building', tone: '#202520', accent: '#E06338' },
  { path: 'public/images/army/vibrant-villages-1.jpg', title: 'Vibrant Villages Storytelling', subtitle: 'Border Tourism Communication & Video Production', category: 'Storytelling & Video', tone: '#25231E', accent: '#E06338' },
];

function generateSvg({ title, subtitle, category, tone, accent }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
  <defs>
    <radialGradient id="bg-glow" cx="70%" cy="30%" r="80%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.18" />
      <stop offset="60%" stop-color="${tone}" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#111111" stop-opacity="1" />
    </radialGradient>
    <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.8" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0.1" />
    </linearGradient>
    <pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse">
      <circle cx="25" cy="25" r="0.5" fill="#FFFFFF" opacity="0.04" />
      <circle cx="75" cy="75" r="0.5" fill="#FFFFFF" opacity="0.04" />
      <circle cx="25" cy="75" r="0.5" fill="#FFFFFF" opacity="0.03" />
      <circle cx="75" cy="25" r="0.5" fill="#FFFFFF" opacity="0.03" />
    </pattern>
  </defs>

  <!-- Background -->
  <rect width="1200" height="800" fill="url(#bg-glow)" />
  <rect width="1200" height="800" fill="url(#grain)" />

  <!-- Subtle Editorial Frame with Warm Border -->
  <rect x="36" y="36" width="1128" height="728" fill="none" stroke="${accent}" stroke-opacity="0.25" stroke-width="1" />
  <circle cx="36" cy="36" r="3.5" fill="${accent}" opacity="0.6" />
  <circle cx="1164" cy="36" r="3.5" fill="${accent}" opacity="0.6" />
  <circle cx="36" cy="764" r="3.5" fill="${accent}" opacity="0.6" />
  <circle cx="1164" cy="764" r="3.5" fill="${accent}" opacity="0.6" />

  <!-- Top Header Metadata -->
  <text x="72" y="90" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12" font-weight="600" letter-spacing="3" fill="${accent}" text-transform="uppercase">ĀROHANA CONSULTANCY</text>
  <text x="1128" y="90" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="500" letter-spacing="2" fill="#E5E0D8" text-anchor="end" text-transform="uppercase">${category.toUpperCase()}</text>

  <line x1="72" y1="110" x2="1128" y2="110" stroke="url(#line-grad)" stroke-width="1" opacity="0.4" />

  <!-- Center Editorial Typography -->
  <g transform="translate(72, 420)">
    <!-- Small Category Pill -->
    <rect x="0" y="-85" width="230" height="28" rx="14" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-opacity="0.4" stroke-width="1" />
    <text x="115" y="-67" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1.5" fill="${accent}" text-anchor="middle" text-transform="uppercase">${category}</text>

    <!-- Main Title (White on dark montage) -->
    <text x="0" y="0" font-family="'Playfair Display', Georgia, serif" font-size="52" font-weight="500" fill="#FFFFFF" letter-spacing="-0.5">${title}</text>
    
    <!-- Subtitle -->
    <text x="0" y="52" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="20" font-weight="400" fill="#E5E0D8" letter-spacing="0.2">${subtitle}</text>

    <!-- Editorial note -->
    <text x="0" y="160" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12" font-weight="400" letter-spacing="1" fill="#9A9895" text-transform="uppercase">PROPRIETARY ASSET · REPLACED WITH APPROVED WORK AT LAUNCH</text>
  </g>

  <!-- Bottom Coordinates / Brand Stamp -->
  <line x1="72" y1="690" x2="1128" y2="690" stroke="#333333" stroke-width="1" />
  <text x="72" y="722" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="500" letter-spacing="1.5" fill="#9A9895">POSITIONING · STRATEGY · EXECUTION</text>
  <text x="1128" y="722" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="500" letter-spacing="1.5" fill="#9A9895" text-anchor="end">BYAROHANA.COM</text>
</svg>`;
}

for (const item of assets) {
  const fullPath = path.resolve(process.cwd(), item.path);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const svgContent = generateSvg(item);
  fs.writeFileSync(fullPath, svgContent, 'utf-8');
}

console.log(`Successfully generated ${assets.length} placeholder visual assets with updated terracotta palette.`);
