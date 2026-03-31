# UAS Integration into Airspace SMS — Quick Reference Guide

A React + Vite single-page application by [PAI Consulting](https://paiconsulting.com) for aviation safety professionals. Explains how commercial and military drone proliferation creates new hazard categories that legacy SMS frameworks (14 CFR Part 5) may not address.

## Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

Built to `dist/`. Configured for GitHub Pages deployment under the `keith-PAI` org at `/uas-integration-into-airspace-sms/`.

## Squarespace iframe Embed

This app supports auto-resizing when embedded in an iframe. The app sends its height to the parent window via `postMessage`.

### In the Squarespace Code Block

Paste this alongside the iframe element:

```html
<iframe
  src="https://keith-pai.github.io/uas-integration-into-airspace-sms/"
  width="100%"
  frameborder="0"
  style="border: none; overflow: hidden;"
></iframe>

<script>
  window.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'resize') {
      document.querySelector('iframe').style.height = e.data.height + 'px';
    }
  });
</script>
```

The app (App.jsx) already includes the sender side — a `useEffect` that broadcasts `{ type: 'resize', height: document.body.scrollHeight }` on load, window resize, and DOM mutations via `ResizeObserver`.

## Print / PDF

The "Download PDF" button triggers `window.print()`. A print stylesheet hides navigation, renders all sections vertically, and adjusts colors for white background with PAI branding.
