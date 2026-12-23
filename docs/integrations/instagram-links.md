# Tagged links for Instagram

Point B6 of the list of 21 December 2026. Use these links in the Instagram bio and in story link stickers. Every request, flyer and Circle sign-up then reaches the Sheet and welcome@ with its source, for example “Instagram (story)”. Google Analytics shows the same visits under Organic Social, source `instagram`.

> **Swap in the final domain.** These links use the address under review, `https://peak2shores-theta.vercel.app`. When peaks2shores.com points at this site, replace that part of every link with `https://peaks2shores.com`. Keep everything after the domain. The `.vercel.app` address keeps working, so links already posted still count.

## The convention

| Tag            | Value                                                                      | What it says                                                                                                |
| -------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `utm_source`   | `instagram`                                                                | Always this.                                                                                                |
| `utm_medium`   | `bio` or `story`                                                           | Where the link was: the profile’s bio link, or a story’s link sticker.                                      |
| `utm_campaign` | the journey’s address name (`soul-of-sicily`), or a season (`spring-2027`) | What the post was about. Use the journey for a post about one journey, and the season for anything general. |
| `utm_content`  | optional, e.g. `sticker-1`, `frame-3`, `reel-cover`                        | Which story frame or sticker, to compare two in the same campaign. Add it as `&utm_content=frame-3`.        |

Rules: lower case, words joined by hyphens, no spaces or accents. Copy the links exactly. Instagram keeps the tags when it opens the page. If Meta adds its own `fbclid`, that is fine too.

Seasons to use for `utm_campaign`: `winter-2026`, `spring-2027`, `summer-2027`, `fall-2027`, and so on. Use one name per season and keep it the same in bio and stories.

## Home page

| Where               | Link                                                                                                 |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| Bio (this season)   | https://peak2shores-theta.vercel.app/?utm_source=instagram&utm_medium=bio&utm_campaign=winter-2026   |
| Story (this season) | https://peak2shores-theta.vercel.app/?utm_source=instagram&utm_medium=story&utm_campaign=winter-2026 |

When the season changes, change only the last part, for example `utm_campaign=spring-2027`.

The site also has its own link page for the bio, `/links`, which lists the journeys on one screen. To use it as the bio link instead of the home page:

- https://peak2shores-theta.vercel.app/links?utm_source=instagram&utm_medium=bio&utm_campaign=winter-2026

## Each journey

The campaign is the journey's address name, so every request is credited to the journey that brought the guest.

### Swiss Elegance, Italian Lakes & Milanese Flair

| Where | Link                                                                                                                           |
| ----- | ------------------------------------------------------------------------------------------------------------------------------ |
| Bio   | https://peak2shores-theta.vercel.app/journeys/swiss-elegance?utm_source=instagram&utm_medium=bio&utm_campaign=swiss-elegance   |
| Story | https://peak2shores-theta.vercel.app/journeys/swiss-elegance?utm_source=instagram&utm_medium=story&utm_campaign=swiss-elegance |

### Italy Uncovered

| Where | Link                                                                                                                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------- |
| Bio   | https://peak2shores-theta.vercel.app/journeys/italy-uncovered?utm_source=instagram&utm_medium=bio&utm_campaign=italy-uncovered   |
| Story | https://peak2shores-theta.vercel.app/journeys/italy-uncovered?utm_source=instagram&utm_medium=story&utm_campaign=italy-uncovered |

### The Adriatic Collection

| Where | Link                                                                                                                                     |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Bio   | https://peak2shores-theta.vercel.app/journeys/adriatic-collection?utm_source=instagram&utm_medium=bio&utm_campaign=adriatic-collection   |
| Story | https://peak2shores-theta.vercel.app/journeys/adriatic-collection?utm_source=instagram&utm_medium=story&utm_campaign=adriatic-collection |

### Experience La Dolce Vita in Southern Italy

| Where | Link                                                                                                                                                 |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bio   | https://peak2shores-theta.vercel.app/journeys/dolce-vita-southern-italy?utm_source=instagram&utm_medium=bio&utm_campaign=dolce-vita-southern-italy   |
| Story | https://peak2shores-theta.vercel.app/journeys/dolce-vita-southern-italy?utm_source=instagram&utm_medium=story&utm_campaign=dolce-vita-southern-italy |

### The Soul of Sicily

| Where | Link                                                                                                                           |
| ----- | ------------------------------------------------------------------------------------------------------------------------------ |
| Bio   | https://peak2shores-theta.vercel.app/journeys/soul-of-sicily?utm_source=instagram&utm_medium=bio&utm_campaign=soul-of-sicily   |
| Story | https://peak2shores-theta.vercel.app/journeys/soul-of-sicily?utm_source=instagram&utm_medium=story&utm_campaign=soul-of-sicily |

### The Rhythm of Southern Africa

| Where | Link                                                                                                                                                 |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bio   | https://peak2shores-theta.vercel.app/journeys/rhythm-of-southern-africa?utm_source=instagram&utm_medium=bio&utm_campaign=rhythm-of-southern-africa   |
| Story | https://peak2shores-theta.vercel.app/journeys/rhythm-of-southern-africa?utm_source=instagram&utm_medium=story&utm_campaign=rhythm-of-southern-africa |

### China Reimagined

| Where | Link                                                                                                                               |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Bio   | https://peak2shores-theta.vercel.app/journeys/china-reimagined?utm_source=instagram&utm_medium=bio&utm_campaign=china-reimagined   |
| Story | https://peak2shores-theta.vercel.app/journeys/china-reimagined?utm_source=instagram&utm_medium=story&utm_campaign=china-reimagined |

## Where the source shows up

- **The Sheet and the email to welcome@.** Every request carries two sources. **Source** is this visit, for example “Instagram (story)”, with its five UTM fields. **First source** is where the guest first came from, which is kept for 90 days. A guest who first found Peaks2Shores on Google and later came back from a story shows both.
- **Google Analytics 4:** Reports → Acquisition → Traffic acquisition. Use _Session source / medium_ (`instagram / story`, `instagram / bio`) or _Session campaign_ (the journey or the season). This only counts visitors who accepted the cookie banner.
- **Meta Events Manager:** the pixel's events (PageView, Lead, CompleteRegistration). This also only counts visitors who accepted the cookie banner.

## Paid posts

For paid Instagram or Facebook ads, set the tags in Ads Manager’s _URL parameters_: `utm_source=instagram&utm_medium=paid_social&utm_campaign=<journey or season>`. The Sheet then reads “Instagram (paid)”. Meta adds `fbclid` on its own.
