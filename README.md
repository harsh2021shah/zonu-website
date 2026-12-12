# ZONU! website

The public website for **ZONU!**, a fast tactical card game for groups of friends. It introduces the game, explains the rules, and sends visitors to the App Store and Google Play. It also hosts the support form, account deletion form, privacy policy and terms that the app stores require.

It's a static site: plain HTML, CSS and JavaScript with no build step, published with GitHub Pages at **https://zonu.societalpro.com** (a temporary home until the final domain is ready). Forms are delivered by [Web3Forms](https://web3forms.com).

**Status:** ZONU! is a free-to-play beta and isn't in the app stores yet, so the download buttons show "Coming soon". See [TODO.md](TODO.md) for everything planned for later (new domain, store links, end of beta, legal review).

## The game in brief

Four forces: ⚔️ **Army**, ⚓ **Navy**, ✈️ **Air** and ⚡ **Cyber**. Each player gets 7 cards and plays a card that matches the active force, the number or the action. The first player to empty their hand wins the round. Private rooms hold 2–8 players and include voice chat, text chat and emoji reactions.

The game itself (app, server and rules engine) lives in the separate game project. This repo only contains the website.

## Pages

| File | What it is |
|---|---|
| `index.html` | Landing page: hero, how it works, the deck, features, how to play, download, FAQ |
| `support.html` | Support form (Web3Forms) |
| `delete-account.html` | Account deletion request form (Web3Forms). Google Play requires this page. |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of use |
| `404.html` | "Page not found" page that GitHub Pages serves for unknown URLs |

## Project layout

```
css/
  bootstrap.min.css, style.css, style-2.css   Axino theme (style-2 = the purple "App Landing" colours;
                                              style.css is trimmed to the styles these pages use, see TODO.md)
  animate.css, aos.css, swiper.min.css,       theme dependencies, imported by style.css
  tm-bs-mp.css, tm-utility-classes.css
  zonu.css                                    everything specific to ZONU! (logo, cards, phone mockups, forms, legal pages)
js/
  config.js        store links + Web3Forms key  ← the only file you normally edit
  main.js          menus, sticky header, FAQ, carousels, scroll animations, store links
  forms.js         sends the support and deletion forms to Web3Forms
  swiper.min.js, aos.js, gsap.min.js, ScrollTrigger.min.js, splitType.js   libraries
images/            background shapes from the theme, store icons, favicon, social share image
.nojekyll          tells GitHub Pages to serve files as they are
CNAME              custom domain for GitHub Pages (zonu.societalpro.com)
robots.txt, sitemap.xml
TODO.md            things to do later
```

## Settings

All settings are in [js/config.js](js/config.js):

```js
window.ZONU_CONFIG = {
  appStoreUrl: "",                          // App Store listing URL
  playStoreUrl: "",                         // Google Play listing URL
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY" // from web3forms.com
};
```

- **Store links:** while a URL is empty, its buttons show "Coming soon" and link to the download section. As soon as you add the URL, every App Store or Google Play button on every page links to it.
- **Web3Forms key:** create a free access key at [web3forms.com](https://web3forms.com) with the inbox that should receive support and deletion requests. The key is meant to be public (it can only send mail to that inbox), so it's fine in this public repo. In the Web3Forms dashboard, restrict the key to the website's domain. Until a key is set, the forms show a "not connected yet" message instead of sending.

## Branding

The site uses the theme's font and colours for now: **Urbanist** (Google Fonts), purple `#8D56FA` and background `#0D0A1C`. The colours of the four forces are set at the top of [css/zonu.css](css/zonu.css) (`--force-army`, `--force-navy`, `--force-air`, `--force-cyber`). The theme colours are in [css/style-2.css](css/style-2.css).

The cards, phone screens and logo are built in HTML/CSS, so text and colours can be changed without editing images. When real app screenshots are ready, they can replace the phone mockups in `index.html`.

## Preview locally

Open `index.html` directly in a browser, or serve the folder so links behave exactly as they will online:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Publish on GitHub Pages

1. Push this repo to GitHub.
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. The site goes live at `https://<user>.github.io/<repo>/` within a minute or two. Every push to `main` republishes it.
5. The custom domain is set in the [CNAME](CNAME) file (`zonu.societalpro.com`). Under **Custom domain**, check that it matches, and enable **Enforce HTTPS**. Moving to a new domain later is covered in [TODO.md](TODO.md).

## Editing tips

- The header and footer are repeated in each HTML page. If you change a menu link or footer link, update it in every page.
- Placeholders that must be filled in are highlighted in yellow on the page (`<mark class="todo">`). Search the HTML for `class="todo"` to find them.
- Update the "Last updated" date at the top of `privacy.html` and `terms.html` whenever you change them.

## Later

Open items (new domain, store links, end of beta, legal review, removed template styles) are tracked in [TODO.md](TODO.md).

## Credits

- Layout and styles: **Axino** HTML template ("App Landing" home page), used under its commercial licence. Only the files this site uses are included.
- Libraries: [Bootstrap](https://getbootstrap.com) (MIT), [Swiper](https://swiperjs.com) (MIT), [AOS](https://github.com/michalsnik/aos) (MIT), [GSAP + ScrollTrigger](https://gsap.com) (GSAP standard licence), [SplitType](https://github.com/lukePeavey/SplitType) (MIT).
- Font: [Urbanist](https://fonts.google.com/specimen/Urbanist) (SIL Open Font License).
