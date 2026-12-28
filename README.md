# Positivus

A responsive landing page for a digital marketing agency, built from the
[Positivus design on Figma](https://www.figma.com/design/gslgzouMn1IqN6poVrxrET/Positivus-Landing-Page-Design--Community-).

**[Live site](https://marwan-mostafa.github.io/positivus-Landing-page/)**

## Features

- Works from small phones (320px) to large screens
- Phone menu, process accordion, testimonials slider and a validated contact form
- Usable with a keyboard, with visible focus and reduced-motion support
- Plain HTML, Tailwind CSS and about 80 lines of JavaScript

The forms are a demo: they check the fields but do not send anything.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | The page |
| `styles/input.css` | Colours, type sizes and shared styles. **Edit this one** |
| `styles/main.css` | Built by Tailwind. Do not edit |
| `scripts/main.js` | Menu, slider and forms |
| `images/` | Logos, icons and illustrations |

## Run it

Serve the folder with any static server (for example the VS Code Live Server extension).

To change the styles or add new Tailwind classes, install Node.js and rebuild the CSS:

```bash
npm install
npm run dev     # rebuild on every change
npm run build   # rebuild once
```

## Credits

Illustrations by Igor Kapustin and vectorjuice on Freepik, as credited in the Figma file.
