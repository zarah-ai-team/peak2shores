# Mailchimp: the newsletter and a request’s emails

Prepared on 31 December 2026 and **not connected**. Until the variables below are set, Mailchimp is never called and every form behaves exactly as it did. No account, key or address of the client’s is in the code or in this repository.

Two separate parts:

- **The newsletter** (Mailchimp Marketing): a guest who asks for The Circle is added to the Mailchimp audience. Code: `src/lib/mailchimp.ts`.
- **A request’s emails** (Mailchimp Transactional): the note to the team and the acknowledgement to the guest. Off by default. Code: `src/lib/inquiryEmails.ts`.

The webhook and the Google Sheet (`requests-setup.md`) are unchanged and work with or without either part.

## Who is added to the audience

Only a guest who asked for the newsletter themselves (Marc Haeni, 31 December 2026).

| Form                                                                  | Added to Mailchimp?              |
| --------------------------------------------------------------------- | -------------------------------- |
| The Circle sign-up                                                    | Yes                              |
| Journey flyer, request pop-up or villa inquiry: newsletter box ticked | Yes                              |
| Journey flyer, request pop-up or villa inquiry: box left clear        | No                               |
| “Notify me”, /plan                                                    | No. They have no newsletter box. |
| Acceptance of the booking conditions                                  | No                               |

The newsletter box is the same on the three forms: under the Privacy Policy’s box, optional, never ticked in advance, with the sentence “I’d also like to receive The Circle, the Peaks2Shores newsletter. Unsubscribe at any time.” A flyer by itself joins nobody to The Circle any more: the line “You’ll also receive The Circle” that stood under the flyer’s field until 2 January 2027 is gone, and the `joinCircle` an older page posted for every flyer is no longer read.

Without an opt-in Mailchimp is not called at all, so a contact who is subscribed stays subscribed and one who unsubscribed stays unsubscribed.

To let another form opt in: give it the same box (`NewsletterBox` in `src/components/request/fields.tsx`, the sentence in `src/lib/forms.ts`), post its tick as `newsletter`, add the sentence to the payload’s `consent`, and pass the tick to `handOn()` (`/api/enquiry`) or `subscribeToCircle()` as the request pop-up does.

What the form is for and the newsletter are answered separately. A request or a flyer counts as received only when the webhook (or, for a request, the team’s note) took it; the box’s own outcome comes back as `newsletter`: `subscribed`, or `pending` while the guest still has to confirm by email. The two forms say so in their thank-you.

## What Mailchimp receives

- **One contact per address.** Mailchimp names a contact by the MD5 of the address in lower case, and the site uses its “add or update” call, so a second sign-up updates the same contact.
- **Tags**, which add up over several sign-ups: `Website`, `Form: …`, `Source: …`, `Campaign: …`, `Journey: …`, `Destination: …`, `Experience: …`. Mailchimp creates a tag the first time it is used.
- **Audience fields**, which hold the latest sign-up’s values: `FNAME`, `LNAME` (when the form asked for a name), `SOURCE`, `UTMSOURCE`, `UTMMEDIUM`, `UTMCAMP`, `PAGE`, `FORM`, `JOURNEY`.
- **A note on the contact**: the sentence agreed to, the form, the page and the time. This is the record of consent inside Mailchimp.
- **The subscription itself is never overwritten.** The call sends `status_if_new` only. Someone who had unsubscribed and signs up again is not put back silently: Mailchimp sends them its confirmation email and they rejoin by confirming.

## Connect the newsletter

1. In the Peaks2Shores Mailchimp account, create the API key (**Account › Extras › API keys**) and note the audience ID (**Audience › Settings › Audience name and defaults**).
2. Add seven text fields to the audience (**Audience › Settings › Audience fields and merge tags**) with exactly these tags: `SOURCE`, `UTMSOURCE`, `UTMMEDIUM`, `UTMCAMP`, `PAGE`, `FORM`, `JOURNEY`. None required, none visible on Mailchimp’s own forms. Until they exist the sign-ups still arrive, with their tags and without the fields, and the log says so.
3. In Vercel (**Project › Settings › Environment Variables**, Production), set:

