import type { LegalText } from './types';

/**
 * The Booking Terms & Conditions, word for word as Marc wrote them (his review
 * of 26 December 2026). A change of the wording also changes the effective date
 * and the version in ../legal.ts.
 */
export const bookingTerms: LegalText = {
  intro: [
    'These Booking Terms & Conditions establish the general framework applicable to travel arrangements booked through Peaks2Shores, Inc.',
    'Additional Service-Specific Terms & Conditions may apply depending on the nature of your journey, the services selected and the requirements of our travel partners. These will be provided prior to payment and binding booking confirmation.',
  ],
  sections: [
    {
      heading: 'Reservations & Booking Confirmation',
      body: [
        'All reservations are subject to availability, acceptance of the applicable booking conditions and written confirmation by Peaks2Shores or the contracting travel provider identified in your booking documentation.',
        'Submitting a booking request or travel inquiry does not constitute a confirmed reservation.',
        'The person making the reservation must be at least 18 years of age, have the necessary authority to act on behalf of all travelers included in the booking and ensure that each traveler receives and accepts the applicable conditions.',
        'The written booking confirmation, these Booking Terms & Conditions and any agreed Service-Specific Terms & Conditions establish the contractual arrangements applicable to your booking. Where services are purchased directly from third-party suppliers, their respective contractual conditions shall also apply.',
      ],
    },
    {
      heading: 'Deposits & Advance Payments',
      body: [
        'For our Small Luxury Group Journeys, an initial deposit of USD 500 per person is generally required to secure your reservation, unless otherwise specified.',
        'Upon written reservation confirmation, this deposit secures your place on the journey but does not necessarily guarantee that the departure will operate.',
        'Different deposits, planning & consulting fees and advance payment requirements may apply to bespoke private travel, cruises, private charters, villas, special events and other services.',
        'All applicable deposit, payment and refund conditions will be communicated prior to payment.',
      ],
    },
    {
      heading: 'Small Luxury Group Journey Departures',
      body: [
        'Our Small Luxury Group Journeys are generally designed for a minimum of 10 paying guests and a maximum of 18 guests, unless otherwise specified.',
        'We distinguish between three departure statuses:',
        {
          meanings: [
            {
              name: 'Booking Now',
              meaning:
                'Reservations are being accepted. The departure remains subject to final confirmation.',
            },
            {
              name: 'Guaranteed',
              meaning:
                'The departure has been formally confirmed to operate, subject to exceptional circumstances beyond our reasonable control.',
            },
            {
              name: 'Sold Out',
              meaning: 'The departure has reached its available capacity.',
            },
          ],
        },
        'A departure becomes guaranteed only once the required participation level and essential supplier arrangements have been secured and Peaks2Shores has formally confirmed its operation.',
        'Should Peaks2Shores decide not to operate a departure because the minimum participation requirements have not been met, guests will receive a full refund of payments made to Peaks2Shores for that journey or, at their election, may apply the amount as a credit toward alternative travel arrangements.',
        'Guests are strongly advised not to purchase non-refundable international flights or other independent travel arrangements before receiving written departure confirmation.',
      ],
    },
    {
      heading: 'Prices, Inclusions & Payment Terms',
      body: [
        'Unless otherwise stated, prices are expressed in US dollars.',
        'Applicable pricing, inclusions, exclusions, deposits, payment methods and final payment deadlines will be specified in the respective booking documentation.',
        'Unless expressly included, international airfare, travel insurance, personal expenses and independently arranged services are not included in the journey price.',
        'Prices remain subject to availability and adjustment before booking confirmation. Following confirmation, adjustments may only be made as expressly provided in the agreed booking conditions and permitted by applicable law.',
        'Failure to comply with agreed payment deadlines may result in cancellation of reservations and applicable cancellation charges.',
        'Any permitted payment-related fees will be disclosed prior to payment.',
      ],
    },
    {
      heading: 'Changes & Cancellations by Guests',
      body: [
        'All requests to cancel or amend confirmed travel arrangements must be submitted in writing to Peaks2Shores.',
        'Cancellation charges will be determined in accordance with the applicable Service-Specific Terms & Conditions and any supplier conditions disclosed at the time of booking.',
        'Changes may be subject to availability, supplier charges, administrative fees and differences in pricing, as provided in the applicable booking conditions.',
        'Unless otherwise required by law or agreed in writing, refunds are not provided for voluntarily unused services, missed activities, late arrivals, early departures or no-shows.',
      ],
    },
    {
      heading: 'Changes & Cancellations by Peaks2Shores',
      body: [
        'While every reasonable effort is made to deliver travel arrangements as confirmed, circumstances may require adjustments to accommodations, transportation, itineraries, experiences, schedules or other services.',
        'Where reasonably possible, suitable alternatives of a comparable standard will be arranged.',
        'Should a material change or cancellation become necessary, affected guests will be informed as soon as reasonably practicable and advised of their available options in accordance with the applicable booking conditions and law.',
        'Peaks2Shores is not responsible for independently arranged travel expenses, including separately purchased flights, accommodations or other services, except where liability is imposed by applicable law.',
      ],
    },
    {
      heading: 'Exceptional Circumstances & Force Majeure',
      body: [
        'Travel arrangements may be affected by circumstances beyond our reasonable control, including severe weather, natural disasters, epidemics, government restrictions, political instability, strikes, transportation disruptions, security concerns and other extraordinary events.',
        'In such circumstances, Peaks2Shores reserves the right to modify, postpone, suspend or cancel affected arrangements where reasonably necessary.',
        'Any refunds, credits or unrecoverable supplier charges will be handled in accordance with the agreed booking conditions and applicable law.',
      ],
    },
    {
      heading: 'Independent Travel Partners & Service Providers',
      body: [
        'Peaks2Shores works with carefully selected independent destination management companies, accommodations, cruise lines, transportation providers, guides and other travel specialists.',
        'These suppliers operate independently and are responsible for the delivery of their respective services.',
        'Depending on the arrangements selected, Peaks2Shores may act as a travel organizer, intermediary or booking agent. The applicable contractual relationship and any additional supplier conditions will be identified during the booking process.',
        'To the extent permitted by law, Peaks2Shores is not liable for acts, omissions, negligence, insolvency or service failures of independent suppliers where Peaks2Shores itself bears no legal responsibility.',
      ],
    },
    {
      heading: 'Passports, Visas & Entry Requirements',
      body: [
        'Each traveler is responsible for obtaining and maintaining all required passports, visas, travel authorizations, health documentation and other documents necessary for entry, transit and departure.',
        'Requirements vary according to nationality, destination and individual circumstances and may change without notice.',
        'Travelers are responsible for verifying all applicable requirements directly with the relevant embassies, consulates, immigration authorities and other competent government agencies before traveling.',
        'Peaks2Shores is not responsible for denied boarding, refused entry, delays or related expenses resulting from a traveler’s failure to meet applicable requirements, except where required by law.',
      ],
    },
    {
      heading: 'Travel Insurance',
      body: [
        'Comprehensive travel insurance is strongly recommended for all travel arrangements and may be mandatory for selected journeys or experiences.',
        'Coverage should be appropriate to the destination, itinerary and individual circumstances, including:',
        {
          list: [
            'Trip cancellation and interruption.',
            'Emergency medical treatment.',
            'Medical evacuation and repatriation.',
            'Travel delays and disruptions.',
            'Loss or damage to personal belongings.',
            'Participation in planned activities.',
          ],
        },
        'Travelers are responsible for obtaining suitable insurance and understanding its coverage, limitations and exclusions.',
        'Where insurance is mandatory, the applicable requirements will be communicated prior to booking.',
      ],
    },
    {
      heading: 'Health, Fitness & Special Requirements',
      body: [
        'Travelers are responsible for assessing their physical suitability for their chosen journey and seeking appropriate professional medical advice where necessary.',
        'Relevant mobility requirements, accessibility needs, dietary restrictions and other special requirements should be communicated before booking so that suitable arrangements can be evaluated.',
        'While reasonable efforts will be made to accommodate individual needs, certain destinations, accommodations, transportation services and activities may have inherent operational or accessibility limitations.',
      ],
    },
    {
      heading: 'Travel Risks & Guest Conduct',
      body: [
        'Travel involves inherent risks, particularly in remote destinations and during activities such as safaris, mountain excursions, marine experiences and adventure travel.',
        'Guests are expected to exercise reasonable personal care, observe local laws, respect local customs, follow safety instructions and behave considerately toward fellow travelers, staff and local communities.',
        'Peaks2Shores and its service providers reserve the right to restrict participation or remove a guest from an activity or journey where reasonably necessary to protect safety or prevent serious disruption, subject to applicable law.',
        'Any related costs or refund eligibility will be determined under the applicable booking conditions and law.',
      ],
    },
    {
      heading: 'Service-Specific Terms & Conditions',
      body: [
        'Additional terms and conditions may apply to individual travel arrangements, including Small Luxury Group Journeys, bespoke private travel, safaris, cruises, private charters, villas, sports and special events.',
        'These may include specific deposit requirements, payment deadlines, cancellation policies, ticketing restrictions, passenger contracts and supplier conditions.',
        'The applicable Service-Specific Terms & Conditions will be provided prior to payment and binding booking confirmation and will form an integral part of the respective booking agreement.',
        'Any agreed service-specific provisions shall prevail over these general booking conditions to the extent they expressly address the same subject and are consistent with applicable law.',
      ],
    },
    {
      heading: 'Our Responsibility & Limitation of Liability',
      body: [
        'Peaks2Shores endeavors to exercise reasonable care in the planning, coordination and arrangement of travel services.',
        'To the fullest extent permitted by applicable law, Peaks2Shores, Inc., its officers, directors, employees and representatives shall not be responsible for losses, injuries, delays, additional expenses or damages resulting from circumstances beyond their reasonable control or from acts of independent third parties for which Peaks2Shores bears no legal responsibility.',
        'Liability for indirect, incidental, special or consequential damages is excluded to the extent legally permissible.',
        'Nothing in these conditions excludes or restricts any liability, statutory obligation or consumer right that cannot lawfully be excluded or restricted.',
      ],
    },
    {
      heading: 'Guest Assistance & Complaints',
      body: [
        'Should an issue arise during your journey, please notify your journey leader, local representative or Peaks2Shores as soon as reasonably possible so that we have an opportunity to assist and address the matter.',
        'Any unresolved concerns should be submitted in writing to Peaks2Shores, accompanied by relevant supporting information.',
      ],
    },
    {
      heading: 'Governing Law & Dispute Resolution',
      body: [
        'These Booking Terms & Conditions shall be governed by the laws of the State of Florida, United States, subject to applicable mandatory consumer protection laws.',
        'In the event of a dispute, the parties are encouraged to first seek an amicable resolution.',
        'Subject to applicable law, unresolved disputes shall be brought before the appropriate state or federal courts serving Miami-Dade County, Florida.',
        'If any provision of these conditions is deemed unenforceable, the remaining provisions shall remain in effect.',
      ],
    },
    {
      heading: 'Contact Information',
      body: [
        {
          address: [
            'Peaks2Shores, Inc.',
            'Doral, Florida, United States',
            'Email: welcome@peaks2shores.com',
            'Website: www.peaks2shores.com',
          ],
        },
      ],
    },
  ],
};
