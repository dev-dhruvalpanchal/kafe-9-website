<div align="center">

# Kafe 9

**A dark, glassmorphic virtual menu for a café in Dahisar West, Mumbai.**

Coffee · Shakes · Pizza · Maggi

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![No build step](https://img.shields.io/badge/build_step-none-ff7a2f?style=flat-square)](#-run-it-locally)
[![Responsive](https://img.shields.io/badge/responsive-mobile_·_tablet_·_desktop-d9f24f?style=flat-square&labelColor=07110e)](#-screenshots)
[![Made for Kafe 9](https://img.shields.io/badge/made_for-Kafe_9-07110e?style=flat-square&labelColor=ff7a2f)](#-contact)

[Menu](#-the-menu) · [Screenshots](#-screenshots) · [Run locally](#-run-it-locally) · [Edit the menu](#-edit-the-menu) · [Deploy](#-deploy)

</div>

---

<p align="center">
  <img src="docs/screenshots/hero.jpg" alt="Kafe 9 home page with the café storefront at night" width="100%">
</p>

## About

**Kafe 9** is a single-page menu website that lets guests browse the full menu with photos, search for a dish, and call the café to order.
It is built with plain HTML, CSS and JavaScript. There is no framework, no build step and nothing to install.

---

## Highlights

- **Dark café theme** in deep green, with orange, amber and lime accents taken from the café's own sign and lighting.
- **Glass cards and a dish popup** with the photo, description, price and a veg / non-veg dot.
- **Instant search** across all sections and dishes.
- **65 dishes in 11 sections**, each with its own photo and banner.
- **Smooth animations**: hero zoom and parallax, reveal on scroll, card tilt, a sliding tab marker, banner cross-fade and a scale-fade popup.
- **Fully responsive** layout for phone, tablet and desktop.
- **Reduced-motion support**: animations turn off for visitors who ask for less motion.
- **No dependencies.** Open `index.html` and the site runs.

---

## Screenshots

<div align="center">

### Home

<img src="docs/screenshots/hero.jpg" alt="Home hero with the Kafe 9 storefront" width="100%">

<table>
<tr>
<td width="50%"><img src="docs/screenshots/mobile-hero.jpg" alt="Kafe 9 home page on a phone"></td>
<td width="50%"><img src="docs/screenshots/mobile-menu.jpg" alt="Kafe 9 menu on a phone"></td>
</tr>
</table>

<p><sub><b>Mobile</b> — home and menu on a phone</sub></p>

### Menu

<img src="docs/screenshots/menu.jpg" alt="Menu with category tabs, search box, section banner and dish cards" width="100%">

<table>
<tr>
<td width="50%">
<img src="docs/screenshots/dish-modal.jpg" alt="Dish detail popup for Iced Doppio">
<p align="center"><sub><b>Dish popup</b> — photo, description, price and call button</sub></p>
</td>
<td width="50%">
<img src="docs/screenshots/bestsellers.jpg" alt="Bestsellers section with four dish cards">
<p align="center"><sub><b>Bestsellers</b> — four popular picks that open the dish popup</sub></p>
</td>
</tr>
<tr>
<td width="50%">
<img src="docs/screenshots/gallery.jpg" alt="Gallery with photos of café seating, counter and Kafe 9 cups">
<p align="center"><sub><b>Gallery</b> — real photos of the café</sub></p>
</td>
<td width="50%">
<img src="docs/screenshots/visit.jpg" alt="Visit section with address, phone number and map">
<p align="center"><sub><b>Visit</b> — address, phone number and map</sub></p>
</td>
</tr>
</table>

</div>

---

## The menu

| Section | Items | Section | Items |
| :-- | :--: | :-- | :--: |
| Cold Drinks | 6 | Sandwiches | 9 |
| Hot Drinks | 9 | Veg & Non-veg Wraps | 4 |
| Shakes | 4 | Quick Bites | 9 |
| Sips | 4 | Maggi | 5 |
| Combos | 1 | Bun Maska | 4 |
| Pizza & Pasta | 10 | **Total** | **65** |

---

## Run it locally

Open `index.html` in any modern browser.

Or start a small local server:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

---

## Edit the menu

All menu content lives in the `MENU` array at the top of `app.js`.

```js
{
  id: 'cold',                        // category id used by the tabs
  name: 'Cold Drinks',               // category name shown on the tab
  group: 'Drinks',                   // tab group
  sub: 'Iced, shaken and poured over ice',
  banner: 'assets/img/cat-cold.jpg', // banner photo for the category
  items: [
    {
      n: 'Cold Coffee',
      d: 'Thick blended coffee with milk and a touch of sweetness.',
      p: 179,
      veg: true,
      img: DISH('cold-coffee'),
      tag: 'Bestseller'
    }
  ]
}
```

| Field | Meaning |
| :-- | :-- |
| `n` | Dish name |
| `d` | Short description |
| `p` | Price in rupees |
| `veg` | `true` shows a green dot, `false` shows a red dot |
| `img` | Photo path; `DISH('slug')` points to `assets/img/dishes/<slug>.jpg` |
| `tag` | Optional label such as `Bestseller` or `Chef's pick` |

To add a dish photo, put the image in `assets/img/dishes/` and use its file name (without `.jpg`) in `DISH()`.

To change the address, phone number, map or bestseller cards, edit `index.html`.

---

## Project structure

```
.
├── index.html            Page markup
├── styles.css            Theme, layout and animations
├── app.js                Menu data and page behaviour (start here to edit items)
├── assets/
│   ├── fonts/            Mochi Boom font (brand word and accent words)
│   └── img/              Café photos, category banners and dish photos
│       └── originals/    Original café screenshots
├── docs/
│   └── screenshots/      Screenshots used in this README
└── README.md
```

---

## Deploy

The site is static, so any static host works.

| Host | Steps |
| :-- | :-- |
| **GitHub Pages** | Push this repo, then open *Settings → Pages* and pick the `main` branch root. |
| **Netlify** | Connect the repo and publish the project root. No build command. |
| **Vercel** | Import the repo, choose "Other" and leave the build command empty. |
| **Cloudflare Pages** | Connect the repo and leave the build command empty. |

---

## Good to know

> [!IMPORTANT]
> **Prices and descriptions are placeholders** unless they came from the café's own menu. Replace them with the real menu before going live.

- **Dish photos are stock placeholders.** Replace them with real photos of the café's food.
- **Mochi Boom font licence**: the file in `assets/fonts/` is a demo version for personal use only. Commercial use needs a licence from the font author.
- **Opening hours are not listed.** The site says "Open daily · call for today's hours". Add real hours once confirmed.

---

## Credits

- **Fonts**: Mochi Boom for the brand word and accent words, Sora and Jost from Google Fonts.
- **Café photos**: Kafe 9.
- **Dish and banner photos**: stock placeholders from Unsplash and Openverse.
- **Screenshots**: captured from the live site.

---

## Contact

<div align="center">

**Kafe 9**
2, CTS 713 A 713, Nine Square LLP, Ward R/N, Lokmanya Tilak Road,
Near Vitthal Mandir, Dahisar West, Mumbai
Phone: **+91 86553 24616**

</div>
