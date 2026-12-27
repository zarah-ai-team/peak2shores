import type { LegalText } from './types';

/**
 * The Terms of Use, word for word as Marc wrote them (his review of 26
 * December 2026). A change of the wording also changes the effective date and
 * the version in ../legal.ts.
 */
export const termsOfUse: LegalText = {
  intro: [
    'These Terms of Use govern your access to and use of the Peaks2Shores website. Travel reservations and related services are governed separately by our Booking Terms & Conditions and any applicable Service-Specific Terms & Conditions.',
  ],
  sections: [
    {
      heading: 'About These Terms',
      body: [
        'This website is owned and operated by Peaks2Shores, Inc., based in Doral, Florida, United States (“Peaks2Shores,” “we,” “us,” or “our”).',
        'By accessing or using this website, you agree to these Terms of Use. If you do not agree with these terms, please discontinue use of the website.',
        'All travel bookings are governed separately by our Booking Terms & Conditions and any applicable Service-Specific Terms & Conditions.',
      ],
    },
    {
      heading: 'Accuracy of Information',
      body: [
        'We make reasonable efforts to ensure that the information presented on our website is accurate and current. However, itineraries, dates, prices, accommodations, experiences and availability may change, and inadvertent errors may occur.',
        'Published information is subject to verification and does not constitute a binding offer. Reservations are subject to availability and become binding only upon written confirmation and acceptance of the applicable booking conditions.',
        'Unless otherwise specified, published journey prices are expressed in US dollars, per person, based on double occupancy.',
        'Photography and illustrations are intended to represent destinations, accommodations and experiences. Actual conditions, hotel selections, room categories, views, seasonal landscapes and wildlife encounters may vary.',
      ],
    },
    {
      heading: 'Permitted Use of Our Website',
      body: [
        'This website is intended for personal, non-commercial use.',
        'Unauthorized access, automated data collection, scraping, fraudulent inquiries, commercial exploitation or activities that interfere with the operation or security of the website are prohibited.',
        'Information submitted through our website must be accurate and provided with the necessary authorization.',
      ],
    },
    {
      heading: 'Intellectual Property & Photography',
      body: [
        'Website content, including text, branding, logos, designs, photography, videos, graphics, itineraries and downloadable materials, is owned by Peaks2Shores, Inc. or used under license or other authorization from the respective rights holders.',
        'Content may be viewed and links shared for personal purposes. Unauthorized reproduction, modification, distribution, commercial use or republication is prohibited, except as permitted by applicable law.',
        'Third-party trademarks and copyrighted materials remain the property of their respective owners.',
      ],
    },
    {
      heading: 'Third-Party Websites & Services',
      body: [
        'Our website may contain links to hotels, cruise lines, destination partners, payment providers and other independent third parties.',
        'Peaks2Shores does not control these external websites and is not responsible for their content, availability, security or privacy practices.',
        'Services purchased directly from third parties are subject to their respective terms and conditions.',
      ],
    },
    {
      heading: 'Website Availability & Security',
      body: [
        'We endeavor to maintain a secure, reliable and accessible website but cannot guarantee uninterrupted access or an error-free experience.',
        'We reserve the right to modify, suspend or discontinue website features or content without prior notice.',
      ],
    },
    {
      heading: 'Disclaimer & Limitation of Liability',
      body: [
        'To the fullest extent permitted by applicable law, this website and its content are provided without warranties, express or implied.',
        'Peaks2Shores, Inc., its officers, directors, employees and representatives shall not be liable for indirect, incidental, special or consequential damages arising from the use of, inability to use, or reliance upon information contained on this website.',
        'Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited.',
      ],
    },
    {
      heading: 'Privacy & Personal Information',
      body: [
        'Our collection and processing of personal information are governed by our Privacy Policy and Cookie Policy.',
      ],
    },
    {
      heading: 'Governing Law & Jurisdiction',
      body: [
        'These Terms of Use shall be governed by the laws of the State of Florida, United States.',
        'Subject to applicable mandatory consumer protection laws, disputes arising from the use of this website shall be brought before the appropriate state or federal courts serving Miami-Dade County, Florida.',
        'If any provision is determined to be unenforceable, the remaining provisions shall continue in effect.',
      ],
    },
    {
      heading: 'Amendments',
      body: [
        'Peaks2Shores reserves the right to update these Terms of Use periodically. Revised terms apply to subsequent website use upon publication.',
      ],
    },
    {
      heading: 'Contact Information',
      body: [
        {
          address: [
            'Peaks2Shores, Inc.',
            'Doral, FL 33178',
            'United States',
            'Email: welcome@peaks2shores.com',
            'Website: www.peaks2shores.com',
          ],
        },
      ],
    },
  ],
};
