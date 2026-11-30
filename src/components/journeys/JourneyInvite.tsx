import { Arrow } from '@/components/ui/Button';
import type { JourneyFlyer } from '@/lib/journeys';
import { OpenJourneyForm } from './forms/JourneyForms';
import './journey-invite.css';

/**
 * Marc's invitation after the itinerary (`flyer.invite`: "Your African
 * adventure doesn't have to end here…", his email of 28 November 2026): his
 * words on a quiet blue band and a button that opens the inquiry with the
 * personalized extension already ticked.
 */
export function JyInvite({ invite }: { invite: NonNullable<JourneyFlyer['invite']> }) {
  return (
    <section className="jy jiv" aria-label="A personalized extension">
      <div className="jiv-in">
        <p className="jiv-t">{invite.text}</p>
        <p className="jiv-cta" data-fab-clear>
          <OpenJourneyForm
            kind="enquiry"
            addOn={invite.addOn}
            dialogTitle={invite.cta}
            className="btn btn-ink"
          >
            {invite.cta} <Arrow />
          </OpenJourneyForm>
        </p>
      </div>
    </section>
  );
}
