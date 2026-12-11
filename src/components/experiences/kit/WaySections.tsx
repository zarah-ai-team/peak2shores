import type { WayKitPage } from '@/lib/data/ways/types';
import { WayCta } from './WayCta';
import { WayDifference } from './WayDifference';
import { WayFeatures } from './WayFeatures';
import { WayGallery } from './WayGallery';
import { WayIntro } from './WayIntro';
import { WayJourneys } from './WayJourneys';
import { WayMore } from './WayMore';
import { WaySplit } from './WaySplit';
import { WaySteps } from './WaySteps';

/**
 * A kit page under its opening: its sections in the order its data lists
 * them, each drawn by the component of its kind.
 */
export function WaySections({ way }: { way: WayKitPage }) {
  return way.sections.map((section, i) => {
    const n = i + 1;
    const key = `${section.kind}-${n}`;
    switch (section.kind) {
      case 'intro':
        return <WayIntro key={key} section={section} n={n} />;
      case 'difference':
        return <WayDifference key={key} section={section} n={n} />;
      case 'gallery':
        return <WayGallery key={key} section={section} n={n} />;
      case 'split':
        return <WaySplit key={key} section={section} n={n} />;
      case 'features':
        return <WayFeatures key={key} section={section} n={n} />;
      case 'journeys':
        return <WayJourneys key={key} section={section} n={n} />;
      case 'steps':
        return <WaySteps key={key} section={section} n={n} />;
      case 'more':
        return (
          <WayMore key={key} current={way.title} label={section.label} title={section.title} />
        );
      case 'cta':
        return <WayCta key={key} section={section} />;
    }
  });
}
