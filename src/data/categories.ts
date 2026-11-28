import { CategoryInfo } from '../types/blog';

export const IMAGES = {
  hero: '/src/assets/images/hero_studio_headphones_1795668579137.jpg',
  types: '/src/assets/images/category_types_headphones_1795668579669.jpg',
  tech: '/src/assets/images/category_tech_anc_drivers_1795668580787.jpg',
  guides: '/src/assets/images/category_guides_care_1795668580503.jpg',
  history: '/src/assets/images/category_history_sound_1795668581062.jpg',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'types-of-headphones',
    name: 'Types of Headphones',
    shortName: 'Types',
    description:
      'Compare form factors, acoustic enclosures, and transducer styles from open-back studio monitors to bone conduction frames.',
    longDescription:
      'Every headphone design balances acoustic isolation, comfort, portability, and soundstage differently. Explore how circumaural over-ear, supra-aural on-ear, in-ear, open-back, closed-back, wireless, wired, gaming, studio, and bone conduction architectures work.',
    image: IMAGES.types,
    imageAlt:
      'Overhead studio view comparing open-back over-ear headphones, wireless on-ear headphones, and wired in-ear monitors on dark slate',
  },
  {
    slug: 'headphone-technology',
    name: 'Headphone Technology',
    shortName: 'Technology',
    description:
      'Deep dives into active noise cancellation, dynamic and planar drivers, wireless Bluetooth protocols, codecs, and spatial audio.',
    longDescription:
      'Modern personal audio blends precision electro-acoustics with real-time digital signal processing. Learn the engineering behind noise cancellation microphones, wireless transmission codecs, Hi-Fi architectures, and transducer physics.',
    image: IMAGES.tech,
    imageAlt:
      'Macro cutaway view of a headphone acoustic driver showing translucent diaphragm, copper voice coil, and housing baffle',
  },
  {
    slug: 'headphone-features',
    name: 'Headphone Features',
    shortName: 'Features',
    description:
      'Understand what shapes daily listening: sound quality, bass and treble balance, battery endurance, microphones, comfort, and ingress ratings.',
    longDescription:
      'Beyond the driver inside the earcup, everyday usability depends on ergonomics, battery chemistry, microphone beamforming, touch and physical controls, multipoint connectivity, and moisture protection standards.',
    image: IMAGES.hero,
    imageAlt:
      'Matte black reference headphones resting on brushed anodized aluminum with subtle blue studio rim light',
  },
  {
    slug: 'headphone-guides',
    name: 'Headphone Guides',
    shortName: 'Guides',
    description:
      'Step-by-step manuals on how headphones work, reading specification sheets, cleaning earpads, protecting batteries, and solving faults.',
    longDescription:
      'Practical, non-commercial reference guides built to help listeners interpret technical specifications, maintain hygiene and cable longevity, preserve lithium-ion cells, and diagnose common audio issues.',
    image: IMAGES.guides,
    imageAlt:
      'Matte black headphones arranged with a braided audio cable, microfiber cleaning cloth, and woven travel case on light stone',
  },
  {
    slug: 'educational-articles',
    name: 'Educational Articles',
    shortName: 'Education',
    description:
      'Foundational lessons covering the history of headphones, acoustic physics, frequencies, impedance, sensitivity, and stereo imaging.',
    longDescription:
      'Master the physics and history of personal listening. From Nathaniel Baldwin’s 1910 headset to modern electrostatics, explore how air pressure waves, electrical impedance, sensitivity curves, and binaural perception create sound.',
    image: IMAGES.history,
    imageAlt:
      'Vintage 1970s brushed steel studio headphones placed beside modern planar magnetic headphones on a dark studio console',
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
