# NeatNest Cleaning

A cleaning company website with an instant quote form and an admin area. Concept project built with Next.js.

## Screenshots

<table>
<tr><td align="center" width="50%"><img src="docs/screenshots/01-cover.jpg" alt="Cover mockup"><br><sub>Cover mockup</sub></td><td align="center" width="50%"><img src="docs/screenshots/02-services.jpg" alt="Services and packages"><br><sub>Services and packages</sub></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshots/03-mobile.jpg" alt="Mobile experience"><br><sub>Mobile experience</sub></td><td align="center" width="50%"><img src="docs/screenshots/04-estimator.jpg" alt="Quote estimator"><br><sub>Quote estimator</sub></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshots/05-admin-dashboard.jpg" alt="Admin dashboard"><br><sub>Admin dashboard</sub></td><td align="center" width="50%"><img src="docs/screenshots/06-gallery.jpg" alt="Gallery"><br><sub>Gallery</sub></td></tr>
</table>

## What it does

- Service and package pages with what is included and what is not
- A filterable photo gallery with a keyboard-friendly lightbox
- A multi-step quote form with live prices, checks on both the browser and the server, rate limiting and basic spam protection
- An admin area at `/admin` where you can view, filter and manage enquiries (cookie-based login)
- Enquiries are saved to a local JSON file, so no database is needed
- Layouts for phone, tablet and desktop

## Built with

Next.js (App Router), React, TypeScript, Tailwind CSS v4 and bcryptjs.

## Run it

Needs Node.js 18 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Set the admin username and password in `.env.local`. The demo defaults are shown on the admin login page.

## Notes

NeatNest is an imaginary business. Enquiries and prices are sample data.

## Author

Built by [Uzair Bacha](https://github.com/bachauzair) at [Bemrix Digital](https://bemrixdigital.com/work).
