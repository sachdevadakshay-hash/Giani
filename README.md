# Giani Ice Cream — Website Redesign (Since 1956)

Modern, responsive multi-page website built for **Original Giani Ice Cream (`gianiicecream.in`)** using vanilla HTML, CSS, and JavaScript.

## Pages
- **`index.html`** — Snappy scroll-shrinking logo hero over rich scoop photography, heritage intro featuring S. Gurbachan Singh & Shri Taranjit Singh, right-to-left looping **Our Range**, left-to-right looping **In Media & Videos**, and navigation portals
- **`legacy.html`** — Minimalistic interactive 6-chapter story slideshow (`1956` → `Today`) with keyboard arrow and swipe support
- **`menu.html`** — Frameless looping range strip, category filters, live search, flavour detail modal, and direct Swiggy/Zomato order links
- **`franchise.html`** — **Why Giani?** 5-card section, dotted 5-step franchise journey, interactive outlet formats (`Kiosk`, `Small Outlet`, `Large Outlet`), agreement terms, enquiry form, and FAQs
- **`stores.html`** — Animated count-up KPIs (`150+` stores, `20` states & UTs, `55+` cities, `26` Delhi stores), regional filter, city search, and India network map modal
- **`contact.html`** — Head office details (`West Punjabi Bagh, New Delhi`), official social links, Order Online CTA, and contact form
- **`media.html`** — Redirects cleanly to `index.html#media`

## Features
- Brand palette matched to `assets/giani-logo.png` (`#040F2C` navy, `#092FBA` cobalt, `#34B3D1` cyan, white)
- Smart hide-on-scroll-down / reappear-on-scroll-up navigation bar
- **Order Online** modal with Zomato & Swiggy links and geolocation hub detector
- Mobile-optimised responsive layouts (tested at `360px` and `390px`)
- GPU-accelerated animations & micro-interactions respecting `prefers-reduced-motion`

## Run Locally
Open `index.html` directly, or run a local server inside this folder:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.
