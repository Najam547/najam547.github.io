# Najam Rehman — Developer Portfolio

Personal portfolio website for **Najam Rehman** (BS Artificial Intelligence Student at UO & Python Developer), prepared for free static hosting on **GitHub Pages** at `https://najam547.github.io/`.

## Structure

```text
najam547.github.io/
├── index.html          # Semantic HTML5 + SEO metadata + JSON-LD
├── css/
│   └── style.css       # Dark charcoal theme, responsive grid & animations
├── js/
│   └── main.js         # Navigation, filters, project modal, GitHub API & contact launcher
├── assets/
│   └── favicon.svg     # Custom SVG monogram icon
├── .nojekyll           # Disables Jekyll processing on GitHub Pages
├── robots.txt          # Search crawler rules
├── sitemap.xml         # Sitemap for https://najam547.github.io/
└── README.md
```

## Local Preview

Run a local static server from inside this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Publishing to GitHub Pages (`https://najam547.github.io/`)

1. Create a **public** repository on GitHub named **`najam547.github.io`** under the `Najam547` account.
2. Initialize Git inside this project folder and push to `main`:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Deploy personal portfolio website"
   git remote add origin https://github.com/Najam547/najam547.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and visit **`https://najam547.github.io/`**.
