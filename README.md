# dotbox website

Static website for dotbox, built for Cloudflare Pages.

## Files
- `index.html` — page content
- `styles.css` — layout, colors, responsive design, and animations
- `script.js` — mobile navigation, FAQ accordions, animation, and waitlist email behavior
- `assets/favicon.svg` — browser icon

## Deploy
Upload all files to the root of the GitHub repository connected to Cloudflare Pages.

Cloudflare Pages settings:
- Framework preset: None
- Build command: leave blank
- Build output directory: `/`

## Waitlist form
The current form opens a pre-addressed email to `info@dotbox.app`.
Later, it can be connected to Mailchimp, ConvertKit, Formspree, or a Cloudflare Pages Function.


## Version 2
Added the founders photo, expanded About Us story, individual bios, and Our Promise section.


## Version 3
Added cache-busting query strings so the updated founder-section styles load immediately.


## Version 4
Moved the founder photo to the repository root to prevent folder-upload issues in GitHub.