| Variable                             | Value                                                                   |
| ------------------------------------ | ----------------------------------------------------------------------- |
| `MAILCHIMP_API_KEY`                  | the key from step 1                                                     |
| `MAILCHIMP_AUDIENCE_ID`              | the audience ID from step 1                                             |
| `MAILCHIMP_SERVER_PREFIX`            | optional: `us21` or the like, only if the key does not end with it      |
| `MAILCHIMP_DOUBLE_OPT_IN`            | optional: `true` to make new contacts confirm by email first            |
| `MAILCHIMP_MERGE_FIELDS`             | optional: `off` to send tags only                                       |
| `MAILCHIMP_MARKETING_PERMISSION_IDS` | optional: for an audience with GDPR fields, the permission ids to grant |

4. Redeploy. Variables only take effect on a new deployment.

The keys are secrets and this repository is public: they belong in Vercel’s settings, never in a file that is committed. Send them privately, not by email thread or chat that others read.

## Switch on a request’s emails

Off until **all four** are set: `MAILCHIMP_TRANSACTIONAL_ENABLED=true`, `MAILCHIMP_TRANSACTIONAL_API_KEY`, `MAILCHIMP_TRANSACTIONAL_FROM_EMAIL` and `MAILCHIMP_TRANSACTIONAL_NOTIFY_TO`.

Before that, in Mailchimp Transactional: add the sending domain, verify it, and add its DKIM and DMARC records. Transactional sends nothing from a domain that is not verified; the site then reports the request’s email as failed (`unsigned` in the log).

Once on, for each request (the pop-up, the /plan form, the villa inquiry form):

- **the team** gets every detail at the destination address, and Reply answers the guest;
- **the guest** gets the same short acknowledgement the Google script sends. It never repeats what was typed into the form. It is not sent when the webhook says it has already written to the guest, nor twice for the same request within six hours.

A request counts as received when the webhook took it or the team’s note went out.

**With the Google script connected too**, the script already sends both emails. To avoid two: set `MAILCHIMP_TRANSACTIONAL_ACKNOWLEDGE=false` (the script alone replies to guests) and either leave Transactional off or set `tellTeam.request` to `false` in the script’s `SETTINGS`.

## To check with the real account

The code follows Mailchimp’s documentation and is tested against stand-ins only; nothing has been sent to Mailchimp. On the first connection, check with one test address:

1. A Circle sign-up appears in the audience with its tags, fields and note.
2. The same address again: still one contact.
3. Unsubscribe that address in Mailchimp, sign up again: Mailchimp sends its confirmation email, and the contact is pending until confirmed. (Mailchimp’s pages do not describe this case; it is the documented way to ask for a confirmation.)
4. A flyer request from a subscribed address, box left clear: the contact is unchanged. The same with the box ticked: still one contact, now also tagged `Form: Flyer` and with the journey.
5. With Transactional on: one request reaches the destination, Reply goes to the guest, and the acknowledgement arrives from the verified sender.

## Tests

`npm test` runs the checks in `tests/` (Node 22.15 or later, nothing to install). They call the form routes as a browser does, with stand-ins for the webhook, the audience and Transactional, so no test reaches a real server.

## Still open

- **/plan and “Notify me”** have no newsletter box. The request pop-up and the flyer form have had one since 2 January 2027.
- **Double opt-in**: Marc’s decision. With it, the Circle’s own form should say “please confirm by email” instead of “Welcome to The Circle”; the route already tells the form (`newsletter: 'pending'`). The request pop-up and the flyer form already say so.
- **The Privacy Policy** does not name Mailchimp. It should before this is switched on.
- **The acknowledgement through Transactional** does not mention The Circle. The Google script’s reply does, for a guest who ticked the newsletter box of the request pop-up or the villa inquiry; here Mailchimp’s own welcome or confirmation email covers it.
- **Travefy** can be added later as one more destination beside the webhook, in the same place (`handOn()` in `/api/enquiry`).
