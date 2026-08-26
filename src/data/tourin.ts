export interface TourinGalleryImage {
  src: string;
  caption: string;
  category: 'People' | 'Local Interaction' | 'Stays' | 'Food' | 'Road Moments' | 'Landscapes' | 'Group Journey';
  alt: string;
}

export interface TourinExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  region: string;
  pacing: string;
  overview: string;
  highlights: string[];
  itineraryPhases: {
    phase: string;
    title: string;
    description: string;
  }[];
  image: string;
  sampleNotice: string;
}

export const TOURIN_CONTENT = {
  hero: {
    headline: 'Travel beyond the itinerary.',
    subheadlineLead: 'Some places are better experienced when you stop trying to see everything.',
    subheadlineBody:
      'Tourin creates experiential journeys for travellers who want more than a checklist of sights — beginning with Ladakh.',
    heroVisual: {
      image: '/images/tourin/tourin-hero.jpg',
      alt: 'Local human interaction and lived-in moments in Ladakh',
      caption: 'A lived-in moment in Ladakh: Experiencing a place beyond the checklist.',
    },
  },

  whyTourin: {
    title: 'Why Tourin',
    tag: 'A Different Realisation',
    paragraphs: [
      'Tourin came from a simple realisation: the Ladakh people experience and the Ladakh most itineraries sell are not always the same.',
      'There is the Ladakh of famous passes, lakes and photographs. And then there is the place behind them — its people, food, stories, homes, landscapes, silences and everyday life.',
      'Tourin was created to make space for the second one.',
      'Not by avoiding the places people want to see, but by changing the way the journey is experienced.',
    ],
  },

  whatWeBelieve: {
    title: 'What We Believe',
    tag: 'Core Belief',
    leadQuote: 'A good trip should leave you with more than photographs. It should give you a sense of where you were.',
    paragraphs: [
      'That can mean eating something you have never tried, spending time with a local family, understanding a tradition, staying somewhere connected to its surroundings, taking a slower route, or simply having enough time to notice the place instead of rushing through it.',
      'We are interested in travel that feels personal, considered and rooted — not travel that is simply packed with more stops.',
    ],
  },

  whyLadakh: {
    title: 'Why Ladakh',
    tag: 'Where We Begin',
    paragraphs: [
      'Ladakh is where Tourin begins because it is a place we know closely enough to design experiences around more than the obvious itinerary.',
      'The first journeys are built around exploration, culture, landscapes and meaningful encounters — with enough structure to make the trip comfortable and enough space for the unexpected.',
    ],
  },

  whoIsTourinFor: {
    title: 'Who is Tourin For?',
    tag: 'The Traveller',
    items: [
      'Travellers who are curious rather than purely checklist-driven.',
      'Explorers who want to understand a destination, not only photograph it.',
      'People who value local experiences and thoughtful pacing.',
      'Small groups, couples, families or individual travellers looking for a more personal journey.',
      'Travellers who want professional planning without feeling like they are being moved through a fixed tourist circuit.',
    ],
  },

  theExperience: {
    title: 'The Experience',
    tag: 'Thoughtful Design',
    paragraphs: [
      "Tourin's journeys can bring together carefully chosen stays, local experiences, food, culture, landscapes and the practical planning that makes travel work.",
      'The point is not to add experiences for the sake of adding them. Each element should have a reason to be there.',
    ],
  },

  proof: {
    title: 'Proof That The Idea Works',
    tag: 'Track Record',
    headline: '15+ separate bookings across solo travellers, small groups, and larger expeditions.',
    paragraphs: [
      'Tourin has already completed 15+ separate bookings, ranging from individual travellers and small groups to larger groups, including a 20-biker trip.',
      'These are early proof that there is an audience for the kind of travel Tourin is building.',
    ],
    gallery: [
      {
        src: '/images/tourin/tourin-hero.jpg',
        caption: 'People & Lived Moments: Unhurried morning conversations with local elders in Sham Valley.',
        category: 'People',
        alt: 'Local Ladakhi elder in traditional attire in village courtyard',
      },
      {
        src: '/images/tourin/tourin-gallery-1.jpg',
        caption: 'Local Interaction: Spending time with craftspeople and village custodians.',
        category: 'Local Interaction',
        alt: 'Cultural interaction with Ladakhi family',
      },
      {
        src: '/images/tourin/tourin-1.jpg',
        caption: 'Curated Stays: Heritage Ladakhi homes and boutique eco-lodges rooted in their setting.',
        category: 'Stays',
        alt: 'Traditional Ladakhi earthen architecture and boutique stay',
      },
      {
        src: '/images/tourin/tourin-gallery-2.jpg',
        caption: 'Food & Kitchens: Traditional Ladakhi buckwheat cuisine, butter tea and homegrown harvest.',
        category: 'Food',
        alt: 'Authentic Ladakhi traditional food and dining table',
      },
      {
        src: '/images/tourin/tourin-gallery-3.jpg',
        caption: 'Road Moments: Slower mountain routes with ample time to stop, breathe, and acclimatise.',
        category: 'Road Moments',
        alt: 'Scenic mountain road curving through Himalayan valleys in Ladakh',
      },
      {
        src: '/images/tourin/tourin-2.jpg',
        caption: 'Landscapes: Silent high plateaus and vast skies away from tourist choke points.',
        category: 'Landscapes',
        alt: 'Vast high-altitude lake and mountain landscape in Ladakh',
      },
      {
        src: '/images/tourin/tourin-3.jpg',
        caption: 'Group Expeditions: Tailored logistics for special-interest journeys, including a 20-biker ride.',
        category: 'Group Journey',
        alt: 'Tourin expedition group travellers traversing Ladakh',
      },
      {
        src: '/images/tourin/tourin-gallery-4.jpg',
        caption: 'Living Culture: Monastic quiet, prayer wheels, and centuries-old architectural frescoes.',
        category: 'Local Interaction',
        alt: 'Monastery prayer wheels and living heritage in Ladakh',
      },
    ] as TourinGalleryImage[],
  },

  fromArohanaToTourin: {
    title: 'From Ārohana to Tourin',
    tag: 'The Venture',
    paragraphs: [
      'Tourin is an extension of the same instinct that sits behind Ārohana: create something with a clear point of view rather than simply offering what everyone else offers.',
      'Ārohana builds brands and businesses. Tourin applies that thinking to travel — turning a destination into an experience people can connect with.',
    ],
  },

  theNextChapter: {
    title: 'The Next Chapter',
    tag: 'Looking Ahead',
    headline: 'Ladakh is the beginning, not the boundary.',
    paragraphs: [
      'Ladakh is the beginning, not the boundary.',
      'As Tourin grows, the intention is to take the same approach to other destinations — places with enough character, culture and story to create journeys worth remembering.',
    ],
  },

  closing: {
    headline: 'Come travel differently.',
    subheadline: 'Explore our Ladakh journeys.',
    primaryCta: {
      text: 'VIEW LADAKH EXPERIENCES',
      href: '#experiences',
    },
    secondaryCta: {
      text: 'TALK TO US ABOUT A JOURNEY',
      href: '/contact',
    },
  },

  experiences: [
    {
      id: 'slower-nubra-sham',
      title: 'The Slower Valley: Sham & Nubra Beyond Dunes',
      subtitle: '7 Days · Cultural Immersion, Apricot Orchards & High Passes',
      region: 'Sham Valley & Nubra (Turtuk / Hunder)',
      pacing: 'Unhurried · Gentle Acclimatisation',
      overview:
        'A journey designed around gentle acclimatisation in lower Ladakh, moving through centuries-old apricot villages, historic monasteries, and the remote Balti culture of Turtuk.',
      highlights: [
        'Stays in traditional heritage homestays and riverside boutique eco-lodges',
        'Private walking exploration of ancient irrigation channels and monastery archives',
        'Culinary sessions with Ladakhi home cooks in Alchi and Turtuk',
        'Scenic crossings of Khardung La with ample rest and acclimatisation stops',
      ],
      itineraryPhases: [
        { phase: 'Days 1–2', title: 'Arrival in Leh & Lower Indus', description: 'Rest, gentle old town walk, and gradual acclimatisation.' },
        { phase: 'Days 3–4', title: 'Sham Valley Orchards', description: 'Homestays in Alchi, village heritage trails, and rock-carved monasteries.' },
        { phase: 'Days 5–7', title: 'Across Khardung La to Turtuk', description: 'Crossing to Nubra, staying with Balti custodians in Turtuk.' },
      ],
      image: '/images/tourin/tourin-1.jpg',
      sampleNotice:
        'Sample journey framework. Every Tourin journey is individually paced and customized around your dates and preferences.',
    },
    {
      id: 'changthang-high-lakes',
      title: 'Silent Frontiers: Pangong & Changthang Nomads',
      subtitle: '8 Days · High Plateau, Nomadic Encampments & Starlit Skies',
      region: 'Changthang Plateau, Pangong Tso & Hanle',
      pacing: 'High-Altitude · Deep Wilderness',
      overview:
        'Venturing into the vast, silent high-altitude plateaus of Eastern Ladakh. Experience the raw beauty of Pangong Tso away from crowded banks, observe Changpa nomadic pastoral life, and stargaze in the dark-sky sanctuary of Hanle.',
      highlights: [
        'Secluded camping on private lakeside meadows away from tourist crowds',
        'Interactions with Changpa Pashmina goat herders on the high plains',
        'Night-sky astronomy sessions at the Hanle Dark Sky Reserve',
        'Cross-country drives through dramatic, windswept geological landscapes',
      ],
      itineraryPhases: [
        { phase: 'Days 1–3', title: 'Leh Acclimatisation & Indus Valley', description: 'Calibrated ascent, monastery libraries, and medical briefing.' },
        { phase: 'Days 4–5', title: 'Hanle Dark Sky Reserve', description: 'Stargazing at the high-altitude astronomical sanctuary at 14,764 ft.' },
        { phase: 'Days 6–8', title: 'Pangong Tso & Changpa Plains', description: 'High-altitude turquoise lake and nomadic pastoral encounters.' },
      ],
      image: '/images/tourin/tourin-2.jpg',
      sampleNotice:
        'Sample journey framework. Subject to seasonal pass clearance and inner-line permits managed end-to-end by Tourin.',
    },
    {
      id: 'zanskar-traverse',
      title: 'The Ancient Kingdom: Zanskar Cultural Traverse',
      subtitle: '9 Days · Cliffside Monasteries, Remote Gorges & Living Faith',
      region: 'Zanskar Valley, Padum & Suru Valley',
      pacing: 'Adventurous · Expedition Scale',
      overview:
        'An extraordinary journey into Ladakh’s most secluded valley. Traverse the shadow of Nun-Kun peaks, witness ancient cave monasteries carved directly into sheer cliff faces, and experience ancient Buddhist rituals.',
      highlights: [
        'Visits to the sheer cliffside Phugtal Gompa and historic Karsha Monastery',
        'Dramatic views of the twin glaciers of Nun and Kun',
        'Stays in family-run Zanskari guest lodges with warm mountain hospitality',
        'Off-the-beaten-path photographic routes through untamed river gorges',
      ],
      itineraryPhases: [
        { phase: 'Days 1–2', title: 'Suru Valley & Nun-Kun View', description: 'Journeying through green valleys into high glacial territory.' },
        { phase: 'Days 3–6', title: 'Heart of Zanskar & Phugtal', description: 'Hike to the cliff-embedded cave monastery of Phugtal.' },
        { phase: 'Days 7–9', title: 'Padum & High Passes Return', description: 'Ancient fortress ruins, local meals, and return traverse.' },
      ],
      image: '/images/tourin/tourin-3.jpg',
      sampleNotice:
        'Sample expedition itinerary. Recommended for travellers comfortable with adventurous road travel and high-altitude mountain pacing.',
    },
  ] as TourinExperienceItem[],
};
