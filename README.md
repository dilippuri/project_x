# Aviator Light - product website

Static marketing site for **Aviator Light** by **ABCD Ltd**. Plain HTML, CSS and a small
JavaScript file: no build step, no framework, no cookies, no third-party requests.

## Pages

| File           | Purpose                                                  |
| -------------- | -------------------------------------------------------- |
| `index.html`   | Home: hero, features, colour picker, interactive demo, installation steps, pricing, demo form |
| `product.html` | Gallery, highlights, finishes, installation details, full specifications, FAQ |
| `about.html`   | Company story, principles, contact details               |
| `privacy.html` | Privacy policy                                           |
| `terms.html`   | Terms of use                                             |
| `404.html`     | Not-found page                                           |

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Before going live: replace the placeholders

Search the project for each value and replace it everywhere (VS Code: Ctrl+Shift+H).

| Placeholder                                   | Replace with                          | Where                                    |
| --------------------------------------------- | ------------------------------------- | ---------------------------------------- |
| `https://www.example.com`                     | Your real domain                      | All `.html`, `robots.txt`, `sitemap.xml` |
| `enquiry@example.com`                         | Your business email                   | All `.html`                              |
| `Registered office address, City, State, PIN` | Registered address                    | `about.html`, `privacy.html`, `terms.html` |
| `919460793983`                                | WhatsApp number (country code, no `+`) | All `.html`                              |
| `instagram.com/abcd`, `linkedin.com/company/abcd` | Real social profile URLs          | All `.html`                              |

Also review:

- **Specifications** (`product.html#specs`), the stats on `index.html` and the installation
  details (projection, mounting height, plug-in vs hard-wired, box contents) are realistic
  placeholders. Confirm every figure with engineering. Do not claim voice-assistant
  compatibility or certifications until they are approved.
- **Privacy policy and terms** are a starting template. Have them reviewed by a lawyer.
- **Images** in `assets/img/` are vector illustrations. Replace with real product photos
  (see below).

## Replacing images

Keep the same file names and you won't need to touch the HTML, or update the `src`,
`width`, `height` and `alt` attributes if you change them.

| File                      | Shown as                   | Recommended photo        |
| ------------------------- | -------------------------- | ------------------------ |
| `aviator-hero.svg`        | Home hero, gallery         | 2400 x 1500, light on a dark wall |
| `aviator-workspace.svg`   | Lifestyle shot above a desk | 2400 x 1500             |
| `aviator-profile.svg`     | Side view, installation    | 2400 x 1800, or a mounting diagram |
| `aviator-app.svg`         | App screenshot / mock      | 2400 x 1800              |
| `aviator-detail.svg`      | Close-up of base and touch dimmer | 2400 x 1800       |
| `og-image.png`            | Link preview (WhatsApp, LinkedIn) | exactly 1200 x 630 |
| `logo.svg`, `icon-512.png`| Logo, favicon, app icon    | SVG and 512 x 512 PNG    |

For photos, export **WebP or AVIF at ~2400px wide, under 300 KB** (e.g. with
[Squoosh](https://squoosh.app)). Photograph on a dark grey background so the images blend
into the page.

The fixture in the "Colours" and "Try it" sections is inline SVG driven by
`assets/js/main.js`, so it recolours live; leave it as is or restyle it.

## Base colours

The six finishes are defined in three places; keep them in step when you add, rename or
recolour one:

1. `assets/css/main.css`: the `.sw-*` swatch classes.
2. The swatch buttons (`data-finish`, `data-color`, `aria-label`) in the Colours section of
   `index.html` and `product.html`.
3. The "Preferred base colour" options in the demo form, and the "Base colours" row in the
   specs.

A chosen colour also pre-selects that option in the demo form, so it arrives in the
WhatsApp message.

## Installation guide

The four steps are in the `#install` section of `index.html`, and the fuller version
(plug-in vs hard-wired, mounting height) is in `product.html#installation`. A short
installation video would strengthen this further: upload it to YouTube and link it from
there, or add a self-hosted `<video>` and allow its source under `media-src` in the CSP.

## How enquiries work

- **Floating button, "Get a quote" buttons**: open WhatsApp with a pre-filled message.
- **"Email for a quote"**: opens the visitor's email app with a subject and template.
- **Demo request form**: validated in the browser, then opens WhatsApp with all the details
  formatted. Nothing is stored or sent to a server, so there is no database to secure.

To also receive form submissions by email, add a form service such as Formspree or
Netlify Forms, and add its domain to `form-action` and `connect-src` in the
Content-Security-Policy (see below).

## Going live

### 1. Buy the domain

Any registrar works (GoDaddy, Namecheap, Hostinger, Cloudflare). Prefer `.com` or `.in`.

### 2. Choose hosting

The site is static, so free tiers are enough:

| Host                 | Cost  | Config file used | Notes                                     |
| -------------------- | ----- | ---------------- | ----------------------------------------- |
| **Netlify**          | Free  | `_headers`       | Drag-and-drop the folder at app.netlify.com/drop |
| **Cloudflare Pages** | Free  | `_headers`       | Fastest in India, free SSL                |
| **Vercel**           | Free  | `vercel.json`    | Import the Git repository                 |
| **Shared hosting (cPanel)** | Paid | `.htaccess` | Upload everything to `public_html/`    |

All four serve `404.html` automatically and add HTTPS with a free certificate.

### 3. Connect the domain

In the host's dashboard add your domain, then at the registrar set the DNS records the host
shows you (usually an `A` record for the root and a `CNAME` for `www`). Wait for the
certificate to be issued, then confirm `https://` loads.

### 4. After launch

1. Submit `https://your-domain/sitemap.xml` in
   [Google Search Console](https://search.google.com/search-console).
2. Test link previews with the
   [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and by sending the
   link on WhatsApp.
3. Run [PageSpeed Insights](https://pagespeed.web.dev) and
   [securityheaders.com](https://securityheaders.com).
4. Create a Google Business Profile with the same name, address and phone.

## Security

The hosting configs set a strict Content-Security-Policy (no inline scripts or styles, no
external resources), HSTS, `X-Frame-Options`, `nosniff`, a referrer policy and a
permissions policy. If you add analytics, fonts, a map or a form service, add its domain to
the matching CSP directive in **all three** files: `_headers`, `vercel.json`, `.htaccess`.

Keep inline `style="..."` attributes and inline `<script>` code out of the HTML; the CSP
blocks them. (The `application/ld+json` block is data, not script, and is allowed.)

## Structure

```
.
├── index.html, product.html, about.html, privacy.html, terms.html, 404.html
├── assets/
│   ├── css/main.css      # design tokens at the top (:root) - colours, radius, fonts
│   ├── js/main.js        # menu, scroll reveal, live demo, demo form
│   └── img/
├── site.webmanifest, robots.txt, sitemap.xml
└── _headers, vercel.json, .htaccess   # hosting configs
```

To change the accent colour, edit `--accent` in `assets/css/main.css`.
