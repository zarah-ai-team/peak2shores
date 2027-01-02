# Requests: one Sheet, the guest’s reply and a note to welcome@

This sets up what happens behind every form on the website (the client’s list of 21 December 2026, B1, B3, B4 and B5):

- each request goes into **one Google Sheet**, on its own tab: **Requests** (the request pop-up, the /plan form and the villa inquiry form), **Circle**, **Flyers** and **Notify**. A guest who asks for a flyer and ticks its newsletter box is written to **Flyers** (column **Join The Circle**: Yes) and to **Circle**; without the tick, to **Flyers** alone. A request from the pop-up or a villa inquiry with the newsletter box ticked is written to **Requests** (column **Newsletter**: Yes) and to **Circle**;
- the guest gets an **automatic reply from welcome@peaks2shores.com**, once per form and per journey every six hours (see [Limits](#limits));
- **welcome@** gets an email with every detail: the journey, the date, the page it came from and the source (for example Instagram). Replying to that email answers the guest;
- a guest’s **acceptance of the booking conditions** (Marc’s review of 26 December 2026) goes onto the tab **Acceptances**, with a confirmation to the guest and a note to welcome@. The payment link is sent only after that: see [step 9](#9-let-a-guest-accept-the-booking-conditions).

It takes about twenty minutes. You need to be signed in to Google as **welcome@peaks2shores.com**, and you need access to the website’s project in **Vercel**. No other service or account is needed.

## 1. Create the Sheet

1. Sign in to Google as **welcome@peaks2shores.com**.
2. Open [sheets.new](https://sheets.new) to create a new spreadsheet.
3. Name it, for example **Peaks2Shores requests**.
4. Set its time zone: **File › Settings › Time zone**, for example **(GMT-05:00) Eastern Time - New York**. Click **Save settings**.

## 2. Paste the script

1. In the Sheet, open **Extensions › Apps Script**. A new tab opens with the script editor.
2. Rename the project at the top left, for example **Peaks2Shores requests**.
3. In the file **Code.gs**, select everything and delete it.
4. Open `docs/integrations/requests-apps-script.gs` from the website’s code, copy all of it, and paste it into **Code.gs**.
5. Click **Save** (the disk icon).
6. Open **Project Settings** (the gear icon on the left). Under **General settings**, set the same time zone as the Sheet.

## 3. Set the secret

The secret stops anyone but the website from writing to the Sheet or sending email from welcome@. It also signs the links of [step 9](#9-let-a-guest-accept-the-booking-conditions).

1. Make a long random string of 40 characters or more, for example with a password manager’s generator. Use letters and digits only.
2. In **Project Settings**, scroll to **Script properties** and click **Add script property**.
3. Property: `WEBHOOK_SECRET`. Value: the random string. Click **Save script properties**.
4. Keep the string: Vercel needs the same one in step 6.

Optional properties:

| Property     | What it does                                                                                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TEAM_EMAIL` | Sends the note about each request to another address. Without it, it goes to welcome@peaks2shores.com. Guests never see this address: their emails come from welcome@, and their replies go back to welcome@. |
| `SHEET_ID`   | Only if the script is not opened from the Sheet: the long ID in the Sheet’s address.                                                                                                                          |

## 4. Run the setup once

1. Back in the **Editor** (the `< >` icon), choose **setup** in the function list at the top, then click **Run**.
2. Google asks for permission. Click **Review permissions**, choose **welcome@peaks2shores.com**, then **Allow**. (If you see “Google hasn’t verified this app”, click **Advanced**, then **Go to Peaks2Shores requests**. It is your own script.) The script asks to see and edit this spreadsheet and to send email as you.
3. The log at the bottom should say **Tabs ready**, how many emails are left today, and **WEBHOOK_SECRET is set**. The Sheet now has its six tabs with their headers: **Requests**, **Circle**, **Flyers**, **Notify**, **Acceptances** and **Acceptance links**.
4. To test the emails, choose **sendTestRequest** and click **Run**. A row marked “TEST Guest” appears in **Requests**, and two emails arrive at welcome@ (or at the `TEAM_EMAIL` address): the note to the team and the guest’s reply. You can run it as often as you like. Delete the test rows afterwards.

## 5. Deploy it as a web app

1. Click **Deploy › New deployment**.
2. Next to **Select type**, click the gear and choose **Web app**.
3. Description: for example **Website requests**.
4. **Execute as: Me (welcome@peaks2shores.com)**. The emails are sent from this account.
5. **Who has access: Anyone**. The website’s server calls it without a Google sign-in. The secret keeps everyone else out.
6. Click **Deploy**, then copy the **Web app URL**. It ends in `/exec`.

Check it: open the URL in a browser. It should say **Peaks2Shores requests: ready.**

## 6. Connect the website (Vercel)

1. In Vercel, open the project, then **Settings › Environment Variables**.
2. Add these for **Production** (and **Preview** if test sites should also send):

| Name                          | Value                                                                                                                            |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `ENQUIRY_WEBHOOK_URL`         | the Web app URL from step 5                                                                                                      |
| `SUBSCRIBE_WEBHOOK_URL`       | the same URL                                                                                                                     |
| `WEBHOOK_SECRET`              | the same random string as the script property                                                                                    |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | optional: the number that takes WhatsApp, for example `+1 786 722 6632`. While it is empty, the pop-up shows no WhatsApp option. |

3. Redeploy the site (**Deployments › … › Redeploy**). Environment variables only take effect on a new deployment.

## 7. Limit how often the forms can be sent (Vercel Firewall)

The forms email whatever address they are given, from welcome@. This rule stops one computer from sending them over and over, to protect welcome@’s daily email limit and its good name with other mail services. It is available on every Vercel plan (a Hobby project may have one such rule).

1. In Vercel, open the project, then **Firewall** in the sidebar.
2. Click **Configure** at the top right, then **+ New Rule**.
3. Name: **Website forms**.
4. Under **If**, add two conditions joined by **AND**:
   - **Request Path**, **Starts with**, `/api/`
   - **Method**, **Equals**, `POST`

   The site’s only addresses under `/api/` are the forms: `/api/enquiry`, `/api/subscribe` and `/api/acceptance` (step 9).

5. Under **Then**, choose **Rate Limit**. The first time, a **Rate Limiting Pricing** note appears: read it and click **Continue**.
6. **Fixed Window**. **Time Window**: 10 minutes (600 seconds, the longest offered). **Request Limit**: `10`. Key: **IP**.
7. When the limit is reached: keep **Too Many Requests (429)**.
8. Click **Save Rule**, then **Review Changes** at the top right, then **Publish**.

A guest sends one or two forms in a visit, so ten in ten minutes from one address is far more than anyone needs; a guest who reaches it sees “That didn’t send” and the email address. To watch the rule before it blocks anything, choose **Log** in step 7, look at the Firewall page after a few days, then change it to **Too Many Requests (429)**.

## 8. Try it on the site

1. Open a journey page, click **Request your place**, fill in the pop-up with your own email and send it.
2. The pop-up should say **Thank you** and that a confirmation is on its way. A new row appears in **Requests**, the guest’s reply arrives in your inbox, and the note arrives at welcome@.
3. If the pop-up says **One more step, please** instead, the site has no webhook address: check step 6 and redeploy. If it says **That didn’t send**, see below.

## 9. Let a guest accept the booking conditions

A request on the website commits the guest to nothing. Before you send the secure payment link, the guest accepts the booking conditions on a page of their own, `/accept-terms`. Nothing on the site leads to this page, and search engines are asked to leave it out: a guest reaches it only through the link you send.

**Make the link**

1. In the Sheet, open the tab **Acceptance links**.
2. In a free row, under **Booking reference**, type the reference of the booking, for example `P2S-2027-014`.
3. Beside it, under **Service-Specific Terms & Conditions**, type the name and the version of the document you are sending, just as they stand on the document, for example `Swiss Elegance, June 2027, version 1`.
4. After a moment the link appears under **Link for the guest**. For this example it is `https://peak2shores-theta.vercel.app/accept-terms?ref=P2S-2027-014&doc=Swiss%20Elegance%2C%20June%202027%2C%20version%201&sig=` and 32 more letters and digits. If a few words appear there instead, they say what is missing or what to change.
5. Copy the whole link and open it once yourself: the page must show the right reference and the right document. If it shows neither, the link was not copied to its end, or the secret in Vercel differs from the script property.

**Send it, then wait**

6. Send the guest one email with the booking documents, the Service-Specific Terms & Conditions among them, and the link. Do not send the payment link yet.
7. When the guest has accepted, a new row appears in **Acceptances**, welcome@ gets an email that begins **Conditions accepted**, and the guest gets a confirmation that repeats what they accepted. If the email to welcome@ begins **Check first**, the guest has had no confirmation yet: see **Link check** below.
8. Compare the name, the email and the reference in that row with the booking, and look at **Link check** (see below).
9. Only now send the secure payment link, and write the date under **Payment link sent**.

**No acceptance, no payment link**, whichever way you take the payment. If nothing has arrived after a few days, ask the guest, and send the link from **Acceptance links** once more.

What **Link check** says:

| Link check              | What it means                                                                                                                                                        | What to do                                                                                        |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **OK**                  | The reference and the document are the ones in **Acceptance links**.                                                                                                 | Compare the name and the email with the booking.                                                  |
| **Check the reference** | This reference is not in **Acceptance links**: the guest typed it differently, or somebody made it up.                                                               | Find the booking it belongs to. If in doubt, ask the guest.                                       |
| **Check the document**  | The guest’s page named another document than your last row for this reference, or none. Often the guest has used an older link, or opened the page without the link. | Make sure the guest has accepted the document that applies. If not, send them the link once more. |

Under **Guest emailed**, both checks say **No (check the link)**. The confirmation goes out by itself only when the check says **OK**, or anyone could have it sent to any address. Once you have cleared it up, write to the guest yourself.

Good to know:

- **Only a link from this tab fills in the page.** Each link ends in a signature that is made with the secret, so nobody else can put a reference, a document or any other words on the page. Without it, or with one letter changed, the page asks the guest to type the booking reference and names no document.
- **If you ever change the secret**, run **setup** again: every link in the tab is written anew. Links sent before then open the page without the reference and the document.
- **A new version of the document** gets a new row with the same reference, and the guest gets the new link. Leave the old row as it is: the last row of a reference counts.
- **The link holds the reference and the document’s name, nothing else.** Never add a guest’s name or email to it.
- **If the page cannot record the acceptance**, it says so and offers the guest a ready-written email to welcome@ with the same sentence, the reference and both documents. When such an email arrives, add its row to **Acceptances** by hand, with the date and time of the email, then go on with point 8.
- **When peaks2shores.com points at this website**, the links should begin with it: at the top of the script, in the line `linkSite`, replace the address between the quotation marks with `https://peaks2shores.com`, click **Save** and run **setup** again. Every link in the tab is written anew. Until then the links use the address under review, `https://peak2shores-theta.vercel.app`. It keeps working, so a link already sent still opens the page as it should.
- **Try it before the first guest does**: make a link with the reference `TEST-1`, accept with your own name and email, and look at the row and the two emails. Delete the test rows afterwards.
- **Was the Sheet set up before 27 December 2026?** Then replace the whole script with the new one (step 2), change again any setting you had changed at its top, run **setup** again (step 4) and deploy a new version (see below). Until then the page offers the guest the email.

## If something goes wrong

- In the script editor, **Executions** (the list icon on the left) shows each run and any error.
- **“unauthorized”**: the secret in Vercel and the script property differ. They must match exactly.
- **The site says “That didn’t send”** with no execution listed: the deployment’s access is not **Anyone**, or the URL is not the `/exec` one. The site waits 25 seconds for the script; an execution that took longer than that shows in **Executions** with its time.
- **“Anyone” is not offered** in step 5: the Google Workspace administrator has to allow it (Admin console › Apps › Google Workspace › Drive and Docs › Sharing settings: let users share outside the organization).
- **Was the script pasted before 31 December 2026?** Replace the whole script with the new one (step 2), change again any setting you had changed at its top, and deploy a new version (see below). The **Newsletter** column then appears at the end of **Requests** by itself. Until then a villa inquiry is filed as **Private**, and its newsletter box is not carried to **Circle**.
- **After changing the script**, deploy again: **Deploy › Manage deployments**, the pencil icon, **Version: New version**, **Deploy**. The URL stays the same. Saving alone does not change what the website reaches.
- **No link appears in Acceptance links**: run **setup** again, which writes every link in the tab. If new rows still get none, the script was not opened from the Sheet (**Extensions › Apps Script**), and Google does not tell it about what you type.
- **A guest says the reply never came**: look at **Guest emailed** in their row. **No (check the link)** stands beside an acceptance whose reference or document is not in **Acceptance links** (step 9). **No (already emailed)** means the same mailbox had the same reply, or ten others, in the last six hours; **No (daily limit)** means the day’s emails were nearly used up (see below); **No** means sending failed, and **Executions** shows why.

## Limits

- **Daily limit**: a paid Google Workspace account can send to about 1,500 recipients a day from a script. A new or trial Workspace account sends fewer, and a free Google account 100. Each request uses two (the guest and welcome@). `setup` prints how many are left today.
- **One reply per mailbox**: the forms email whatever address they are given, so a mailbox gets the same automatic reply (the same form about the same journey, date, event or destination) once every six hours, and ten replies in all in that time. Different spellings of one address (`name+tag@`, dots at Gmail) count as one. A repeat is still written to the Sheet, with **No (already emailed)** under **Guest emailed** (for a flyer, **See the earlier row** under **Flyer sent**). The note to welcome@ still goes for a repeated request or acceptance, not for the other forms. A flyer guest already on the **Circle** tab is not added to it twice. The script keeps no list of addresses for this, only a scrambled form of each that Google’s cache forgets after six hours.
- **Kept back for requests and acceptances**: when 20 emails or fewer are left for the day, guests get no automatic reply and welcome@ gets notes about requests and acceptances only (and about anything the Sheet could not take). Everything is still written to the Sheet. The numbers are `replyOncePerHours`, `repliesPerMailbox` and `mailReserve` at the top of the script.

## What the website sends

One JSON object per request, the same for every form but the acceptance (`src/lib/delivery.ts`, `FormPayload`):

| Field                                         | What it holds                                                                                                                 |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `kind`                                        | `request`, `circle`, `flyer` or `notify`: the tab it goes to                                                                  |
| `form`                                        | the form on the site: `request` (the pop-up), `plan`, `villa`, `circle`, `flyer`, `notify-departure`, `notify-destination`    |
| `name`, `email`, `phone`, `guests`, `message` | what the guest typed (`email` always; the rest when the form has them)                                                        |
| `journey`, `journeySlug`, `date`              | the journey and the date clicked                                                                                              |
| `way`                                         | the Experiences page (“Safari”)                                                                                               |
| `topic`                                       | a featured voyage or event, a collection, or a journey in the making                                                          |
| `destination`                                 | a destination still to come (“Kenya & Tanzania”)                                                                              |
| `addOn`                                       | the journey’s add-ons the guest asked about, by name; more than one are joined with commas (“Continue to The Soul of Sicily”) |
| `joinCircle`, `flyerUrl`                      | whether the guest ticked the newsletter box (a flyer, the request pop-up, a villa inquiry), and the flyer’s link              |
| `page`, `pageUrl`                             | the page it was sent from                                                                                                     |
| `source`                                      | where this visit came from, for example “Instagram (story)” or “Direct”                                                       |
| `utm`                                         | this visit’s `source`, `medium`, `campaign`, `content` and `term`                                                             |
| `firstSource`, `firstSeen`                    | where the guest’s very first visit came from, and its date                                                                    |
| `consent`                                     | the sentence the guest agreed to                                                                                              |
| `sentAt`                                      | when the website sent it                                                                                                      |
| `secret`                                      | the shared secret (checked by the script, never stored)                                                                       |

Before anything is sent, the website checks each value the guest’s reply repeats (the journey, its dates, the experience, the destination) against its own pages. The guest’s message goes to the team only.

The acceptance of the booking conditions has fields of its own (`AcceptancePayload`):

| Field                                                             | What it holds                                                                                                   |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `kind`, `form`                                                    | `acceptance`, `accept-terms`                                                                                    |
| `name`, `email`, `reference`                                      | who accepted, and for which booking                                                                             |
| `serviceTerms`                                                    | the Service-Specific Terms & Conditions, by the name and version in the link; left out when the link names none |
| `bookingTermsVersion`, `bookingTermsEffective`, `bookingTermsUrl` | the Booking Terms & Conditions in force: their version, the day they took effect, their page                    |
| `consent`                                                         | the sentence the guest accepted                                                                                 |
| `sentAt`, `acceptedOn`                                            | when: as a timestamp, and in words, in Eastern time                                                             |
| `page`, `pageUrl`, `secret`                                       | as above                                                                                                        |

The website’s server sets the sentence, the version and the time, whatever the guest’s browser sends. It cannot know which bookings exist, so the script compares the reference and the document with **Acceptance links**. The guest gets the confirmation only when they agree, in the words you wrote there. Another endpoint in the script’s place must answer `{"ok": true}` once the record is kept: without it the page tells the guest that the acceptance could not be recorded.

## Privacy

The Sheet holds personal data (names, emails, phone numbers). Share it only with the people who answer requests. The rows in **Acceptances** show what each guest accepted, and when: keep them with the booking. The privacy policy should name Google (Sheets and Gmail) as a processor of these details.

**Meta pixel, when it is switched on:** in Meta Events Manager > the dataset > Settings, keep “Automatic advanced matching” **off**. The site never passes guest details to Meta, but with that switch on the pixel would read the name, email and phone fields of the forms and send them, which our cookie page says never happens.

**Google Analytics, when it is switched on:** the links of step 9 hold a booking reference. No tracker is loaded on that page, but a guest who goes on to another page and then back would be counted there with the full address. In Google Analytics, open **Admin › Data streams**, choose the web stream, then **Redact data**, switch on **URL query parameters** and enter `ref`, `doc` and `sig`.
