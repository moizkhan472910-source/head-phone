import { HeadphoneFact } from '../types/blog';

export const HEADPHONE_FACTS: HeadphoneFact[] = [
  {
    id: 'fact-1910',
    number: '1910',
    metricLabel: 'First Modern Pair',
    title: 'Hand-Built at a Kitchen Table',
    detail:
      'Electrical engineer Nathaniel Baldwin assembled the first practical dual-earcup headphones in 1910 for radio operators, using two small receivers linked by a flexible headband.',
    relatedArticleSlug: 'history-of-headphones',
  },
  {
    id: 'fact-human-hearing',
    number: '20–20,000',
    metricLabel: 'Hertz (Hz)',
    title: 'The Human Audible Spectrum',
    detail:
      'Healthy young human ears detect air pressure oscillations roughly between 20 Hz deep bass and 20,000 Hz upper treble—a ten-octave span that guides headphone frequency response targets.',
    relatedArticleSlug: 'understanding-frequencies',
  },
  {
    id: 'fact-anc-1950s',
    number: '1950s',
    metricLabel: 'ANC Origins',
    title: 'Born in Aviation Cockpits',
    detail:
      'Dr. Lawrence Fogel patented active noise cancellation in the 1950s to protect helicopter and aircraft pilots from low-frequency engine roar using phase-inverted sound waves.',
    relatedArticleSlug: 'active-noise-cancellation-anc',
  },
  {
    id: 'fact-planar-diaphragm',
    number: '1–2 µm',
    metricLabel: 'Film Thickness',
    title: 'Thinner Than a Human Hair',
    detail:
      'Planar magnetic and electrostatic headphone diaphragms use polymer films measured in single-digit microns—far lighter than a typical 70-micron human hair—for rapid transient response.',
    relatedArticleSlug: 'headphone-drivers',
  },
  {
    id: 'fact-binaural',
    number: '1881',
    metricLabel: 'Early Stereo',
    title: 'Live Opera Over Telephone Lines',
    detail:
      'Clément Ader’s 1881 Théâtrophone used twin earpieces wired to separate stage microphones in Paris, giving listeners the earliest documented stereo spatial illusion.',
    relatedArticleSlug: 'difference-between-mono-and-stereo-sound',
  },
  {
    id: 'fact-db-scale',
    number: '85 dBA',
    metricLabel: 'Safe Threshold',
    title: 'Logarithmic Sound Pressure',
    detail:
      'Decibels follow a logarithmic scale: every 3 dB increase doubles acoustic energy, meaning keeping volume at or below 85 dBA protects delicate inner-ear hair cells during long sessions.',
    relatedArticleSlug: 'what-is-sensitivity',
  },
];
