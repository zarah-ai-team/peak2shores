import { PhotoCredit } from '@/components/experiences/PhotoCredit';
import { featuresOf } from '@/lib/data/ways/features';
import type { WayKitPage } from '@/lib/data/ways/types';
import { photoOwners } from '@/lib/photoOwners';
import { WayCta } from './WayCta';
import { WayDifference } from './WayDifference';
import { WayFeatures } from './WayFeatures';
import { WayGallery } from './WayGallery';
import { WayIntro } from './WayIntro';
import { WayJourneys } from './WayJourneys';
import { WayMore } from './WayMore';
import { WaySplit } from './WaySplit';
import { WaySteps } from './WaySteps';

/** The address of every photograph a page shows of its own. */
function photosOf(way: WayKitPage): string[] {
  const photos = way.sections.flatMap((section) => {
    switch (section.kind) {
      case 'intro':
      case 'cta':
        return section.photo ?? [];
      case 'split':
        return section.photos;
      case 'gallery':
        return section.items.flatMap((item) => [item.photo, ...(item.more ?? [])]);
      case 'features':
        return featuresOf(section.items).map((feature) => feature.photo);
      default:
        return [];
    }
  });
  return [way.hero, ...photos].map((photo) => photo.src);
}

/**
 * A kit page under its opening: its sections in the order its data lists
 * them, each drawn by the component of its kind, then, where a photograph is
 * lent to the page, the one line that names its owner.
 */
export function WaySections({ way }: { way: WayKitPage }) {
  const sections = way.sections.map((section, i) => {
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
  return (
    <>
      {sections}
      <PhotoCredit owners={photoOwners(photosOf(way))} />
    </>
  );
}
