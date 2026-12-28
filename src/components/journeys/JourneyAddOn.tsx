import Image from 'next/image';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { Arrow } from '@/components/ui/Button';
import { SlideRow } from '@/components/ui/SlideRow';
import { STAY_CTA } from '@/lib/data/homeHotels';
import { hotelByName, hotelCardPhoto, hotels } from '@/lib/data/hotels';
import type { JourneyFlyer } from '@/lib/journeys';
import { getMedia } from '@/lib/media';
import { OpenJourneyForm } from './forms/JourneyForms';
import { JourneyDays, type DayView } from './JourneyDays';
import { OptionalBranch } from './OptionalBranch';
import './card-tones.css';
import './itinerary.css';
import './addon.css';

type AddOn = NonNullable<JourneyFlyer['addOn']>;

const nights = (n: number) => `${n} ${n === 1 ? 'night' : 'nights'}`;

/** "Adds 3 days · 2 nights" → "3 days · 2 nights": it sits under its own label. */
const addsOf = (adds: string) => adds.replace(/^Adds\s*/i, '');

/** A name compared without accents, curly quotes or capitals. */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘]/g, "'")
    .toLowerCase()
    .trim();

/**
 * Is a day's night ("Anantara Palazzo Naiadi Rome") spent at the hotel? His
 * line names the hotel, then often its town (as JourneyItinerary matches a
 * stay's nights).
 */
const sameHotel = (overnight: string, hotel: string) => {
  const o = plain(overnight);
  const h = plain(hotel);
  return o.startsWith(h) || h.startsWith(plain(overnight.split(',')[0]));
};

/**
 * The frame of each of `n` photographs in the row (addon.css), for
 * `coverSizes`: on a phone a rail of 4:3 frames, 82% of the width (all of
 * it for one); wider, `n` columns of the width less the margins, as tall as
 * clamp(15rem, 24vw, 22rem). The frames are taller than a landscape
 * photograph there, so it is drawn by their height: 240px tall up to 1000px
 * wide, 24vw at most beyond. Four to a row are each narrower than they are
 * tall, so a frame of their height in width and as wide as tall describes
 * them; fewer and wider, each is given by its column's width and its shape
 * at 761px wide (240px tall) and beyond 1000px (24vw tall).
 */
function rowFrame(n: number): FrameStep[] {
  const phone: FrameStep = ['(max-width: 760px)', n === 1 ? '100vw' : '82vw', 4 / 3];
  if (n >= 4) {
    return [phone, ['(max-width: 1000px)', '240px', 1], [null, '24vw', 1]];
  }
  const column = Math.ceil(94 / n);
  return [
    phone,
    ['(max-width: 1000px)', `${column}vw`, (column * 7.61) / 240],
    [null, `${column}vw`, column / 24],
  ];
}

/**
 * The optional extension that belongs to a journey's own page
 * (`flyer.addOn`: the Rome extension of La Dolce Vita in Southern Italy),
 * after the itinerary on a lighter blue band, so it reads as a choice apart
 * from the journey itself. Its kicker, title and subtitle, Marc's
 * introduction, its photographs in a row of equal pictures (swiped sideways
 * on a phone), its days in the itinerary's own style on a white sheet, then
 * its hotel, its facts (what it adds and its dates, or the short table the
 * journey types as `facts`) and, where given, a button that opens the
 * inquiry with the extension already ticked. Its in-page menu entry is
 * `tab`, its address `#<id>`. Drawn on the server; its photographs load as
 * they near the screen.
 *
 * Its hotel follows the stays' rules (the client's review of December 2026):
 * the button under it reads "Discover Your Stay" and opens the hotel's
 * pop-up, the same one as the cards of "Where you'll stay" (Stays.tsx finds
 * the button by its `data-hotel`), where its website is linked.
 */
