# BLF Website

Source code for the BLF website.

## Clone the repository

Use an SSH key linked to your GitHub account.

```sh
git clone git@github.com:B-Kosev/blf-web.git
cd blf-web
```

## Local development

The Bulgarian Leadership Forum site is a Bulgarian-language SPA built with
HTML, CSS and JavaScript. Vite handles local development and static builds.
Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for the form URL tests. Run `npm run build` to create the
static site in `dist/`, then `npm run preview` to check it locally.
For deployment, configure the static host to serve `index.html` for SPA
paths such as `/program` and `/registration`. Existing static files should
still be served directly. No application backend is required. For a site
mounted in a subdirectory, pass an absolute base path, for example
`npm run build -- --base=/blf/`.

## GitHub Pages deployment

Changes pushed to `main` deploy to [the GitHub Pages site](https://b-kosev.github.io/blf-web/).
The workflow runs the tests, builds the site with the Pages base path, and
generates static entry pages for direct links. Set the registration options
below as GitHub Actions variables and rerun the workflow to apply changes.

## Pages

| Path | Tab |
| --- | --- |
| `/about` | За Форума |
| `/program` | Програма 2027 |
| `/registration` | Регистрация |
| `/contacts` | Контакти |

The site root opens `/about`. The main menu uses browser history so its
pages support direct links and Back and Forward navigation. Individual
working networks have pages under `/program/networks/`, linked from
`/program#networks`. Edit speaker and host information on the network's detail
page in `index.html`. The program card uses the same information.

Edit the page content in `index.html`. To add a page, add a link with the Vite
base prefix and a matching `<section data-route>` with
an `<h1>` inside `<main>`. `src/main.js` handles navigation and page titles.
The temporary styles are in `src/style.css`.

## Google Forms

Registration at `/registration` shows the pending state until a valid public
form link is configured. To connect a form, copy `.env.example` to `.env.local`
and set the public responder URL.

```dotenv
VITE_GOOGLE_FORM_URL=https://docs.google.com/forms/d/e/FORM_ID/viewform
```

After the application window ends, set `VITE_REGISTRATION_CLOSED=true`.
This shows the closed state and hides the form even if its URL is still configured.

Restart Vite or rebuild the site after changing either setting. For a hosted
build, set the variables in the build environment. The URL is public in
the frontend bundle. Keep credentials and private data out of it.

`src/google-forms.js` converts a full responder URL into an embed URL and
a separate link. A shortened `https://forms.gle/…` URL works as a link only.
The iframe loads on the first visit to registration. Google Forms handles
responses directly. Check the form's responder access before publishing.
