/**
 * Single source of truth for design list. No MDX — safe to import from list page.
 * Full data (with MDX) lives in design-data-with-mdx.tsx and is imported only by the [id] page.
 */

import type { ReactNode } from 'react';

export type DesignCategory = 'Outerwear' | 'Shirts' | 'Stickers';

export interface DesignSummary {
  id: string;
  name: string;
  category: DesignCategory;
  /** Complete-design image used on the gallery; detail photo order stays unchanged. */
  previewImage?: string;
  /** Optional narrative cover, separate from the ordered carousel photos. */
  coverImage?: string;
  imgs: string[];
  /** Scripture reference or short theme used in design summaries. */
  verse: string;
  /** Available colorways (e.g. "Cream", "Black, Cream"). Optional for stickers. */
  colorway?: string;
  /** Optional design-specific garment specifications. */
  specs?: { label: string; value: string }[];
  /** Currently shoppable on /shop. Drives the "Shop the drop" CTA on the detail page. */
  isCurrent?: boolean;
}

export interface DesignInfo extends DesignSummary {
  description: ReactNode;
}

/** Single source: id, name, imgs, verse for each design. */
export const designList: DesignSummary[] = [
  {
    id: 'heirs',
    name: 'HEIRS Zip-Up',
    category: 'Outerwear',
    previewImage: '/images/home/heirs/heirs-3.webp',
    coverImage: '/images/home/heirs/heirs-cover.webp',
    verse: 'Heirs with Christ',
    colorway: 'Flower Gray',
    imgs: [
      '/images/home/heirs/heirs-1.webp',
      '/images/home/heirs/heirs-2.webp',
      '/images/home/heirs/heirs-3.webp',
      '/images/home/heirs/heirs-4.webp',
    ],
    specs: [
      {
        label: 'Scripture',
        value: [
          '1 John 3:1',
          'Titus 3:5–7',
          'Ephesians 1:13–14',
          'Galatians 4:6–7',
          'Galatians 3:29',
          'Romans 8:16–17',
          '2 Corinthians 6:18',
          'Isaiah 64:8',
        ].join('; '),
      },
      { label: 'Composition', value: 'Essential heavyweight cotton' },
      { label: 'Weight', value: '400 GSM' },
      { label: 'Colorway', value: 'Flower Gray' },
    ],
  },
  {
    id: 'born-again',
    category: 'Outerwear',
    previewImage: '/images/designs/born-again-preview.jpg',
    name: 'Born Again Hoodie',
    verse: 'John 3:3',
    imgs: [
      '/images/designs/born-again-1.jpg',
      '/images/designs/born-again-2.jpg',
      '/images/designs/born-again-3.jpg',
      '/images/designs/born-again-4.jpg',
      '/images/designs/born-again-5.jpg',
      '/images/designs/born-again-6.jpg',
      '/images/designs/born-again-7.jpg',
      '/images/designs/born-again-8.jpg',
    ],
    colorway: 'Burgundy',
    specs: [
      { label: 'Verse', value: 'John 3:3' },
      { label: 'Composition', value: 'Essential heavyweight cotton' },
      { label: 'Weight', value: '430 GSM' },
      { label: 'Colorway', value: 'Burgundy' },
    ],
  },
  {
    id: 'god-is-love',
    category: 'Shirts',
    previewImage: '/images/designs/god-is-love-preview.jpg',
    name: 'God is Love T-Shirt',
    verse: '1 John 4:8',
    imgs: [
      '/images/designs/god-is-love-4.jpg',
      '/images/designs/god-love-2.jpg',
      '/images/designs/IG2.1.jpg',
    ],
    colorway: 'Cream',
  },
  {
    id: 'lux-aeterna',
    category: 'Outerwear',
    previewImage: '/images/designs/lux-aeterna-preview.jpg',
    name: 'Lux Aeterna Crewneck',
    verse: 'Isaiah 60:19-21',
    imgs: [
      '/images/designs/lux-aeterna-7.jpg',
      '/images/designs/lux-aeterna-6.jpg',
      '/images/designs/lux-aeterna-2.jpg',
      '/images/designs/lux-aeterna-3.jpg',
      '/images/designs/lux-aeterna-1.jpg',
      '/images/designs/lux-aeterna-4.jpg',
      '/images/designs/lux-aeterna-5.jpg',
    ],
    colorway: 'Gray',
  },
  {
    id: 'the-calling',
    category: 'Shirts',
    previewImage: '/images/designs/the-calling-preview.jpg',
    name: 'The Calling T-Shirt',
    verse: 'Ephesians 4:1-3',
    imgs: [
      '/images/designs/the-calling-1.jpg',
      '/images/designs/the-calling-2.jpg',
      '/images/designs/the-calling-3.jpg',
      '/images/designs/the-calling-4.jpg',
      '/images/designs/the-calling-5.jpg',
      '/images/designs/the-calling-6.jpg',
      '/images/designs/the-calling-7.jpg',
      '/images/designs/the-calling-8.jpg',
    ],
    colorway: 'Washed Black',
  },
  {
    id: 'tobwy',
    category: 'Shirts',
    previewImage: '/images/designs/to-be-with-you-preview.jpg',
    name: 'To Be With You T-Shirt',
    verse: 'John 15:5-7',
    imgs: [
      '/images/designs/2bwy-3.jpg',
      '/images/designs/2bwy-2.jpg',
      '/images/designs/2bwy-1.jpg',
    ],
    colorway: 'Washed Gray',
  },
  {
    id: 'surpassing-worth',
    category: 'Outerwear',
    previewImage: '/images/designs/surpassing-worth-preview.webp',
    name: 'Surpassing Worth Hoodie',
    verse: 'Philippians 3:8',
    imgs: [
      '/images/designs/surpassing-worth-1.jpg',
      '/images/designs/surpassing-worth-2.jpg',
      '/images/designs/surpassing-worth-3.jpg',
      '/images/designs/surpassing-worth-4.jpg',
    ],
    colorway: 'Navy Blue',
  },
  {
    id: 'justified',
    category: 'Outerwear',
    previewImage: '/images/home/currentdrop2.jpg',
    name: 'Justified Hoodie',
    verse: 'Romans 3:24-26',
    imgs: [
      '/images/home/currentdrop.jpg',
      '/images/home/currentdrop2.jpg',
      '/images/home/currentdrop3.jpg',
      '/images/designs/justified-1.jpg',
      '/images/designs/justified-2.jpg',
      '/images/designs/justified-3.jpg',
    ],
    colorway: 'Black',
  },
  {
    id: 'trust',
    category: 'Shirts',
    previewImage: '/images/designs/flowers-2.jpg',
    name: 'Trust T-Shirt',
    verse: 'Matthew 6:25-33',
    imgs: [
      '/images/designs/flowers-1.jpg',
      '/images/designs/flowers-2.jpg',
      '/images/designs/flowers-3.jpg',
    ],
    colorway: 'White/Red',
  },
  {
    id: 'salvation',
    category: 'Outerwear',
    previewImage: '/images/designs/salvation-1.jpg',
    name: 'Salvation Crewneck',
    verse: 'Romans 5:6-11',
    imgs: [
      '/images/designs/salvation-1.jpg',
      '/images/designs/salvation-2.jpg',
      '/images/designs/salvation-3.jpg',
    ],
    colorway: 'Dark Gray',
  },
  {
    id: 'confidence',
    category: 'Shirts',
    previewImage: '/images/designs/confidence-2.jpg',
    name: 'Confidence T-Shirt',
    verse: 'Psalm 139:14',
    imgs: [
      '/images/designs/confidence-2.jpg',
      '/images/designs/confidence-1.jpg',
    ],
    colorway: 'White/Red',
  },
  {
    id: 'fullness',
    category: 'Outerwear',
    previewImage: '/images/designs/fullness-3.jpg',
    name: 'Fullness Hoodie',
    verse: 'Psalm 16:11',
    imgs: [
      '/images/designs/fullness-2.jpg',
      '/images/designs/fullness-1.jpg',
      '/images/designs/fullness-3.jpg',
    ],
    colorway: 'Light Blue and Cream',
  },
  {
    id: 'redeemed',
    category: 'Outerwear',
    previewImage: '/images/designs/redeemed-3.jpg',
    name: 'Redeemed Hoodie',
    verse: 'Luke 1:78-79',
    imgs: [
      '/images/designs/redeemed-1.jpg',
      '/images/designs/redeemed-2.jpg',
      '/images/designs/redeemed-3.jpg',
    ],
    colorway: 'Black and Military Green',
  },
  {
    id: 'abide',
    category: 'Outerwear',
    previewImage: '/images/designs/abide-2.jpg',
    name: 'Abide Hoodie',
    verse: 'Psalm 91:1-2',
    imgs: [
      '/images/designs/abide-1.jpg',
      '/images/designs/abide-2.jpg',
      '/images/designs/abide-3.jpg',
      '/images/designs/abide-4.jpg',
    ],
    colorway: 'Brown/Blue and Dark Gray/Red',
  },
  {
    id: 'hope',
    category: 'Shirts',
    previewImage: '/images/designs/hope-3.jpg',
    name: 'Hope Longsleeve',
    verse: '1 Timothy 4:10',
    imgs: [
      '/images/designs/hope-1.jpg',
      '/images/designs/hope-2.jpg',
      '/images/designs/hope-3.jpg',
    ],
    colorway: 'Black',
  },
  {
    id: 'walk-on-water',
    category: 'Stickers',
    previewImage: '/images/designs/walk-on-water-1.png',
    name: 'Walk on Water Sticker',
    verse: 'Matthew 14:29-31',
    imgs: [
      '/images/designs/walk-on-water-1.png',
      '/images/designs/walk-on-water-2.jpg',
      '/images/designs/walk-on-water-3.jpg',
    ],
  },
  {
    id: 'spero-bear',
    category: 'Stickers',
    previewImage: '/images/designs/spero-bear-1.png',
    name: 'Spero Bear Sticker',
    verse: 'Luke 1:78-79',
    imgs: [
      '/images/designs/spero-bear-1.png',
      '/images/designs/spero-bear-2.jpg',
      '/images/designs/spero-bear-3.jpg',
    ],
  },
  {
    id: 'mountain-mover',
    category: 'Stickers',
    previewImage: '/images/designs/mountain-mover-1.png',
    name: 'Mountain Mover Sticker',
    verse: 'Matthew 17:20-21',
    imgs: [
      '/images/designs/mountain-mover-1.png',
      '/images/designs/mountain-mover-2.jpg',
      '/images/designs/mountain-mover-3.jpg',
    ],
  },
];

export const designIds = designList.map((d) => ({ id: d.id }));
export const designNames = Object.fromEntries(
  designList.map((d) => [d.id, d.name] as const)
) as Record<string, string>;
