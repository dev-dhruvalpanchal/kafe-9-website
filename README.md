# Kafe 9 — Café Website

A single-page virtual menu website for **Kafe 9**, a café in Dahisar West, Mumbai.
It shows the full menu with photos, lets visitors search dishes and open a detail card, and lists the café address and phone number.

Built with plain HTML, CSS and JavaScript. There is no build step and no framework.

## Live sections

| Section | What it shows |
| --- | --- |
| Hero | Café storefront photo, name and quick "View menu" / "Call us" actions |
| Menu | Search box, category tabs, category banner and 65 dish cards across 11 categories |
| Bestsellers | Four popular picks that open the dish card directly |
| Gallery | Real photos of the café seating, counter and cups |
| Visit | Address, map and phone number |

Menu categories: Cold Drinks, Hot Drinks, Shakes, Sips, Combos, Pizza & Pasta, Sandwiches, Veg / Non-veg Wraps, Quick Bites, Maggi and Bun Maska.

## Features

- **Dark café theme** in deep green, with orange, amber and lime accents.
- **Glass cards and dish detail popup** with photo, description, price and a veg / non-veg dot.
- **Instant search** across all categories.
- **Smooth animations**: hero zoom and parallax, reveal on scroll, card tilt, sliding tab marker, banner cross-fade, and a scale-fade popup.
- **Fully responsive** layout for phone, tablet and desktop.
- **Reduced-motion support**: animations turn off for visitors who ask for less motion.
- **No dependencies to install.** Open `index.html` and it runs.

## Project structure

```
.
├── index.html          Page markup
├── styles.css          Theme, layout and animations
├── app.js              Menu data and page behaviour (start here to edit items)
├── assets/
│   ├── fonts/          Mochi Boom font (display and accent words)
│   └── img/            Café photos, category banners and dish photos
│       └── originals/  Original café screenshots
└── README.md
```

## Run it locally

Open `index.html` in any modern browser.

Or start a small local server:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Edit the menu

All menu content lives in the `MENU` array at the top of `app.js`.

```js
{
  id: 'cold',                       // category id used by the tabs
  name: 'Cold Drinks',              // category name shown on the tab
  group: 'Drinks',                  // tab group
  sub: 'Iced, shaken and poured over ice',
  banner: 'assets/img/cat-cold.jpg',// banner photo for the category
  items: [
    { n: 'Cold Coffee', d: 'Thick blended coffee.', p: 179, veg: true,
      img: DISH('cold-coffee'), tag: 'Bestseller' }
  ]
}
```

- `n` — dish name
- `d` — short description
- `p` — price in rupees
- `veg` — `true` shows a green dot, `false` shows a red dot
- `img` — photo path; `DISH('slug')` points to `assets/img/dishes/<slug>.jpg`
- `tag` — optional label such as `Bestseller`

To add a dish photo, put the image in `assets/img/dishes/` and use its file name (without `.jpg`) in `DISH()`.

To change the address, phone number, map or bestseller cards, edit `index.html`.

## Deploy

The site is static, so any static host works:

- **GitHub Pages**: push this repo, then open *Settings → Pages* and pick the `main` branch root.
- **Netlify / Vercel / Cloudflare Pages**: connect the repo and publish the project root. No build command is needed.

## Important notes

- **Prices and descriptions are placeholders** unless they came from the café's own menu. Replace them with the real menu before going live.
- **Dish photos are stock placeholders.** Replace them with real photos of the café's food.
- **Mochi Boom font licence**: the file in `assets/fonts/` is a demo version for personal use only. Commercial use needs a licence from the font author.
- Opening hours are not listed. The site says "Open daily · call for today's hours". Add real hours once confirmed.

## Credits

- Fonts: Mochi Boom (brand word and accent words), Sora and Jost from Google Fonts.
- Café photos: Kafe 9.
- Dish and banner photos: stock placeholders (Unsplash and Openverse).

## Contact

**Kafe 9**
2, CTS 713 A 713, Nine Square LLP, Ward R/N, Lokmanya Tilak Road,
Near Vitthal Mandir, Dahisar West, Mumbai
Phone: +91 86553 24616
