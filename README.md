# Shivesh K. Roy — Academic website

Live website: [shiveshroy.github.io](https://shiveshroy.github.io/)

This is a simple static website hosted on GitHub Pages. The HTML files contain the text and links, the CSS file controls the design, and the JavaScript files handle the theme switch, expandable sections, and optional website analytics.

## File guide

### Pages and design

| File | What it controls |
| --- | --- |
| [`index.html`](index.html) | Homepage: biography, research interests, recent news, PhD thesis, publications, preprints, academic service, and contact information. Keep this filename because GitHub Pages uses it as the default homepage. |
| [`gga.html`](gga.html) | Teaching page: Gems in Graph Algorithms, including the course description, schedule, syllabus, prerequisites, readings, and evaluation scheme. GGA stands for Gems in Graph Algorithms. |
| [`talks.html`](talks.html) | Selected talks, slides, recordings, and additional conference slides. |
| [`links.html`](links.html) | Interesting Links page, including research advice and useful resources. |
| [`site.css`](site.css) | Shared visual design: colors in both themes, fonts, spacing, image sizes, navigation, and responsive layouts. |
| [`navigation.js`](navigation.js) | Highlights Home, Publications, or Contact as readers move through the homepage. |
| [`theme.js`](theme.js) | The light/dark mode toggle and saving the visitor's theme preference. |
| [`disclosures.js`](disclosures.js) | Controls for the thesis summary, additional readings, and expanding all topic descriptions. Individual descriptions, advice, the postal address, and assessment sections use native HTML details elements. |
| [`analytics.js`](analytics.js) | Google Analytics 4 and cookieless GoatCounter integration with shared privacy settings available by direct link. |
| [`analytics.css`](analytics.css) | Styles for the optional analytics settings panel in both themes. |

### Images

| File | What it contains |
| --- | --- |
| [`profile.webp`](profile.webp) | Optimized profile photograph displayed by modern browsers. |
| [`profile.jpg`](profile.jpg) | Profile photograph used as a fallback if WebP is unsupported. |
| [`thesis-cover.webp`](thesis-cover.webp) | Optimized, higher-resolution thesis cover currently displayed on the homepage. |
| [`thesis.png`](thesis.png) | Original thesis cover image, used as a fallback. |
| [`thesis-thumb.webp`](thesis-thumb.webp) | Earlier, smaller thesis-cover thumbnail; not referenced by the current pages. |
| [`favicon.png`](favicon.png) | Small website icon shown in browser tabs and bookmarks. |

### Repository configuration

| File | What it controls |
| --- | --- |
| `.nojekyll` | Empty configuration marker telling GitHub Pages to serve the static files without Jekyll processing. Keep it unchanged. |
| `README.md` | This file guide for maintaining the website; not part of the homepage layout. |

## Common edits

| To change… | Edit… |
| --- | --- |
| Update publications, preprints, news, reviewing roles, or the contact address | [`index.html`](index.html) |
| Update the course syllabus, classroom, schedule, assignments, or lecture material | [`gga.html`](gga.html) |
| Add a talk or recording | [`talks.html`](talks.html) |
| Add an interesting resource | [`links.html`](links.html) |
| Adjust fonts, colors, spacing, or picture sizes | [`site.css`](site.css) |
| Change the theme-switch behavior | [`theme.js`](theme.js) |
| Replace the profile photograph or thesis cover | Update both the WebP and fallback image files, preserving their filenames. |

The lecture schedule in `gga.html` opens by default. To add a lecture, copy a row inside the schedule’s `<tbody>` and update the number, date, and topic. When notes are available, link the topic to the notes.

Recent News is a single, fully visible list. If you bring back the optional `#older-news` disclosure, its count will update automatically, just like the count for `#more-advice`. On the course page, `#readings` opens the reference lists, and the topic menu opens the selected description.

To adjust the thesis cover on desktop, search for `@media screen and (min-width: 851px)` in `site.css`. Inside this block, keep the width of the right-hand column in `.thesis-layout` and the `max-width` of `.thesis-cover-link, .thesis-cover` equal.

To open a content hyperlink in a new tab, use `target="_blank" rel="noopener noreferrer"` on its HTML anchor. Keep navigation links and same-page section jumps in the current tab.

## How to publish changes

1. Open the relevant file on GitHub and click the pencil icon.
2. Find the text or CSS rule and make the change.
3. Click **Commit changes**, write a short description, and commit to the `main` branch.
4. Check [Actions](https://github.com/ShiveshRoy/shiveshroy.github.io/actions) for the GitHub Pages deployment.
5. Refresh the live website. If your browser still shows older styling, use Ctrl + Shift + R.

The website files refer to each other by name, and the HTML names determine public page URLs. Avoid renaming or moving them without updating all references and preserving existing public links.

## Website analytics

The four HTML pages load `analytics.js` and `analytics.css`. The GA4 stream is `G-GYT1HV6H2E`. The cookieless GoatCounter endpoint is `https://shiveshroy.goatcounter.com/count`. Both services load without an automatic consent notice. Google Analytics uses regional consent defaults: analytics cookies are not enabled by default in the EEA, UK and Switzerland (including listed outermost regions); limited cookieless measurement may be sent there. Elsewhere analytics storage is enabled by default. GoatCounter counts page paths without visitor cookies. Prior choices are retained. The [analytics settings](https://shiveshroy.github.io/#analytics-settings) panel is available by direct link. Keep the footer free of analytics controls on existing and future pages. Explicit opt-out or Global Privacy Control blocks both tags. Advertising signals and personalization remain disabled in the site configuration. Regional defaults are not a comprehensive legal compliance assessment. To change the GA4 stream, edit the `measurementId` constant in `analytics.js`; to change GoatCounter, edit `goatCounterEndpoint`. For a future custom domain, update the hostname check as well (it intentionally prevents local previews from affecting the live analytics). Add both shared files to any new page.

After a test visit where analytics is enabled, check Google Analytics → Reports → Realtime and the [GoatCounter dashboard](https://shiveshroy.goatcounter.com/). Dashboard visibility is controlled in each analytics account; this site does not display visitor statistics.
