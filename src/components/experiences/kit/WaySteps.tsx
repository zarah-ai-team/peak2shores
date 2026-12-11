import Link from 'next/link';
import type { WayStepsSection } from '@/lib/data/ways/types';
import { WayIcon } from './WayIcon';
import { WayHead, WaySectionFrame, buttonOn, headingId, turn } from './parts';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * How it works: numbered steps side by side (01, 02, 03), each a title and a
 * line, with a line drawing where the page gives one, and one button under
 * them.
 */
export function WaySteps({ section, n }: { section: WayStepsSection; n: number }) {
  const id = headingId(n);
  return (
    <WaySectionFrame kind="steps" tone={section.tone} id={section.id} labelledBy={id}>
      <WayHead id={id} label={section.label} title={section.title} body={section.body} center />
      <ol className="wk-steps-list">
        {section.steps.map((step, i) => (
          <li key={step.title} className="wk-r" style={turn(i + 2)}>
            <p className="wk-step-top">
              <span className="wk-step-n">{pad(i + 1)}</span>
              {step.icon && <WayIcon name={step.icon} size="2rem" className="wk-step-ic" />}
            </p>
            <div>
              <h3>{step.title}</h3>
              <p className="f">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {section.button && (
        <div className="wk-foot">
          {/* `data-fab-clear`: "Connect with our team" steps aside for it. */}
          <p className="wk-go wk-r" style={turn(6)} data-fab-clear>
            <Link className={buttonOn(section.tone)} href={section.button.href}>
              {section.button.label}
            </Link>
          </p>
        </div>
      )}
    </WaySectionFrame>
  );
}
