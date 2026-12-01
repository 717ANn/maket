# Givingli — Figma Mockup Copy

This project is a copy of a Figma mockup of the Givingli website, built for layout practice.

It is not an official Givingli website and is not affiliated with Givingli Inc.
Brand names, logos and images belong to their respective owners.

## Features

- Desktop layout based on the 1440px mockup
- Responsive layout for tablets and phones (not part of the original mockup)
- Entrance, scroll, hover and parallax animations
- Support for the “reduced motion” system setting
- SVG icon sprite with placeholder icons
- Favicons for desktop, iOS and Android

## Tech Stack

HTML5, CSS3 and vanilla JavaScript. No frameworks or build step.

## Getting Started

1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

Opening `index.html` by double-click will not show the SVG sprite icons,
because browsers block external sprites for local files.

## Project Structure

```text
├── index.html           # Page markup
├── favicon.ico          # Browser tab icon
├── README.md
├── css/
│   └── style.css        # Styles, animations, responsive rules
├── js/
│   └── main.js          # Scroll reveal and parallax
└── assets/
    ├── fonts/           # Inter (SIL Open Font License)
    ├── icons/           # SVG sprite, favicons, web manifest
    └── img/             # Photos, stickers, mockups
```

## Using Icons

```html
<svg class="icon" width="24" height="24" aria-hidden="true">
  <use href="assets/icons/sprite.svg#i-heart"></use>
</svg>
```

- From the mockup: `i-logo`, `i-wordmark`, `i-badge`, `i-instagram`, `i-facebook`, `i-x`
- Placeholders: `i-arrow`, `i-heart`, `i-mail`, `i-gift`, `i-placeholder`

To add an icon, export it from Figma as SVG and copy its `viewBox` and paths into a new
`<symbol id="i-name">` in `sprite.svg`.

## Known Limitations

- Social links point to the platform home pages. Replace them with real profile URLs.
- Some other links are placeholders (`#`).
- The QR code is taken from the mockup as is.
- Text inside device mockups and card illustrations is part of the images.
