# Shivesh K. Roy — Academic website

Live website: [shiveshroy.github.io](https://shiveshroy.github.io/)

This is a simple static website hosted on GitHub Pages. The HTML files contain the text and links, the CSS file controls the design, and the JavaScript file controls the theme switch.

## File guide

### Pages and design

| File | What it controls |
| --- | --- |
| [`index.html`](index.html) | Homepage: biography, research interests, recent news, PhD thesis, publications, preprints, and contact information. Keep this filename because GitHub Pages uses it as the default homepage. |
| [`gga.html`](gga.html) | Teaching page: Gems in Graph Algorithms, including the course description, schedule, syllabus, prerequisites, learning outcomes, resources, and evaluation scheme. GGA stands for Gems in Graph Algorithms. |
| [`links.html`](links.html) | Interesting Links page, including research advice and useful resources. |
| [`site.css`](site.css) | Shared visual design: colors in both themes, fonts, spacing, image sizes, navigation, and responsive layouts. |
| [`theme.js`](theme.js) | The light/dark mode toggle and saving the visitor's theme preference. |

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
| Add a publication, preprint, news item, or update the contact address | [`index.html`](index.html) |
| Update the course syllabus, classroom, schedule, assignments, or lecture material | [`gga.html`](gga.html) |
| Add an interesting resource | [`links.html`](links.html) |
| Adjust fonts, colors, spacing, or picture sizes | [`site.css`](site.css) |
| Change the theme-switch behavior | [`theme.js`](theme.js) |
| Replace the profile photograph or thesis cover | Update both the WebP and fallback image files, preserving their filenames. |

To adjust the thesis cover on desktop, search for `@media screen and (min-width: 851px)` in `site.css`. Inside this block, keep the width of the right-hand column in `.thesis-layout` and the `max-width` of `.thesis-cover-link, .thesis-cover` equal.

To open a content hyperlink in a new tab, use `target="_blank" rel="noopener noreferrer"` on its HTML anchor. Keep navigation links and same-page section jumps in the current tab.

## How to publish changes

1. Open the relevant file on GitHub and click the pencil icon.
2. Find the text or CSS rule and make the change.
3. Click **Commit changes**, write a short description, and commit to the `main` branch.
4. Check [Actions](https://github.com/ShiveshRoy/shiveshroy.github.io/actions) for the GitHub Pages deployment.
5. Refresh the live website. If your browser still shows older styling, use Ctrl + Shift + R.

The website files refer to each other by name, and the HTML names determine public page URLs. Avoid renaming or moving them without updating all references and preserving existing public links.
