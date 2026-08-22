import { TourinExperience } from '@/types';

export const TOURIN_PHILOSOPHY = {
  heroHeadline: 'Travel beyond the itinerary.',
  heroSubheadline:
    'Some places are better experienced when you stop trying to see everything. Tourin creates thoughtful, experiential journeys for travellers who want more than a checklist of sights — beginning with Ladakh.',
  whyTourinHeadline: 'The Ladakh you experience vs. the Ladakh itineraries sell.',
  whyTourinBody:
    'The Ladakh people experience and the Ladakh many standard commercial itineraries sell are rarely the same. Most tourist circuits rush from landmark to landmark through hurried windshield views. Tourin focuses on the people, food, stories, homes, landscapes, mountain silences, and the rhythm of everyday life that sits quietly behind the famous places.',
  whatWeBelieve:
    'A good journey should leave travellers with far more than photographs. It should create a profound sense of where they were — through shared meals with local families, living traditions, thoughtfully connected boutique stays, slower road routes, and enough unhurried time to genuinely notice the place.',
  whyLadakh:
    'Ladakh is where Tourin begins because Ārohana knows it closely from years of on-ground project work, film production, and community initiatives. We know the high-altitude terrain intimately enough to design experiences far beyond the obvious tourist circuit — balancing exploration, deep cultural encounters, and uncompromised comfort with space for the unexpected.',
  whoItIsFor: [
    'Curious rather than checklist-driven travellers who seek understanding, not just photo backdrops.',
    'Travellers who value local culinary traditions, regional architecture, and thoughtful pacing over frantic schedules.',
    'Couples, multi-generational families, and small private groups wanting a bespoke, highly personal journey.',
    'Individual explorers wanting rigorous safety and professional logistics without being locked into rigid bus tours.',
  ],
  theExperience: [
    {
      title: 'Curated Mountain Stays',
      description:
        'From restored heritage Ladakhi homes and sustainable eco-lodges to high-altitude luxury camps chosen for character, warmth, and location.',
    },
    {
      title: 'Local Kitchens & Culinary Culture',
      description:
        'Authentic meals prepared with seasonal Himalayan produce, traditional buckwheat dishes, butter tea rituals, and private farm-to-table dining.',
    },
    {
      title: 'Living Traditions & Village Encounters',
      description:
        'Meaningful conversations with local craftspeople, monastery caretakers, apricot orchard farmers, and community leaders.',
    },
    {
      title: 'High-Altitude Safety & Acclimatisation',
      description:
        'Carefully calibrated elevation pacing, medical-grade oxygen support, seasoned local mountain drivers, and 24/7 on-ground logistics.',
    },
  ],
  proofText:
    '15+ separate curated journeys conducted to date — ranging from bespoke solo explorer itineraries and multi-generational family journeys to a custom 20-biker Himalayan expedition.',
  fromArohanaToTourin:
    'Tourin extends the exact same instinct as Ārohana: create something with a clear, honest point of view rather than duplicating what the market already offers. Where Ārohana builds brands and businesses with strategic clarity, Tourin applies that same rigorous thinking and on-ground depth to the art of travel.',
  theNextChapter:
    'Ladakh is the beginning, not the boundary. The Tourin approach will gradually expand to other unique regions with distinctive character, living heritage, and untold stories.',
};

export const TOURIN_EXPERIENCES: TourinExperience[] = [
  {
    id: 'slower-nubra-sham',
    title: 'The Slower Valley: Sham & Nubra Beyond Dunes',
    subtitle: '7 Days · Cultural Immersion, Apricot Orchards & High Passes',
    region: 'Sham Valley & Nubra (Turtuk / Hunder)',
    pacing: 'Unhurried · Moderate Altitude',
    description:
      'A journey designed around gentle acclimatisation in lower Ladakh, moving through centuries-old apricot villages, historic monasteries, and the remote Balti culture of Turtuk.',
    highlights: [
      'Stays in traditional heritage homestays and riverside luxury camps',
      'Private walking exploration of ancient irrigation channels and monastery libraries',
      'Culinary sessions with Ladakhi home cooks in Alchi and Turtuk',
      'Scenic crossings of Khardung La with ample rest and acclimatisation stops',
    ],
    image: '/images/tourin/tourin-1.jpg',
    sampleNotice:
      'Sample journey framework. Every Tourin itinerary is individually customized and paced for your group’s travel dates and physical preferences.',
  },
  {
    id: 'changthang-high-lakes',
    title: 'Silent Frontiers: Pangong & Changthang Nomads',
    subtitle: '8 Days · High Plateau, Nomadic Encampments & Starlit Skies',
    region: 'Changthang Plateau, Pangong Tso & Hanle',
    pacing: 'High-Altitude · Deep Exploration',
    description:
      'Venturing into the vast, silent high-altitude plateaus of Eastern Ladakh. Experience the raw beauty of Pangong Tso away from crowded banks, observe Changpa nomadic pastoral life, and stargaze in the dark-sky sanctuary of Hanle.',
    highlights: [
      'Secluded camping on private lakeside meadows',
      'Interactions with Changpa Pashmina goat herders on the high plains',
      'Night-sky astronomy sessions at the Hanle Dark Sky Reserve',
      'Cross-country drives through dramatic, windswept geological landscapes',
    ],
    image: '/images/tourin/tourin-2.jpg',
    sampleNotice:
      'Sample journey framework. Subject to seasonal pass openings, inner-line permit clearances, and medical acclimatisation guidelines.',
  },
  {
    id: 'zanskar-traverse',
    title: 'The Ancient Kingdom: Zanskar Cultural Traverse',
    subtitle: '9 Days · Cliffside Monasteries, Remote Gorges & Living Faith',
    region: 'Zanskar Valley, Padum & Suru Valley',
    pacing: 'Adventurous · Expedition Scale',
    description:
      'An extraordinary expedition into Ladakh’s most secluded valley. Traverse the shadow of Nun-Kun peaks, witness ancient cave monasteries carved directly into sheer cliff faces, and experience ancient Buddhist rituals.',
    highlights: [
      'Visits to the sheer cliffside Phugtal Gompa and historic Karsha Monastery',
      'Dramatic views of the twin glaciers of Nun and Kun',
      'Stays in family-run Zanskari guest lodges with warm mountain hospitality',
      'Off-the-beaten-path photographic routes through untamed river gorges',
    ],
    image: '/images/tourin/tourin-3.jpg',
    sampleNotice:
      'Sample expedition itinerary. Involves rugged mountain terrain, recommended for travellers comfortable with adventurous road travel.',
  },
];
