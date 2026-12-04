# Kim Philip Lonzame — Portfolio

A simple, modern single-page portfolio built with plain HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

## Files

```
portfolio/
├── index.html     → page structure
├── assets/        → profile photo and certificate PDFs
├── css/style.css  → all styling
├── js/data.js     → your content (name, bio, skills, projects, links)
└── js/main.js     → renders content and handles navigation
```

## Customize

Edit `js/data.js` to change text, links, skills, projects and experience. To swap the
profile photo, replace the file in `assets/` and update the `photo` path in `js/data.js`.

Colors and typography live at the top of `css/style.css` in the `:root` variables.

Deploy the folder as static files on GitHub Pages, Vercel or Netlify.
