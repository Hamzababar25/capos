import { getSanityClient, isSanityConfigured } from './sanity';

export const FALLBACK_MARQUEE = [
  // Repeated so the scrolling strip stays full on wide screens
  'Next Event',
  'Capo’s Coffee × Namkeen',
  'December 26–27 | 5–10 PM',
  '410 Main St, Metuchen, NJ',
  'Next Event',
  'Capo’s Coffee × Namkeen',
  'December 26–27 | 5–10 PM',
  '410 Main St, Metuchen, NJ',
];

export async function getMarqueeItems(): Promise<string[]> {
  if (!isSanityConfigured()) return FALLBACK_MARQUEE;

  const client = getSanityClient();
  if (!client) return FALLBACK_MARQUEE;

  try {
    const doc = await client.fetch<{ marqueeItems?: string[] } | null>(
      `*[_type == "siteSettings" && _id == "siteSettings"][0]{ marqueeItems }`
    );
    if (doc?.marqueeItems?.length) return doc.marqueeItems;
  } catch (err) {
    console.warn('[siteContent] marquee fetch failed', err);
  }

  return FALLBACK_MARQUEE;
}
