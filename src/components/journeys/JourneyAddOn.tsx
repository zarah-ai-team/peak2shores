import Image from 'next/image';
import { Arrow } from '@/components/ui/Button';
import { hotelCardPhoto, hotels } from '@/lib/data/hotels';
import type { JourneyFlyer } from '@/lib/journeys';
import { getMedia } from '@/lib/media';
import { OpenJourneyForm } from './forms/JourneyForms';
import { JourneyDays } from './JourneyDays';
import { OptionalBranch } from './OptionalBranch';
import './card-tones.css';
import './itinerary.css';
import './addon.css';

type AddOn = NonNullable<JourneyFlyer['addOn']>;

const nights = (n: number) => `${n} ${n === 1 ? 'night' : 'nights'}`;

/** "Adds 3 days · 2 nights" → "3 days · 2 nights": it sits under its own label. */
const addsOf = (adds: string) => adds.replace(/^Adds\s*/i, '');

/**
 * The optional extension that belongs to a journey's own page
 * (`flyer.addOn`: the Rome extension of La Dolce Vita in Southern Italy),
 * after the itinerary on a lighter blue band, so it reads as a choice apart
 * from the journey itself. Its kicker, title and subtitle, Marc's
 * introduction, its photographs in a row (swiped sideways on a phone), then
 * its days in the itinerary's own style on a white sheet beside its hotel,
 * what it adds, its dates and, where given, a button that opens the inquiry
 * with the extension already ticked. Its in-page menu entry is `tab`, its
 * address `#<id>`. Drawn on the server; its photographs load as they near
 * the screen.
 */
export function JyAddOn({ addOn }: { addOn: AddOn }) {
  const photos = addOn.photos.map((p) => ({ ...p, m: getMedia(p.media) })).filter((p) => p.m.src);
  const record = addOn.hotel?.hotelId
    ? hotels.find((h) => h.id === addOn.hotel?.hotelId)
    : undefined;
  const hotelPhoto = record ? hotelCardPhoto(record) : undefined;
  /* The hotel in Marc's words: its record's first tab, as its pop-up opens. */
  const hotelText = record?.tabs.find((t) => t.id === 'hotel')?.text;

  return (
    <section className="jy jao" id={addOn.id} aria-labelledby="jao-h">
      <header className="jao-head">
        <p className="lab">{addOn.kicker}</p>
        <h2 id="jao-h">{addOn.title}</h2>
        {addOn.sub && <p className="sub">{addOn.sub}</p>}
        {addOn.intro.length > 0 && (
          <div className="jao-intro">
            {addOn.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}
      </header>

      {photos.length > 0 && (
        // On a phone the row scrolls sideways: a named region that takes
        // focus, so the keyboard can move it (as the signature experiences).
        <div
          className="jao-rail"
          role="region"
          aria-label={`${addOn.tab}, in pictures`}
          tabIndex={0}
        >
          <ul className="jao-ph" data-n={Math.min(photos.length, 4)}>
            {photos.slice(0, 4).map((p, i) => (
              <li key={p.label} style={{ background: p.m.tone }}>
                <Image
                  src={p.m.src as string}
                  alt={p.m.alt ?? p.label}
                  fill
                  sizes={
                    i === 0
                      ? '(max-width: 760px) 82vw, (max-width: 1100px) 50vw, 40vw'
                      : '(max-width: 760px) 82vw, (max-width: 1100px) 50vw, 26vw'
                  }
                />
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="jao-body">
        {addOn.days.length > 0 && (
          <div className="jao-days">
            <JourneyDays days={addOn.days} level={3} />
          </div>
        )}

        <aside className="jao-aside" aria-label={`${addOn.tab} at a glance`}>
          {addOn.hotel && (
            <div className="jao-hotel">
              {hotelPhoto && (
                <span className="ph">
                  <Image
                    src={hotelPhoto.src}
                    alt={hotelPhoto.alt}
                    fill
                    sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 30vw"
                  />
                </span>
              )}
              <div className="tx">
                <p className="k">
                  {addOn.hotel.place} · {nights(addOn.hotel.nights)}
                </p>
                <p className="nm">{addOn.hotel.name}</p>
                {hotelText && <p className="ds">{hotelText}</p>}
                {record?.url && (
                  <a className="tlink" href={record.url} target="_blank" rel="noopener noreferrer">
                    Visit hotel website <span aria-hidden>↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          )}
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
      photo={photo?.src ? { src: photo.src, alt: photo.alt ?? addOn.title } : undefined}
    />
  );
}
