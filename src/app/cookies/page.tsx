import { ConsentChoice } from '@/components/consent/ConsentChoice';
import { LegalPage } from '@/components/ui/LegalPage';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = {
  ...pageMetadata({
    title: 'Cookie notice',
    description: `The cookies and similar technologies ${site.name} uses, and how to control them.`,
    path: '/cookies',
    noindex: true,
  }),
};

/* What the cookie banner of the client's list of 21 December 2026 (B6)
   changed here: Google Analytics and the Meta pixel are loaded by the site
   itself, only after Accept; the banner's own cookie and the browser storage
   added with it are listed; the site's own cookies are said to be kept
   whatever the answer, as the banner says (p2s_src, written before any
   choice by the layout's Analytics); and "Your cookie choice" under the text
   shows the choice and changes it. The rest of the wording is still the
   draft structure, for Marc's final text. */
export default function CookiesPage() {
  return (
    <>
      <LegalPage
        title="Cookie notice"
        intro="The small files and settings this site stores in your browser, and what each one is for."
        updated="December 2026"
        sections={[
          {
            heading: 'What cookies are',
            body: [
              'Cookies and browser storage let a site remember something between pages or visits. Some are needed for the site to work; others measure visits or support advertising.',
            ],
          },
          {
            heading: 'Cookies we set ourselves',
            body: [
              'These are kept whether or not you accept analytics and advertising cookies. None of them holds your name, email or phone number.',
              'p2s_src — a small note of how you first reached the site, for 90 days: the campaign tags in the link you followed, the click reference Google or Meta adds to the link of an advertisement, the address of the page that linked here, the first page you opened, and the date and time. It goes to us only with a form you choose to send (a request, a sign-up), so we know where requests come from.',
              'p2s:visit (browser storage, cleared when you close the tab) — remembers how this visit began, for example a link in an Instagram story, so a request sent during the visit can be credited to it. Contains no name or email.',
              'p2s_consent — remembers whether you accepted or declined analytics and advertising cookies, for six months.',
              'p2s:intro-at (browser storage) — remembers when you last saw the opening animation, so it plays once a month at most.',
              'p2s:circle-prompt and p2s:circle-joined (browser storage) — remember that the invitation to join The Circle has been shown, or that you have joined, so it is never shown twice.',
            ],
          },
          {
            heading: 'Analytics and advertising',
            body: [
              'Google Analytics and the Meta pixel, loaded only if you accept. Google Analytics (cookies _ga and _ga_ followed by an ID, kept up to two years) counts visits and the pages read. The Meta pixel (cookies _fbp and _fbc, kept three months) measures the visits our Instagram and Facebook advertising brings. Neither receives your name, email or phone number.',
            ],
          },
          {
            heading: 'Your choices',
            body: [
              'On your first visit a banner asks whether you accept analytics and advertising cookies. Accept and Decline are equally easy, and Google Analytics and the Meta pixel are loaded only if you accept. Either way we keep the small note of how you reached us (p2s_src, above), so we know where a request comes from. Your answer is kept for six months; change it at any time under “Your cookie choice” below.',
              'If your browser sends Global Privacy Control, we treat it as Decline and do not ask. You can also clear cookies in your browser’s settings.',
            ],
          },
        ]}
      />
      {/* The choice and the button that changes it, in the text's column. */}
      <section className="container-site pb-section-sm">
        <div className="grid-site">
          <div className="col-span-full lg:col-span-7 lg:col-start-5">
            <div className="measure">
              <ConsentChoice />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
