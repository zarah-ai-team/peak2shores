import {
  availability,
  availabilityText,
  BOOKING_DEPOSIT,
  limitedAvailability,
  STATUSES,
} from '@/lib/availability';
import { getJourneys, getSiteSettings } from '@/lib/content';
import { flipbook } from '@/lib/data/flipbook';
import { fromPriceLine } from '@/lib/journeyPrice';
import { journeyAvailabilityOf } from '@/lib/journeys';

/* Rebuilt hourly, with the journeys, so a released journey is listed on time. */
export const revalidate = 3600;

/**
 * /llms.txt — a short, plain summary of the business for AI assistants, with
 * links to the pages that answer most questions. Assembled from the same data
 * as the site, so it is never out of step with it.
 */
export async function GET() {
  const [site, journeys] = await Promise.all([getSiteSettings(), getJourneys()]);
  const url = (path: string) => `${site.url}${path}`;
  /** Words in the middle of a sentence: no capital, no closing full stop. */
  const inline = (text: string) => text.charAt(0).toLowerCase() + text.slice(1).replace(/\.$/, '');
  /* A journey's facts in a line. Its departure as its page gives it: the
     dates, or the year alone while the date is not published, and nothing
     where there is neither. Its price once it has one; until then none is
     named. */
  const facts = (j: (typeof journeys)[number]) => {
    const price = fromPriceLine(j);
    return [
      `${j.days} days`,
      j.departureISO
        ? `departs ${j.departureWindow}`
        : /^\d{4}$/.test(j.departure)
          ? `departs in ${j.departure}`
          : undefined,
      price ? inline(price) : undefined,
      site.groupSize,
      j.hostedByMarc ? 'hosted by Marc' : undefined,
      j.status === 'past' ? 'departed' : availabilityText(journeyAvailabilityOf(j)),
    ]
      .filter(Boolean)
      .join(', ');
  };

  /* A journey's one tagline, the same as on its card, its page's hero, its
     flyer and the Journey Book (Marc's ruling of 7 December 2026), read where
     the cards read it; a journey without one keeps its lead line. */
  const taglineOf = (j: (typeof journeys)[number]) => flipbook[j.slug]?.tagline ?? j.lead;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} (${site.legalName}) designs small luxury group journeys for intimate groups of travelers, ` +
      `each personally curated by founder ${site.founder.name}, plus private journeys on the traveler's own dates. ` +
      `Based in Miami, with Swiss roots. Founded ${site.founded}. ` +
      `Group journeys are designed for ${site.groupSize}. ` +
      `Each departure shows one of three statuses: ${STATUSES.map((s) => `${availability[s].label} (${inline(availability[s].meaning)})`).join(', ')}. ` +
      // The client's list of 21 December 2026.
      `When only a few places remain, a guaranteed departure also shows ${limitedAvailability.label}. ` +
      `Prices are per person in US dollars. A place is secured with a booking deposit of ${BOOKING_DEPOSIT} per person. ` +
      'Inquiring commits the traveler to nothing.',
    '',
    '## Journeys',
    '',
    ...journeys.map(
      (j) =>
        `- [${j.title}](${url(`/journeys/${j.slug}`)}): ${j.country}, ${j.region}. ${facts(j)}. ${taglineOf(j)}`,
    ),
    '',
    '## Key pages',
    '',
    `- [All journeys](${url('/journeys')}): the current list of journeys`,
    `- [Destinations](${url('/destinations')}): the countries the journeys go to`,
    `- [Experiences](${url('/experiences')}): what a day on a journey can hold`,
    `- [Our story](${url('/our-story')}): ${site.founder.name} and the philosophy behind the journeys`,
    `- [Plan your journey](${url('/plan')}): inquire about a journey or a private trip`,
    `- [Journal](${url('/journal')}): Marc’s travel books and letters`,
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    ...(site.phone ? [`- Phone: ${site.phone}`] : []),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
