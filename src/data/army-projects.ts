export interface ArmyVisualItem {
  image: string;
  caption: string;
  alt?: string;
}

export interface ArmyEngagementItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  visuals?: ArmyVisualItem[];
  linkToCaseStudy?: string;
  linkText?: string;
  isTextOnly?: boolean;
  disclosureNote?: string;
  factualNote?: string;
}

export interface ArmySectionItem {
  id: string;
  sectionNumber: string;
  organization: string;
  designationNote?: string;
  description?: string;
  engagements: ArmyEngagementItem[];
}

export const ARMY_PAGE_CONTENT = {
  hero: {
    title: 'Selected Indian Army Projects',
    subheadline: 'Communication, storytelling, design and production across different Army environments.',
    editorialIntro:
      'From ceremonial documentations and corps headquarters productions to historical publications and border community initiatives, Ārohana delivers specialised communication, visual design, and video production tailored to rigorous military and institutional environments.',
    heroVisual: {
      image: '/images/army/army-hero.jpg',
      caption: 'On-ground production and institutional communication across high-altitude and defence environments.',
      alt: 'Ārohana Indian Army project production on-ground',
    },
  },

  sections: [
    // 1. WESTERN COMMAND
    {
      id: 'western-command',
      sectionNumber: '01',
      organization: 'Western Command',
      description: '',
      engagements: [
        {
          id: 'western-command-investiture',
          title: 'Investiture Ceremony',
          subtitle: 'Western Command',
          description:
            'Ārohana handled the shoot and post-production for the Western Command Investiture Ceremony in February 2026.',
          tags: ['Shoot', 'Production', 'Post-production'],
          visuals: [
            {
              image: '/images/army/western-command-1.jpg',
              caption: 'Ceremony still: Honors and awards presentation documentation at Western Command.',
              alt: 'Western Command Investiture Ceremony still',
            },
            {
              image: '/images/army/western-command-2.jpg',
              caption: 'Production still: Post-production editing, ceremonial sound choreography and master film.',
              alt: 'Western Command production and editing still',
            },
          ],
        },
      ],
    },

    // 2. 14 CORPS HEADQUARTERS
    {
      id: '14-corps-hq',
      sectionNumber: '02',
      organization: '14 Corps Headquarters',
      description: '',
      engagements: [
        {
          id: '14-corps-communication',
          title: 'Communication & Production',
          subtitle: '14 Corps Headquarters',
          description:
            'Ārohana has undertaken communication, design and video-production work for 14 Corps Headquarters, including visual communication and films developed through scripting, voice-over, editing and sound.',
          tags: ['Visual Communication', 'Video Production', 'Scripting & Sound'],
          visuals: [
            {
              image: '/images/army/14corps-1.jpg',
              caption: 'Visual communication: Institutional storytelling and graphic asset design.',
              alt: '14 Corps Headquarters visual communication',
            },
            {
              image: '/images/army/14corps-2.jpg',
              caption: 'Video still: High-altitude filming, professional narration, and master audio-visual editing.',
              alt: '14 Corps video production still',
            },
          ],
        },
      ],
    },

    // 3. FIRE & FURY CORPS (Single consolidated section containing all 5 engagements)
    {
      id: 'fire-and-fury-corps',
      sectionNumber: '03',
      organization: 'Fire & Fury Corps',
      designationNote: 'Fire & Fury Corps is the designation associated with XIV Corps.',
      description:
        'Fire & Fury Corps is the designation associated with XIV Corps. Ārohana has undertaken project work associated with Fire & Fury across communication, publications, video and community-facing initiatives.',
      engagements: [
        {
          id: 'rezang-la-memorial',
          title: 'Rezang La War Memorial',
          subtitle: 'Coffee-Table Book & Visual Communication',
          description:
            'Coffee-table book design and visual communication for the Rezang La War Memorial.',
          tags: ['Publication Design', 'Coffee-Table Book', 'Visual Communication'],
          visuals: [
            {
              image: '/images/army/rezang-la-1.jpg',
              caption: 'Cover: Hardbound commemorative publication for Rezang La War Memorial.',
              alt: 'Rezang La War Memorial coffee table book cover',
            },
            {
              image: '/images/army/rezang-la-2.jpg',
              caption: 'Interior spread: Archival curation, historical records, and battlefield chronicle layout.',
              alt: 'Rezang La book interior spread',
            },
          ],
        },
        {
          id: '69-armoured-regiment',
          title: '69 Armoured Regiment',
          subtitle: 'Coffee-Table Book & Visual Communication',
          description:
            'Coffee-table book design and visual communication for 69 Armoured Regiment.',
          tags: ['Publication Design', 'Regimental History', 'Visual Communication'],
          visuals: [
            {
              image: '/images/army/69armoured-1.jpg',
              caption: 'Cover: Heritage coffee-table volume for 69 Armoured Regiment.',
              alt: '69 Armoured Regiment coffee table book cover',
            },
            {
              image: '/images/army/69armoured-2.jpg',
              caption: 'Interior spread: Regimental heritage, chronicles, and armored vehicle photography.',
              alt: '69 Armoured Regiment interior spread',
            },
          ],
        },
        {
          id: 'she-initiative',
          title: 'SHE — Sustainable Health Empowerment',
          subtitle: 'Community Health & Operation Sadbhavana Alignment',
          description:
            'A health and hygiene initiative developed in alignment with the objectives of Operation Sadbhavana and implemented across eight remote villages. Ārohana developed the initiative’s name and identity and worked across its communication and documentary content.',
          tags: ['Operation Sadbhavana', 'Brand Identity', 'Documentary Film'],
          linkToCaseStudy: '/work/she',
          linkText: 'View the SHE case study →',
          visuals: [
            {
              image: '/images/case-studies/she-hero.jpg',
              caption: 'SHE initiative: On-ground health workshops and hygiene education modules in remote Ladakh villages.',
              alt: 'SHE Sustainable Health Empowerment workshop in Ladakh',
            },
          ],
        },
        {
          id: 'operation-sampark',
          title: 'Operation Sampark',
          subtitle: 'Border Homestay Hospitality & Training',
          description:
            'Ārohana worked with homestay owners in border communities on practical hospitality, hygiene and guest relations. The engagement also included training material and a supporting video produced for Fire & Fury’s social media.',
          tags: ['Hospitality Training', 'Border Communities', 'Social Video'],
          visuals: [
            {
              image: '/images/army/sampark-1.jpg',
              caption: 'On-ground training: Practical hospitality and guest relations workshop with border homestay hosts.',
              alt: 'Operation Sampark training workshop with border homestay owners',
            },
          ],
        },
        {
          id: 'vibrant-villages',
          title: 'Vibrant Villages Programme & Border Tourism',
          subtitle: 'Government of India Programme Storytelling & Video',
          description:
            'Ārohana contributed communication and video work connected with the Vibrant Villages Programme and border-tourism initiatives in Ladakh, including scripting, voice-over and production.',
          tags: ['Border Tourism', 'Scripting & Voice-over', 'Video Production'],
          factualNote:
            'The Vibrant Villages Programme is a Centrally Sponsored Scheme of the Government of India covering selected northern border villages. Ārohana’s contribution encompassed communication and video storytelling connected with these initiatives.',
          visuals: [
            {
              image: '/images/army/vibrant-villages-1.jpg',
              caption: 'Border tourism storytelling: Showcasing village community life, cultural landscapes, and sustainable local enterprise.',
              alt: 'Vibrant Villages Programme border tourism storytelling in Ladakh',
            },
          ],
        },
      ],
    },

    // 4. 12 RASHTRIYA RIFLES / DELTA FORCE (Text-only mention)
    {
      id: '12-rashtriya-rifles',
      sectionNumber: '04',
      organization: '12 Rashtriya Rifles / Delta Force',
      description: '',
      engagements: [
        {
          id: '12-rr-selected-work',
          title: 'Selected Project Work',
          subtitle: '12 Rashtriya Rifles / Delta Force',
          description:
            'Ārohana has also undertaken project work associated with 12 Rashtriya Rifles under Delta Force.',
          tags: ['Operational Communication', 'Confidential Brief'],
          isTextOnly: true,
          disclosureNote:
            'Confidential Project: No project details are to be published. Text-only mention under standard information security and clearance protocols.',
        },
      ],
    },
  ] as ArmySectionItem[],

  theWork: {
    title: 'The Work',
    tag: 'Consolidated Capabilities',
    statement:
      'Across these engagements, Ārohana has contributed across communication, visual design, publication design, storytelling, documentary and video production, scripting, voice-over, editing, sound and on-ground execution.',
  },

  closing: {
    line1: 'Different environments. Different audiences. Different briefs.',
    line2: 'The work changes with the context. The standard of thinking and execution does not.',
  },
};
