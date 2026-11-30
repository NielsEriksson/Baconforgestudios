# Baconforge Studios website

A responsive React + Vite portfolio starter for Baconforge Studios.

## Included
- Homepage with studio introduction and game portfolio
- Reusable game detail route at `/games/:slug`
- Consulting page with services and inquiry form
- Responsive navigation and mobile layout
- Uploaded Baconforge Studios logo

## Run locally
1. Install Node.js (18+ recommended).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Customize before publishing
1. Open `src/main.jsx`.
2. Replace the `games` array with your real game titles, descriptions, status, platforms, and feature lists. Each slug creates its own page, e.g. `/games/your-game`.
3. The studio contact email is set to `baconforgestudios@gmail.com`.
4. Replace placeholder artwork blocks with your actual key art, screenshots, and trailer embeds.
5. Update the About/studio copy and consulting services to reflect the services you actually offer.

## Contact form note
The current form uses a `mailto:` link. It prepares an email in the visitor's email application; it does not submit to a server. For a production form that submits directly, connect Formspree, Basin, Netlify Forms, or your own API endpoint.

## Build
Run `npm run build`. The production site is generated in `dist/`.


## Publish on Netlify (manual deploy)
1. Install Node.js 18 or newer.
2. In this project folder, run `npm install`.
3. Run `npm run build`.
4. Open the `dist` folder created by Vite.
5. Sign in to Netlify and use Netlify Drop / manual deploy to upload the contents of `dist` (not the whole source project).
6. Netlify will provide a temporary `*.netlify.app` address. You can change the site name in Site configuration, then add a custom domain if you own one.

The `public/_redirects` file is included so React Router pages such as `/games/last-orbit`, `/games/bacon-queens`, and `/consulting` continue to work when opened directly or refreshed.

## Publish with GitHub (automatic deploys)
Upload the project folder to a GitHub repository, then import that repository in Netlify. Set build command to `npm run build` and publish directory to `dist`. Netlify will rebuild and publish whenever you push changes.


## Publish on GitHub Pages (prepared for this project)

1. Create a **public** repository named `NielsEriksson.github.io` under the GitHub account `NielsEriksson`.
   This makes the site publish at `https://nielseriksson.github.io/` and keeps the site at the domain root when you later connect your custom domain.
2. Upload the contents of this project folder to the repository root. Upload the `.github` folder too.
3. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Open the **Actions** tab. The `Deploy Baconforge Studios to GitHub Pages` workflow should run after the files are pushed to `main`.
5. When the workflow succeeds, visit `https://nielseriksson.github.io/`.
6. The `public/404.html` fallback keeps React Router pages such as `/games/last-orbit`, `/games/bacon-queens`, and `/consulting` working when directly opened or refreshed.

The project uses Vite's default `/` base path, appropriate for a `username.github.io` user site and for a custom domain at the root.

### Connect a custom domain later

After purchasing `baconforgestudios.com`, add it in **Settings → Pages → Custom domain** first. Then configure the DNS records at your domain registrar as GitHub instructs. Do not change DNS until GitHub has accepted the custom domain.
