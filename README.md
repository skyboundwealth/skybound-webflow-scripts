# Skybound Webflow scripts

Scripts for the Skybound Wealth Webflow site forms. Served from this repository by
[jsDelivr](https://www.jsdelivr.com/), so the Webflow footer only holds a small settings block.

| File | What it does |
|---|---|
| `src/form.js` | Sends forms to the Cloudflare Worker. Spam checks, Turnstile, ad tracking (UTMs), page slug, locale. Shows the Webflow success message. |
| `src/select.js` | Designed dropdowns with search for Select fields. Fills Nationality and Country of Residence lists. Works with Finsweet filters. |
| `src/phone.js` | Dial code with flags inside the phone field. Checks the number. Sends the full number. |
| `src/video-unlock.js` | Soft gate for on-demand videos. On-demand page template only. |
| `src/moneymap.js` | Animated MoneyMap cards (`<skybound-moneymap>`). Only on pages that show them. |
| `src/team-cards.js` | "Meet our people" adviser photo cards: shuffles the photos and swaps photo and blank cards with a circle reveal. Home page only. The layout CSS lives in a Code Embed in the section. |

`dist/` holds the small (minified) copies that Webflow loads. Rebuild them with `./build.sh`.

The Cloudflare Worker code is not in this repository. It lives in Cloudflare.

## Install

Copy `footer-snippet.html` into **Webflow > Site settings > Custom code > Footer code**,
after Consent Pro. Set `workerUrl` and `turnstileSiteKey`.

Order matters: `form.js`, then `select.js`, then `phone.js`.

**Adviser photo cards (home page only):** add this to the page's
**Page settings > Custom code > Before `</body>` tag**. Do not put it in a Code Embed:
the Designer runs embed scripts on the canvas, and this script changes the Collection List.

```html
<script src="https://cdn.jsdelivr.net/gh/skyboundwealth/skybound-webflow-scripts@v1.0.10/src/team-cards.min.js" defer></script>
```

It needs `.team_cards_visual_wrap` > Collection List `.team_cards_visual_list` > items `.team_cards_item`,
each with `.team_cards_face` > image `.team_cards_img`.

## Webflow attributes

**Every form**

| Element | Attribute | Value |
|---|---|---|
| Form (inside the Form Block) | `data-hub-form` | `true` |
| Form (inside the Form Block) | `data-form-key` | the key, like `contact-form` (on CMS templates, link it to the CMS key field) |
| Any empty div *(optional)* | `data-hub-turnstile` | where Turnstile sits. Default: above the submit button block |

Every form needs an email field named `Email` or `email`, and the Webflow success and error blocks.
Webflow's own bot protection must be **off** (Site settings > Apps & Integrations).

**Fields**

| Element | Attribute | Value |
|---|---|---|
| Phone input | `data-phone-picker` | `true`, or a 2-letter code like `ae` to always start there |
| Nationality Select | `data-select-list` | `nationality` |
| Country of Residence Select | `data-select-list` | `country` |
| Any other Select (like Finsweet filters) | `data-select` | `true` |

**On-demand video page** (same key on all)

| Element | Attribute | Value |
|---|---|---|
| Form | `data-unlock` | the key |
| Cover div over the video | `data-unlock-cover` | the key |
| Form section *(optional)* | `data-unlock-hide` | the key |
| Other content *(optional)* | `data-unlock-show` | the key. Shown only on return visits and from the email link, in place of the form |
| Over the video *(optional)* | `data-unlock-reveal` | the key. Hidden while locked. Shown once unlocked: after the form, from the email link, and on return visits |

For `data-unlock-show` and `data-unlock-reveal`, add this to the template's **Inside `<head>` tag** code, so they never flash on screen:

```html
<style>[data-unlock-show]:not(.is-unlocked),[data-unlock-reveal]:not(.is-unlocked){display:none!important;}</style>
```

Email link: `https://.../on-demand/your-webinar?access=KEY`

## Fields sent to Make

Every form field by its Webflow name, plus:

- `form_key`, `page_url`, `page_slug`, `locale`
- `Phone_full`, `Phone_country` (for a phone field named `Phone`)
- `Nationality_country` (for a Nationality field)
- Ad data when present: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id`,
  `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `li_fat_id`, `ttclid`, `landing_page`, `attribution_captured_at`
- `submitted_at` (added by the Worker)

## Settings

All optional except `workerUrl` and `turnstileSiteKey`.

```js
window.SB_CONFIG = {
  workerUrl: 'https://...workers.dev',
  turnstileSiteKey: '...',
  form: {
    trackedParams: ['utm_source', '...'], // address queries to keep
    attributionDays: 30,                  // how long to remember them
    attributionMode: 'last',              // 'last' or 'first' ad visit wins
    sendTimeoutMs: 15000,                 // show the error message after this
    tokenWaitMs: 5000                     // wait for Turnstile on send
  },
  select: {
    searchMin: 10,                        // lists this long or longer get a search box
    nativeOnTouch: true,                  // phones keep the browser's own picker
    maxHeight: 320,
    searchPlaceholder: 'Search...',
    noResults: 'No results',
    hideFromResidence: ['Antarctica', '...'], // replaces the built-in list
    addToResidence: ['Guatemala', 'Kosovo', 'South Sudan']
  },
  phone: {
    defaultCountry: 'gb',
    countryOrder: ['gb', 'ae', 'ch', 'us'],
    invalidMessage: 'Please enter a valid phone number.',
    showFlags: true,
    countryWaitMs: 1500
  },
  video: {
    unlockDays: 30,
    linkParam: 'access'
  }
};
```

## Making a change

1. Edit the file in `src/`.
2. Run `./build.sh` to rebuild the small files in `dist/` (needs esbuild: `npm i -g esbuild`).
3. Commit both, then create a new release (tag) on GitHub, like `v1.0.1`.
4. In the Webflow footer, change `v1.0.0` to `v1.0.1` in the script addresses. Publish.

Webflow loads the files in `dist/`. `src/` is the readable copy to edit.
Old versions keep working, so a bad change can be undone by switching the version number back.

## Known gaps

The Hub country list has no Guatemala, South Sudan, Kosovo or Palestine. These nationalities
currently send `Guatemala`, `South Sudan`, `Kosovo` and `Palestine`. Check what the Hub accepts.

## Locale pop-up (locale.js)

Loads on every page (footer). Opens the Lumos modal `data-modal-target="locale-switcher"` when the
visitor's country does not match the page's locale, after the page transition has finished.

- Country comes from the Worker, once per visit, shared with the phone picker (`src/geo.js`).
- Locales: International (no folder), `uk`, `us`, `eu` (EU 27), `ch` (Switzerland). Others go to International.
- Heading: `data-locale-the` and `data-locale-country`. The recommended card gets `is-active` on
  `.locale_switcher_element` and `.locale_switcher_recommended`.
- The choice (a region, closing the pop-up, or landing on the right locale) is kept 30 days in the `sb_locale` cookie.
- Flags (optional): `SB_CONFIG.locale.flags = { '': url, uk: url, us: url, eu: url, ch: url }` (not needed if the Locales List shows the flags).
- Test: add `?sb-country=fr` to any page address.

## Exit pop-up (exit.js)

Only on pages where it is added (Page settings, before `</body>`), and only for visitors who land
with `?popup=NAME`. Opens the Lumos modal `data-modal-target="exit-NAME"`.

- Desktop: the mouse leaves through the top. Phones: a fast, long scroll up after scrolling 1.5 screens down
  (not a jump to the top).
- Starts watching 4 seconds after the page transition. Landing page only. Once, then not for 30 days.
- Never on top of another pop-up, while typing in a form, or after a form was sent.
- Test: add `&popup-test` to the address to ignore the 30-day memory.

## GTM events (dataLayer)

| Event | Data |
| --- | --- |
| `form_submit` | `form_key`, `form_name` (Webflow form name), `page_slug`, `locale`, `modal` (pop-up id, if the form is in one) |
| `locale_popup_shown` | `popup_trigger` (auto / manual), `locale_current`, `locale_recommended`, `visitor_country` |
| `locale_switch` | `locale_from`, `locale_to`, `locale_recommended`, `visitor_country` |
| `locale_popup_closed` | `locale_current`, `visitor_country` |
| `exit_popup_shown` / `exit_popup_closed` | `popup_name`, `popup_device` (desktop / mobile) |

GA4 only receives these if GTM has a GA4 event tag for them.

## MoneyMap cards (moneymap.js)

Animated MoneyMap screens as one web component. No other scripts needed. About 17 KB gzipped.
Each card loops while it is on screen and pauses when it is not, including when a tab or slider hides it. People who turn off motion see the
finished card. Figures are illustrative.

**On a page that shows cards**, Page settings > Custom code > Before `</body>` tag:

```html
<script src="https://cdn.jsdelivr.net/gh/skyboundwealth/skybound-webflow-scripts@v1.0.9/dist/moneymap.min.js" defer></script>
```

**Each card** is a Code Embed with one line. It fills the width of its parent and keeps its own
shape, like an image, so set the width on the parent (for example, a div that spans 6 columns).

```html
<skybound-moneymap type="networth"></skybound-moneymap>
```

| `type` | Card |
| --- | --- |
| `networth` | Net worth, bars |
| `networth-line` | Net worth, lines |
| `cashflow` | Money in & out, bars |
| `cashflow-line` | Money in & out, lines |
| `builder` | Builder: withdrawal form |
| `events` | Life events |
| `report` | Your report |
| `ipad` | iPad dashboard, with frame |
| `ipad-bare` | iPad dashboard, no frame |
| `ipad-long` | iPad dashboard, then the builder panel (Events, then Withdrawals), with frame |
| `ipad-long-bare` | Same as `ipad-long`, no frame |

Options:

- `static`: show the finished card with no animation. `<skybound-moneymap type="report" static></skybound-moneymap>`
- `aria-label`: replaces the built-in description that screen readers hear.
- `resume`: when the card comes back into view, carry on from where it paused. Without it, the card starts
  again from the beginning each time it is shown (after a scroll, or in tabs or sliders that hide it).

Text uses the page's Open Sans. The cards sit inside a Shadow DOM, so site classes do not change them.
If a page loads the script twice, the second copy does nothing.

