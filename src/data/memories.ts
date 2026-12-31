export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  dayLabel: string;
  note: string;
  focalX: string;
  layoutClass: string;
}

export const NIDHI_PHOTOS: readonly MemoryPhoto[] = [
  {
    id: 'effortless-grace',
    src: '/assets/aistudio/image_e629d5e6.png',
    alt: 'Portrait of Nidhi in a black embroidered outfit smiling softly',
    title: 'Effortless Grace',
    dayLabel: 'Favorite portrait',
    note: 'Quiet poise, warm eyes, and the kind of smile that makes the whole year feel softer.',
    focalX: '66%',
    layoutClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'wednesday-flower',
    src: '/assets/aistudio/image_999e4c46.png',
    alt: 'Nidhi smiling gently with a pink flower tucked in her hair',
    title: 'Wednesday Blossom',
    dayLabel: 'Wednesday',
    note: 'A little pink flower in your hair and my favorite midweek reminder of how lucky I am.',
    focalX: '69%',
    layoutClass: 'md:col-span-5 aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    id: 'monday-hearts',
    src: '/assets/aistudio/image_4a4272c6.png',
    alt: 'Nidhi wearing a dark heart-print outfit with a pink flower accent',
    title: 'Monday Daydream',
    dayLabel: 'Monday',
    note: 'Somehow you even turn ordinary Monday mornings into the best part of the week.',
    focalX: '66%',
    layoutClass: 'md:col-span-4 aspect-[16/10]',
  },
  {
    id: 'golden-evening',
    src: '/assets/aistudio/image_1f9cf13a.png',
    alt: 'Close portrait of Nidhi glowing in soft golden indoor light',
    title: 'Evening Glow',
    dayLabel: 'Golden hour',
    note: 'Every conversation with you feels just like this light — warm, calm, and unforgettable.',
    focalX: '74%',
    layoutClass: 'md:col-span-4 aspect-[16/10]',
  },
  {
    id: 'sunday-peace',
    src: '/assets/aistudio/image_c0b8468c.png',
    alt: 'Nidhi making a playful peace sign with a white flower in her hair',
    title: 'Sunday Peace',
    dayLabel: 'Sunday',
    note: 'Here is to a hundred more unhurried Sundays filled with laughter and gentle chaos.',
    focalX: '65%',
    layoutClass: 'md:col-span-4 aspect-[16/10]',
  },
];

export const LOVE_LETTER = {
  salutation: 'My dearest Nidhi,',
  dateLabel: 'December 31, 2026',
  opening:
    'As the final hours of this year slip quietly into midnight, the one thing I keep coming back to is how brightly you colored every single chapter of it.',
  paragraphs: [
    'You have a rare way of making ordinary days feel worth keeping. A quick smile on a Wednesday, a playful peace sign on a Sunday, the calm way your eyes light up when you are happy — somehow all those small moments became the memories I hold closest.',
    'Thank you for being so effortlessly yourself: gentle without ever losing your spark, thoughtful in ways you probably do not even notice, and warm enough to make every late-night talk feel like home.',
    'When the fireworks bloom across the sky tonight, my wish for you is simple. May this new year bring you soft mornings, proud milestones, loud laughter, peaceful sleep, and the certainty that you are deeply cherished in every season.',
    'I cannot wait to collect a whole new year of favorite photos, inside jokes, and midnight wishes right beside you.',
  ],
  closing: 'Happy New Year, always yours,',
  signature: 'With all my love',
  postscript:
    'P.S. Tap anywhere on the night sky whenever you want another firework just for you.',
};
