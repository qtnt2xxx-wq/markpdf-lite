# MarkPDF Lite

Free, private browser-based **Markdown → PDF** converter. No upload, no server, no account — everything runs 100% client-side in your browser.

## Features
- Paste or type Markdown, get a clean PDF download
- Live preview of rendered Markdown
- Works offline once loaded
- Zero data leaves your device (no backend)

## Run locally
```bash
# Option 1: just open index.html in any modern browser
open index.html

# Option 2: serve locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy
Static site — deploy as-is to GitHub Pages, Cloudflare Pages, Netlify, or any static host.

## Files
- `index.html` — UI shell
- `styles.css` — styling
- `app.js` — Markdown parsing + PDF generation logic

## License
MIT