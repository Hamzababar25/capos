import { getSanityClient, isSanityConfigured } from './sanity';

export const FALLBACK_MARQUEE = [
  // Repeated so the scrolling strip stays full on wide screens
  'Now booking weddings, birthdays & office events',
  'Now booking weddings, birthdays & office events',
  'Now booking weddings, birthdays & office events',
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
