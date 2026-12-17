# TS Tutoring Services | DeepStride Technologies

Version 8 — source-code cleanup of Version 7.

## Run locally

Extract the ZIP and open `index.html` in a browser, or serve the folder with `python -m http.server 8000` and visit `http://localhost:8000`. No build step or dependencies are needed.

## Project structure

```text
index.html       Homepage, programmes, fees, gallery and booking form
resources.html   Learning centre and filter controls
css/style.css    Shared styling, responsive layouts and tile interactions
js/app.js        Booking form and interactive programme/fee/schedule tiles
js/library.js    Resource filters, search and card rendering
js/papers.js     Catalogue of nine paper/memo sets
assets/          Logo, founder, learner and study photographs
README.md        Setup and maintenance notes
```

## Maintenance

- Edit page content in the HTML files. Update branding and layout in `css/style.css`. The stylesheet retains its original cascade order to avoid unintended visual changes.
- Add or edit individual paper entries in `js/papers.js`; the library automatically derives its filter options. The remaining grade collections link to external publisher archives. No exam PDFs are bundled.
- The booking form prepares a WhatsApp message, including selected tile options. It does not send automated email. A server-side or hosted form integration is needed for email notifications; never put API secrets in browser scripts.

## Before launch

Verify client email spelling, fees, founder details, privacy notice and retention practices. The learner photographs are retained as requested; confirm appropriate publication permissions with the client. The omitted business profile PDF is not included. Verify external resource links, test mobile and desktop interactions, and confirm any email integration before production deployment.

## Changes in this release

Separated CSS and JavaScript into dedicated directories, formatted source files, split library rendering into named functions and retained the Version 7 content, images, tile actions and resource catalogue. No intentional visual redesign or backend change.

## Version 9 — client review dashboard

Open `dashboard.html` directly for the private review prototype. It is intentionally not linked from the public navigation. Choose Illustrative data or This browser only, and change the reporting period. To try local counts, serve the extracted folder with `python -m http.server 8000`, visit the home and learning centre pages, then visit `/dashboard.html` on the same origin. The local counts use browser storage, not a shared backend; they do not identify unique people, completed downloads, delivered WhatsApp messages or confirmed bookings. Storage can be unavailable in private browsing or file URLs. No form contents are stored by the analytics. Before public deployment, remove the review dashboard and tracking script or replace with a properly secured analytics integration, privacy notice and appropriate consent controls. Learner records, fee tracking and attendance are roadmap items only.
