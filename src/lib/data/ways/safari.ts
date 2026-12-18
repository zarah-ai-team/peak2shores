/**
 * Safari (/experiences/safari), after the client's review of 7 Dec 2026: an
 * editorial introduction to Africa in the client's own order (his
 * "Recommended Final Page Structure"). The opening; the magic of Africa; the
 * six features; five destinations; closer to the wild; the lodges and camps;
 * beyond the game drive; from the wild to the shores; the signature
 * journeys; your safari, your way; the other ways; the closing band.
 *
 * The words are the client's own. The photographs are the ones he linked
 * (public/images/drive), but for the introduction's (he named none), each
 * cropped by `pos` to its frame; no caption or
 * alt text names a lodge, a camp or an operator. The journeys come from the
 * catalog and from `horizon` (copy.ts), never typed here.
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import { HERO_LABEL } from './shared';
import type { WayPage } from './types';

export const safari: WayPage = {
  slug: 'safari',
  title: 'Safari',
  short: 'Wildlife, remarkable landscapes, intimate lodges.',
  // The homepage card's line, kept there (the review: the card stays as it
  // is); the opening has the review's own line (`hero.subtitle`).
  line: 'Extraordinary wildlife, remarkable landscapes and intimate lodges — bringing you closer to the wild in unforgettable ways.',
  hero: {
    src: '/images/drive/kenya-lion-savannah.jpg',
    alt: 'A male lion resting on a grassy rise in the evening light, a mountain beyond',
    // The lion is right of centre: on an upright screen the frame keeps him.
    // On a wide screen the frame keeps more of the sky, so he sits lower,
    // under the words.
    pos: '57% 20%',
    label: HERO_LABEL,
    subtitle:
      'Immerse yourself in the wonders of Africa, where remarkable wildlife, exceptional hospitality and authentic encounters create memories that last a lifetime.',
    button: { label: 'Design Your Safari', href: PRIVATE_TRAVEL_HREF },
    // The words over the sky, the button at the foot: the lion stays clear (para 418).
    place: 'top',
  },
  sections: [
    {
      kind: 'intro',
      label: 'The magic of Africa',
      title: 'Africa. A world apart.',
      body: [
        'There is something profoundly moving about Africa. The first light over the savannah, the quiet anticipation of a wildlife encounter, the warmth of its people and the extraordinary beauty of landscapes that seem to stretch forever.',
        'From secluded safari retreats away from the crowds in Kenya’s legendary Maasai Mara and the wildlife-rich plains of Tanzania’s Serengeti to the mist-covered mountains of Rwanda, every destination reveals a different side of this remarkable continent.',
        'Drawing on firsthand discoveries and trusted relationships with exceptional local specialists, we create thoughtfully curated safari journeys that bring you closer to the heart and soul of Africa.',
      ],
      // Beside the words, as on Cruises (para 37 asks for photography and
      // names none). His elephant photograph (para 238) is already the
      // Botswana card's first below, so another of his own from Drive, shown
      // nowhere else on this page: to confirm with him.
      photo: {
        src: '/images/drive/botswana-chobe-elephants-floodplain.jpg',
        alt: 'Two elephants grazing the green floodplain of the Chobe River, Botswana',
        pos: '50% 40%',
      },
    },
    {
      kind: 'difference',
      tone: 'mist',
      label: 'The Peaks2Shores difference',
      title: 'Experience Africa differently.',
      items: [
        {
          icon: 'compass',
          title: 'Firsthand Expertise',
          text: 'Personal discoveries and trusted destination knowledge.',
        },
        {
          icon: 'binoculars',
          title: 'Exceptional Wildlife Encounters',
          text: 'Experienced local guides, trackers and wildlife specialists.',
        },
        {
          icon: 'tent',
          title: 'Extraordinary Stays',
          text: 'Handpicked safari lodges, intimate camps and exceptional retreats.',
        },
        {
          icon: 'fingerprint',
          title: 'Uniquely Yours',
          text: 'Journeys shaped around your interests, preferences and aspirations.',
        },
        {
          icon: 'leaf',
          title: 'Meaningful Connections',
          text: 'Authentic cultural encounters and thoughtful approaches to conservation.',
        },
        {
          icon: 'clock',
          title: 'The Luxury of Time',
          text: 'Thoughtfully paced journeys with time to observe, connect and simply be.',
        },
      ],
    },
    {
      // The five destinations, each with the three photographs the client
      // linked for it (the dots change them). Not linked yet: the destination
      // pages are to come (para 284). After them Victoria Falls, which his
      // review names as a way to extend a safari (para 227): added on the
      // client's request of 12 Dec 2026, with the one photograph she links.
      kind: 'gallery',
      layout: 'rail',
      label: 'Explore Africa',
      title: 'A continent of endless discovery.',
      body: [
        'From the legendary wildlife reserves of Southern Africa to the sweeping savannahs of East Africa and the mist-covered mountains of Rwanda, each destination offers its own extraordinary encounters, landscapes and traditions. Discover the Africa that speaks to you.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/south-africa-qwabi-lodge-suite.jpg',
            alt: 'A safari suite under a high thatched roof, its doors open to a deck and a plunge pool',
          },
          more: [
            {
              src: '/images/drive/south-africa-safari-lions-tree.jpg',
              alt: 'A young lion resting in the fork of an acacia while another stands in the grass below',
              pos: '50% 32%',
            },
            {
              // The reserve's name is painted on the vehicle's door: last.
              src: '/images/drive/south-africa-safari-game-drive-vehicles.jpg',
              alt: 'Guests on a game drive in open safari vehicles on a red-earth track',
              pos: '60% 38%',
            },
          ],
          kicker: 'South Africa',
          title: 'Wildlife, winelands and coastal wonders.',
          text: 'Extraordinary wildlife encounters, exceptional private game reserves and world-class hospitality, beautifully complemented by Cape Town, the Cape Winelands and spectacular coastal landscapes.',
        },
        {
          photo: {
            src: '/images/drive/botswana-chobe-elephant-river.jpg',
            alt: 'An elephant drinking at the water’s edge on the Chobe River, Botswana',
          },
          more: [
            {
              src: '/images/drive/botswana-okavango-mokoros-aerial.jpg',
              alt: 'Two mokoro canoes crossing a dark, lily-covered lagoon in the Okavango Delta, seen from above',
              pos: '53% 50%',
            },
            {
              src: '/images/drive/botswana-okavango-lodge-deck.jpg',
              alt: 'A wooden deck set with lanterns above a winding water channel',
              pos: '80% 50%',
            },
          ],
          kicker: 'Botswana',
          title: 'The luxury of untouched wilderness.',
          text: 'Explore the extraordinary waterways of the Okavango Delta, the elephant-rich landscapes of Chobe and intimate safari camps immersed in some of Africa’s most pristine wilderness.',
        },
        {
          photo: {
            src: '/images/drive/kenya-masai-mara-lion-family.jpg',
            alt: 'A lion beneath an acacia with a lioness and her cubs in the grass',
          },
          more: [
            {
              src: '/images/drive/kenya-mara-bush-lunch-table.jpg',
              alt: 'A long table laid for lunch on a sandy riverbank in the bush',
              pos: '46% 50%',
            },
            {
              src: '/images/drive/africa-community-visit-children.jpg',
              alt: 'A traveler crouching among a group of smiling local children',
            },
          ],
          kicker: 'Kenya',
          title: 'The timeless spirit of safari.',
          text: 'From the legendary Maasai Mara and the dramatic landscapes of Amboseli to the vast wilderness of Tsavo, discover remarkable wildlife, rich cultural traditions and exceptional hospitality.',
        },
        {
          photo: {
            src: '/images/drive/tanzania-wildebeest-river-crossing.jpg',
            alt: 'A herd of wildebeest crowding down a riverbank into the water',
          },
          more: [
            {
              src: '/images/drive/tanzania-serengeti-lodge-aerial.jpg',
              alt: 'A safari lodge with thatched roofs and a curving pool, seen from the air',
              pos: '55% 50%',
            },
            {
              src: '/images/drive/tanzania-serengeti-balloons-sunrise.jpg',
              alt: 'Two hot-air balloons against an orange sunrise over the plains',
              pos: '4% 50%',
            },
          ],
          kicker: 'Tanzania',
          title: 'Nature on its grandest scale.',
          text: 'Witness the extraordinary spectacle of the Great Migration, explore the wildlife-rich Ngorongoro Crater and discover the timeless beauty of the Serengeti.',
        },
        {
          photo: {
            src: '/images/drive/rwanda-mountain-gorilla-portrait.jpg',
            alt: 'A mountain gorilla sitting among wet green leaves in the forest',
            pos: '57% 40%',
          },
          more: [
            {
              src: '/images/drive/rwanda-forest-lodge.jpg',
              alt: 'A low timber lodge among gardens at the edge of a tall eucalyptus forest',
              pos: '42% 50%',
            },
            {
              src: '/images/drive/rwanda-kigali-hotel-pool-dusk.jpg',
              alt: 'A contemporary hotel and its pool lit up at dusk',
            },
          ],
          kicker: 'Rwanda',
          title: 'An encounter beyond the extraordinary.',
          text: 'Venture into the mist-covered forests of the Land of a Thousand Hills for an unforgettable encounter with endangered mountain gorillas and discover Rwanda’s inspiring conservation story.',
        },
        {
          // "Victoria Falls on the Safari page" (Ishika's email of 12 Dec
          // 2026): the words are Signature Experience 04 of The Rhythm of
          // Southern Africa, "Victoria Falls – The Smoke That Thunders" and
          // its paragraph, unchanged; the place stands as the card's small
          // line and the rest of the title under it, as on the five cards
          // before. The photograph is the one she links (in media.ts as
          // 'dr-zimbabwe-victoria-falls-zambezi-aerial'): a wide picture, so
          // the upright frame keeps the mist, the gorge and the long curtain
          // of water.
          photo: {
            src: '/images/drive/zimbabwe-victoria-falls-zambezi-aerial.jpg',
            alt: 'Victoria Falls from the air: the wide Zambezi and its green islands pouring over the long curtain of the falls, mist rising from the gorge',
            pos: '38% 50%',
          },
          kicker: 'Victoria Falls',
          title: 'The Smoke That Thunders.',
          text: 'Witness the breathtaking power of Victoria Falls, known locally as Mosi-oa-Tunya, where cascading waters and rising mist create one of nature’s most awe-inspiring spectacles.',
        },
      ],
    },
    {
      // D11: the headline stays "Closer to the wild." The review's other line
      // for it ("Encounters beyond the extraordinary") waits for the client.
      // "Iconic Wildlife Encounters", listed first and without a picture of
      // its own, is read as the first of the experiences; its photograph is
      // one of the client's own safari pictures.
      kind: 'gallery',
      layout: 'rail',
      shape: 'landscape',
      tone: 'mist',
      label: 'In the wild',
      title: 'Closer to the wild.',
      body: [
        'The thrill of tracking a leopard at first light. The spectacle of thousands of wildebeest crossing the Serengeti. The quiet wonder of gliding through the Okavango Delta or coming face-to-face with a mountain gorilla in Rwanda.',
        'Accompanied by experienced local guides, trackers and wildlife specialists, discover the extraordinary diversity of Africa’s wilderness through encounters that inspire, surprise and stay with you long after your return.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/south-africa-safari-rhinos.jpg',
            alt: 'Three rhinos in the dry bush, two lying down and a calf beside them',
            pos: '50% 38%',
          },
          title: 'Iconic Wildlife Encounters',
        },
        {
          photo: {
            src: '/images/drive/tanzania-serengeti-great-migration.jpg',
            alt: 'Wildebeest and zebras crowding a waterhole during the Great Migration',
            pos: '50% 68%',
          },
          title: 'The Great Migration',
        },
        {
          photo: {
            src: '/images/drive/rwanda-gorilla-trekking-guests.jpg',
            alt: 'Trekkers photographing a gorilla moving through thick forest undergrowth',
          },
          title: 'Gorilla Trekking',
        },
        {
          photo: {
            src: '/images/drive/botswana-okavango-mokoro.jpg',
            alt: 'A guide poling a mokoro canoe through the reeds, an elephant beyond',
            pos: '35% 55%',
          },
          title: 'Waterway Safaris',
        },
        {
          photo: {
            src: '/images/drive/kenya-mara-bush-walk-family.jpg',
            alt: 'Two children on a guided walk with a ranger and a Maasai guide on a red-earth trail',
            pos: '68% 58%',
          },
          title: 'Guided Walking Safaris',
        },
        {
          photo: {
            src: '/images/drive/kenya-masai-mara-hot-air-balloon.jpg',
            alt: 'A red hot-air balloon over the open plains, a lioness watching from the grass',
            pos: '38% 50%',
          },
          title: 'Safaris from Above',
        },
      ],
    },
    {
      // Four styles of stay, the country and the style as the client wrote
      // them. The properties are references only (para 322): never named.
      kind: 'gallery',
      layout: 'four',
      label: 'Exceptional lodges & camps',
      title: 'Extraordinary stays in extraordinary places.',
      body: [
        'An intimate tented camp beneath the vast African sky. A beautifully appointed lodge overlooking a wildlife-rich watering hole. A secluded retreat nestled within Rwanda’s mist-covered mountains.',
        'Our handpicked collection of safari lodges and camps reflects our belief that where you stay is an integral part of the adventure. Exceptional settings, distinctive character, warm personal hospitality and a meaningful connection to the surrounding wilderness define our approach.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/south-africa-sabi-sand-rock-suite.jpg',
            alt: 'A lodge suite’s glass doors open to a deck and a pool above the bush',
            pos: '8% 50%',
          },
          kicker: 'South Africa',
          title: 'Elevated luxury overlooking the African wilderness',
        },
        {
          photo: {
            src: '/images/drive/botswana-okavango-lodge-treetop-lounge.jpg',
            alt: 'A shaded lounge deck among the treetops, a host setting out drinks',
            pos: '17% 50%',
          },
          kicker: 'Botswana',
          title: 'Intimate wilderness retreat',
        },
        {
          photo: {
            src: '/images/drive/kenya-mara-villa-plunge-pool.jpg',
            alt: 'A couple relaxing at the plunge pool of a tented private villa in the Maasai Mara',
            pos: '64% 50%',
          },
          kicker: 'Kenya & Tanzania',
          title: 'Elegant tented safari camp',
        },
        {
          photo: {
            src: '/images/drive/rwanda-volcanoes-lodge-dusk.jpg',
            alt: 'Thatched hillside villas of a lodge in Rwanda glowing at dusk',
            pos: '43% 50%',
          },
          kicker: 'Rwanda',
          title: 'Immersive mountain lodge',
        },
      ],
    },
    {
      // The sundowner kept from the page as it was, and the three
      // photographs the client added (para 332). The last is the photograph
      // the site already shows of Marc in Zambia, used again, not copied.
      kind: 'gallery',
      layout: 'four',
      shape: 'square',
      tone: 'navy',
      label: 'Beyond the game drive',
      title: 'The moments in between.',
      body: [
        'Africa’s magic extends far beyond its extraordinary wildlife. A sundowner overlooking the savannah, an intimate dinner on the shores of the Zambezi River, a conversation with a local conservationist or the warmth of a traditional welcome.',
        'Through our trusted local relationships, we bring together authentic cultural encounters, meaningful conservation experiences and thoughtful personal touches that make every journey uniquely memorable.',
      ],
      items: [
        {
          photo: {
            src: '/images/home/hw-seamless-sundowner-rock.jpg',
            alt: 'A guest with a glass of wine on a red rug at a sundowner rock above the bush',
            pos: '50% 62%',
          },
        },
        {
          photo: {
            src: '/images/drive/zimbabwe-palm-river-riverside-dining.jpg',
            alt: 'A table set for dinner by lantern light beside the Zambezi at dusk, boats passing',
            pos: '40% 50%',
          },
        },
        {
          photo: {
            src: '/images/drive/kenya-mara-bush-walk-guide.jpg',
            alt: 'Two guests and a guide crouching to read tracks on a bush walk',
            pos: '48% 50%',
          },
        },
        {
          photo: {
            src: '/images/home/hw-personal-zambia.jpg',
            alt: 'Marc Haeni with two local experts on safari in Zambia',
            pos: '50% 40%',
          },
        },
      ],
    },
    {
      // The Indian Ocean after the bush: the pale blue ground and the
      // coastal photographs. The client's Seychelles card waits for its own
      // photograph (the link he gave for it is the Zanzibar picture).
      kind: 'gallery',
      layout: 'two',
      tone: 'mist',
      label: 'Beyond the savannah',
      title: 'From the wild to the shores.',
      body: [
        'After the exhilaration of the African wilderness, discover a different kind of magic along the shores of the Indian Ocean.',
        'Turquoise waters, secluded beaches, barefoot elegance and exceptional island retreats provide the perfect contrast to days spent exploring the savannah. Whether celebrating a special occasion, traveling with family or simply embracing the luxury of time, we can thoughtfully combine your safari with an unforgettable coastal escape.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/kenya-coast-villa-pool-aerial.jpg',
            alt: 'A thatched white villa with a turquoise pool and pink bougainvillea on the Kenyan coast',
          },
          kicker: 'Kenya',
          title: 'Barefoot luxury away from the crowds.',
          text: 'Discover an intimate coastal hideaway where elegant Swahili architecture, personalized hospitality and secluded beaches embrace the natural beauty of Kenya’s Indian Ocean coastline.',
        },
        {
          photo: {
            src: '/images/drive/tanzania-zanzibar-beach-aerial.jpg',
            alt: 'A palm-lined white beach and turquoise sea on Zanzibar, seen from the air',
            pos: '45% 62%',
          },
          kicker: 'Zanzibar',
          title: 'Where culture meets coastal serenity.',
          text: 'Discover the rich heritage of Stone Town, fragrant spice plantations, turquoise waters and intimate beachfront retreats.',
        },
      ],
      button: { label: 'Design Your Safari & Beach Escape', href: PRIVATE_TRAVEL_HREF },
    },
    {
      // The Rhythm of Southern Africa from the catalog; Kenya & Tanzania from
      // `horizon` (copy.ts), its line and photograph as the source has them
      // (paras 363 and 366).
      kind: 'journeys',
      title: 'Extraordinary discoveries, beautifully shared.',
      body: [
        'For those who enjoy discovering the world in the company of like-minded travelers, our signature small luxury group journeys bring together extraordinary wildlife encounters, exceptional hospitality and authentic experiences, thoughtfully paced and shared with an intimate circle of fellow explorers.',
      ],
      journeys: ['rhythm-of-southern-africa'],
      soon: [{ slug: 'kenya-tanzania' }],
      closing:
        'Inspired by one of our signature journeys but prefer to travel privately? Each can be reimagined around your own dates, interests and personal preferences.',
    },
    {
      kind: 'steps',
      label: 'Your safari, your way',
      title: 'No two African adventures need to be alike.',
      body: [
        'Perhaps you dream of witnessing the Great Migration, celebrating a milestone in an exclusive-use safari lodge, sharing the wonder of Africa with your family or combining several extraordinary destinations in one unforgettable journey.',
        'From choosing the right season and wildlife reserves to selecting exceptional lodges and coordinating the logistics of traveling between destinations, we bring together the expertise, relationships and thoughtful planning that make an African adventure truly personal.',
        'Together, we create a safari that reflects your interests, aspirations, preferred pace and personal travel style.',
      ],
      steps: [
        {
          icon: 'chat',
          title: 'Let’s Get to Know You',
          text: 'Your dreams, interests and preferred way of experiencing Africa.',
        },
        {
          icon: 'map',
          title: 'Crafting Your Safari',
          text: 'The right destinations, seasons, lodges and extraordinary experiences.',
        },
        {
          icon: 'binoculars',
          title: 'Experience the Extraordinary',
          text: 'Immerse yourself in Africa while we take care of the details.',
        },
      ],
      button: { label: 'Design Your Safari', href: PRIVATE_TRAVEL_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether Africa has been a lifelong dream or a destination you are longing to return to, we would love to help you discover it in a way that is uniquely yours.',
        'Share your inspiration with us, and together, we’ll create an African adventure to remember.',
      ],
      button: { label: 'Design Your Safari', href: PRIVATE_TRAVEL_HREF },
    },
  ],
};