export function JyAddOn({ addOn }: { addOn: AddOn }) {
  const photos = addOn.photos.map((p) => ({ ...p, m: getMedia(p.media) })).filter((p) => p.m.src);
  const frame = rowFrame(Math.min(photos.length, 4));
  const record = addOn.hotel
    ? ((addOn.hotel.hotelId ? hotels.find((h) => h.id === addOn.hotel?.hotelId) : undefined) ??
      hotelByName(addOn.hotel.name))
    : undefined;
  const hotelPhoto = record ? hotelCardPhoto(record) : undefined;
  /* The hotel in Marc's words: its record's first tab, as its pop-up opens. */
  const hotelText = record?.tabs.find((t) => t.id === 'hotel')?.text;
  /* Each night at its hotel opens the same pop-up as the hotel's button, as
     the itinerary's nights do (JourneyDays; the client's review of
     9 December 2026: every day names its hotel with the link). */
  const stayName = record && addOn.hotel ? addOn.hotel.name : undefined;
  const days: DayView[] = addOn.days.map((d) =>
    stayName && d.overnight && sameHotel(d.overnight, stayName) ? { ...d, opens: stayName } : d,
  );

  return (
    <section className="jy jao" id={addOn.id} aria-labelledby="jao-h">
      <header className="jao-head">
        <div>
          <p className="lab">{addOn.kicker}</p>
          <h2 id="jao-h">{addOn.title}</h2>
          {addOn.sub && <p className="sub">{addOn.sub}</p>}
        </div>
        {addOn.intro.length > 0 && (
          <div className="jao-intro">
            {addOn.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}
      </header>

      {photos.length > 0 && (
        // On a phone the row slides sideways, as the signature experiences do.
        <SlideRow className="jao-rail" label={`${addOn.tab}, in pictures`}>
          <ul className="jao-ph" data-n={Math.min(photos.length, 4)}>
            {photos.slice(0, 4).map((p) => (
              <li key={p.label} style={{ background: p.m.tone }}>
                <Image
                  src={p.m.src as string}
                  alt={p.m.alt ?? p.label}
                  fill
                  sizes={coverSizes(p.m.src as string, frame)}
                  style={p.m.pos ? { objectPosition: p.m.pos } : undefined}
                />
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
        </SlideRow>
      )}

      <div className="jao-body">
        {days.length > 0 && (
          <div className="jao-days">
            <JourneyDays days={days} level={3} />
          </div>
        )}

        <aside
          className="jao-aside"
          data-photo={hotelPhoto ? '' : undefined}
          aria-label={`${addOn.tab} at a glance`}
        >
          {addOn.hotel && (
            <div className="jao-hotel">
              {hotelPhoto && (
                <span className="ph">
                  <Image
                    src={hotelPhoto.src}
                    alt={hotelPhoto.alt}
                    fill
                    // From 960px half the page, as tall as the words beside
                    // it (addon.css): up to a wide screen that height draws
                    // it, about 500px, and with it a width of some 800px.
                    sizes="(max-width: 600px) 92vw, (max-width: 959px) 46vw, (max-width: 1600px) 800px, 48vw"
                  />
                </span>
              )}
              <div className="tx">
                <p className="k">
                  {addOn.hotel.place} · {nights(addOn.hotel.nights)}
                </p>
                <p className="nm">{addOn.hotel.name}</p>
                {hotelText && <p className="ds">{hotelText}</p>}
                {record && (
                  <button
                    type="button"
                    className="jao-stay"
                    data-hotel={addOn.hotel.name}
                    aria-haspopup="dialog"
                  >
                    {STAY_CTA}
                    <span className="sr-only">: {addOn.hotel.name}</span>
                    <svg viewBox="0 0 12 12" aria-hidden focusable="false">
                      <path d="M6 1.5v9M1.5 6h9" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}
          {addOn.facts && addOn.facts.length > 0 ? (
            <dl className="jao-facts own">
              {addOn.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <dl className="jao-facts">
              <div>
                <dt>Adds</dt>
                <dd>{addsOf(addOn.adds)}</dd>
              </div>
              {addOn.dates && addOn.dates.length > 0 && (
                <div>
                  <dt>{addOn.dates.length === 1 ? 'Date' : 'Dates'}</dt>
                  <dd>
                    <ul>
                      {addOn.dates.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          )}
          {/* `data-fab-clear`: the floating "Connect with our team" steps
              aside while the button passes through the foot of the screen. */}
          {addOn.cta && (
            <p className="jao-cta" data-fab-clear>
              <OpenJourneyForm
                kind="enquiry"
                addOn={addOn.id}
                dialogTitle={addOn.cta}
                className="btn btn-blue"
              >
                {addOn.cta} <Arrow />
              </OpenJourneyForm>
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}

/**
 * The extension on the itinerary's timeline, after the journey's last day: a
 * dashed branch marked "Optional", with its days in brief ("Days 10–13 ·
 * Rome · 3 nights"), leading down to its section (OptionalBranch), as a
 * journey that continues into another has one (JyExtensionRow).
 */
export function JyAddOnRow({ addOn }: { addOn: AddOn }) {
  const first = addOn.days[0]?.n;
  const last = addOn.days[addOn.days.length - 1]?.n;
  const span =
    first === undefined ? undefined : first === last ? `Day ${first}` : `Days ${first}–${last}`;
  const where = addOn.hotel ? `${addOn.hotel.place} · ${nights(addOn.hotel.nights)}` : undefined;
  const photo = addOn.photos.map((p) => getMedia(p.media)).find((m) => m.src);
  return (
    <OptionalBranch
      href={`#${addOn.id}`}
      when={[span, where].filter(Boolean).join(' · ') || addsOf(addOn.adds)}
      title={addOn.title}
      note={addOn.adds}
      days={addOn.days.map((d) => ({ n: d.n, title: d.title }))}
      cta={addOn.rowCta}
      photo={photo?.src ? { src: photo.src, alt: photo.alt ?? addOn.title } : undefined}
    />
  );
}
