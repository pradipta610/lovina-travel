export const posts = [
  {
    slug: 'best-time-to-see-dolphins-in-lovina',
    title: 'Lovina Dolphin Tour Preparation: What to Bring & Confirm',
    excerpt: 'Prepare for your Lovina dolphin tour with a packing checklist, meeting and pickup advice, and the details to confirm before departure.',
    category: 'Sea notes',
    date: '18 Sep 2026',
    readTime: '5 min read',
    image: '/images/lovina-dolphins-hero.webp',
    alt: 'Dolphins surfacing in the Lovina Sea at sunrise',
  },
  {
    slug: 'a-slow-day-in-north-bali',
    title: 'A One-Day North Bali Itinerary from Lovina',
    excerpt: 'Plan one relaxed day from Lovina. Choose sunrise and Banjar, a cultural morning in Singaraja, or a waterfall outing, with room for pickup and return.',
    category: 'Local guide',
    date: '10 Sep 2026',
    readTime: '3 min read',
    image: '/images/hidden-waterfall.png',
    alt: 'Illustration of a waterfall surrounded by trees',
  },
  {
    slug: 'sharing-or-private-boat',
    title: 'Private vs Sharing Boat Lovina: How to Choose',
    excerpt: 'Compare private and sharing boats for a Lovina dolphin tour: who joins, how to compare the total price, and what to ask before booking.',
    category: 'Trip planning',
    date: '02 Sep 2026',
    readTime: '5 min read',
    image: '/images/lovina-sunrise.png',
    alt: 'A traditional private boat on calm water near Lovina',
  },
  {
    slug: 'air-panas-banjar',
    title: 'Banjar Hot Springs: Tickets, Hours & Guide from Lovina',
    excerpt: 'Plan a visit to Banjar Hot Springs from Lovina. Check published ticket prices and opening hours, how to reach the pools, what to pack, and ways to combine stops.',
    category: 'Destination guide',
    date: '3 Dec 2026',
    readTime: '5 min read',
    image: '/images/lovina-sunrise.png',
    alt: 'A boat on the Lovina coast at sunrise',
  },
] as const;

export type Post = (typeof posts)[number];

export function postPath(slug: string) {
  return slug === 'air-panas-banjar' ? '/panduan-wisata/air-panas-banjar/' : `/blog/${slug}/`;
}
