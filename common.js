/* ==========================================================================
   GIANI ICE CREAM — SHARED HEADER, FOOTER (REF #2), ORDER ONLINE MODAL
   (SWIGGY/ZOMATO), MOBILE DRAWER, SCROLL PROGRESS & REVEAL
   ========================================================================== */
(() => {
  'use strict';

  const D = window.GIANI_DATA;
  const page = document.body.dataset.page || 'home';

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'legacy', label: 'Legacy', href: 'legacy.html' },
    { id: 'menu', label: 'Menu', href: 'menu.html' },
    { id: 'franchise', label: 'Franchise', href: 'franchise.html' },
    { id: 'stores', label: 'Stores', href: 'stores.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' },
  ];

  // Ensure favicon uses provided Giani-Logo.png
  if (!document.querySelector('link[rel="icon"]')) {
    const fav = document.createElement('link');
    fav.rel = 'icon';
    fav.type = 'image/png';
    fav.href = 'assets/giani-logo.png';
    document.head.appendChild(fav);
  }

  // Inject Scroll Progress Bar
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.id = 'scrollProgress';
  document.body.prepend(progress);

  // Inject Shared Header
  const headerHTML = `
    <header class="site-header" id="siteHeader">
      <div class="nav-inner">
        <a href="index.html" class="nav-brand" id="navBrandTarget" aria-label="Giani Ice Cream Home">
          <img src="assets/giani-logo.png" alt="Giani Ice Cream Logo" class="nav-logo-img" />
          <span class="nav-brand-text">
            <strong>Giani</strong>
            <span>Since 1956</span>
          </span>
        </a>
        <div class="nav-right">
          <ul class="nav-links">
            ${NAV_ITEMS.map(
              (n) => `<li><a href="${n.href}" class="${n.id === page ? 'is-active' : ''}">${n.label}</a></li>`
            ).join('')}
          </ul>
          <button type="button" class="btn btn-order nav-order-btn" data-open-order>Order Online</button>
          <button type="button" class="mobile-toggle" id="mobileOpenBtn" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="3" y1="7" x2="21" y2="7"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="17" x2="21" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-nav" id="mobileNav" aria-hidden="true">
      <div class="mobile-nav-panel">
        <div class="mobile-nav-head">
          <a href="index.html" class="nav-brand">
            <img src="assets/giani-logo.png" alt="Giani Ice Cream" class="nav-logo-img" style="width:42px;height:42px;" />
            <span class="nav-brand-text"><strong>Giani</strong><span>Since 1956</span></span>
          </a>
          <button type="button" id="mobileCloseBtn" aria-label="Close menu" style="font-size:1.7rem;color:var(--navy);">&times;</button>
        </div>
        <ul class="mobile-nav-links">
          ${NAV_ITEMS.map(
            (n) => `<li><a href="${n.href}" class="${n.id === page ? 'is-active' : ''}">${n.label}</a></li>`
          ).join('')}
        </ul>
        <button type="button" class="btn btn-order" style="margin-top:auto;width:100%;" data-open-order>Order Online</button>
      </div>
    </div>
  `;
  const headerMount = document.getElementById('headerMount');
  if (headerMount) headerMount.innerHTML = headerHTML;
  else document.body.insertAdjacentHTML('afterbegin', headerHTML);

  // Inject Shared Footer (matching Reference Screenshot #2 in Giani Blue & White!)
  const footerHTML = `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-logo-center">
          <a href="index.html" aria-label="Giani Ice Cream Home">
            <img src="assets/giani-logo.png" alt="Giani Ice Cream Since 1956" />
          </a>
        </div>
        <div class="footer-rule"></div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>About Giani</h4>
            <p>
              Giani Ice Cream is a legendary ice cream brand delighting taste buds since 1956 from Fatehpuri, Chandni Chowk. Known for rich flavours, Royal Rabri-Faluda, Italian gelatos, and 100% vegetarian desserts across India.
            </p>
            <div class="footer-socials-wrap">
              <a href="${D.links.instagram}" target="_blank" rel="noopener" class="social-badge social-ig" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="${D.links.facebook}" target="_blank" rel="noopener" class="social-badge social-fb" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 3h-3a5 5 0 0 0-5 5v3H4v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="${D.links.linkedin}" target="_blank" rel="noopener" class="social-badge social-li" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Get In Touch</h4>
            <ul>
              <li><a href="contact.html">Contact Us</a></li>
              <li>
                <a href="${D.links.phoneHref}" class="footer-contact-line">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.24 1l-2.23 2.2z"/></svg>
                  ${D.links.phone}
                </a>
              </li>
              <li>
                <a href="mailto:${D.links.email}" class="footer-contact-line">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,6 12,13 22,6"/></svg>
                  ${D.links.email}
                </a>
              </li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Get a Franchise</h4>
            <ul>
              <li><a href="franchise.html">Franchise Opportunity</a></li>
              <li>
                <a href="${D.links.phoneHref}" class="footer-contact-line">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.24 1l-2.23 2.2z"/></svg>
                  ${D.links.phone}
                </a>
              </li>
              <li>
                <a href="mailto:${D.links.email}" class="footer-contact-line">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,6 12,13 22,6"/></svg>
                  ${D.links.email}
                </a>
              </li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>More Links</h4>
            <ul>
              <li><a href="legacy.html">Legacy</a></li>
              <li><a href="menu.html">Products &amp; Menu</a></li>
              <li><a href="stores.html">Stores</a></li>
              <li><a href="index.html#media">In Media</a></li>
              <li><a href="#" data-open-order>Order Online</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom-center">
          Copyright &copy; 2026 Giani Ice Cream &nbsp;&middot;&nbsp; Disclaimer &nbsp;&middot;&nbsp; Privacy Policy
        </div>
      </div>
    </footer>
  `;
  const footerMount = document.getElementById('footerMount');
  if (footerMount) footerMount.innerHTML = footerHTML;
  else document.body.insertAdjacentHTML('beforeend', footerHTML);

  // Inject Order Online Modal (Swiggy / Zomato) + Toast
  document.body.insertAdjacentHTML(
    'beforeend',
    `
    <div class="modal-backdrop" id="orderModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="orderModalTitle">
      <div class="modal-box">
        <button type="button" class="modal-close" id="closeOrderModal" aria-label="Close Order Online">&times;</button>
        <img src="assets/giani-logo.png" alt="Giani" style="width:68px;height:68px;margin:0 auto 0.85rem;object-fit:contain;" />
        <h2 id="orderModalTitle" style="font-family:var(--font-display);font-size:1.75rem;color:var(--navy);margin-bottom:0.35rem;">Order Giani Online</h2>
        <p style="font-size:0.92rem;color:var(--ink-muted);">Choose your preferred delivery partner to view nearby Giani Ice Cream outlets and order chilled treats.</p>
        <div class="order-platform-grid">
          <a href="${D.links.zomato}" target="_blank" rel="noopener" class="platform-card platform-card--zomato">
            <strong class="platform-wordmark platform-wordmark--zomato">zomato</strong>
            <span>Find Nearest Outlet &rarr;</span>
          </a>
          <a href="${D.links.swiggy}" target="_blank" rel="noopener" class="platform-card platform-card--swiggy">
            <strong class="platform-wordmark platform-wordmark--swiggy">Swiggy</strong>
            <span>Order Nearby Now &rarr;</span>
          </a>
        </div>
        <div class="nearest-tip" id="nearestTip">
          Both apps automatically sort outlets closest to your delivery address.
          <button type="button" class="nearest-btn" id="detectNearestBtn">Check my nearest Giani hub</button>
        </div>
      </div>
    </div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `
  );

  // Helpers
  window.gianiToast = function (msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2600);
  };

  // Header scroll hide/show & progress bar
  const header = document.getElementById('siteHeader');
  const mNav = document.getElementById('mobileNav');
  const orderModal = document.getElementById('orderModal');
  let lastScrollY = Math.max(0, window.scrollY);
  let headerTicking = false;

  function updateHeaderVisibility() {
    headerTicking = false;
    const y = Math.max(0, window.scrollY);
    if (page !== 'home') header.classList.toggle('is-scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;

    const overlayOpen =
      mNav.classList.contains('is-open') || orderModal.classList.contains('is-open');
    const homeDockThreshold = Math.max(360, (window.innerHeight || 800) * 0.45);
    const nearTop = page === 'home' ? y < homeDockThreshold || !header.classList.contains('is-docked') : y <= 100;

    if (overlayOpen || nearTop) {
      header.classList.remove('is-hidden');
      lastScrollY = y;
      return;
    }

    const delta = y - lastScrollY;
    if (Math.abs(delta) < 8) return;

    if (delta > 0) {
      header.classList.add('is-hidden');
    } else {
      header.classList.remove('is-hidden');
    }
    lastScrollY = y;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!headerTicking) {
        headerTicking = true;
        requestAnimationFrame(updateHeaderVisibility);
      }
    },
    { passive: true }
  );

  // Mobile drawer
  const toggleMobile = (open) => {
    if (open) header.classList.remove('is-hidden');
    mNav.classList.toggle('is-open', open);
    mNav.setAttribute('aria-hidden', String(!open));
  };
  document.getElementById('mobileOpenBtn').addEventListener('click', () => toggleMobile(true));
  document.getElementById('mobileCloseBtn').addEventListener('click', () => toggleMobile(false));
  mNav.addEventListener('click', (e) => { if (e.target === mNav) toggleMobile(false); });

  // Order Online Modal
  const openOrder = (e) => {
    if (e) e.preventDefault();
    toggleMobile(false);
    header.classList.remove('is-hidden');
    orderModal.classList.add('is-open');
    orderModal.setAttribute('aria-hidden', 'false');
  };
  const closeOrder = () => {
    orderModal.classList.remove('is-open');
    orderModal.setAttribute('aria-hidden', 'true');
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-order]')) openOrder(e);
  });
  document.getElementById('closeOrderModal').addEventListener('click', closeOrder);
  orderModal.addEventListener('click', (e) => { if (e.target === orderModal) closeOrder(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeOrder(); toggleMobile(false); }
  });

  // Geolocation nearest-city helper inside Order Online modal
  const HUBS = [
    { name: 'Delhi (West Punjabi Bagh / Connaught Place / Janakpuri)', lat: 28.6692, lng: 77.1277 },
    { name: 'Gurugram (12 outlets)', lat: 28.4595, lng: 77.0266 },
    { name: 'Noida (8 outlets)', lat: 28.5355, lng: 77.3910 },
    { name: 'Faridabad (5 outlets)', lat: 28.4089, lng: 77.3178 },
    { name: 'Ghaziabad (4 outlets)', lat: 28.6692, lng: 77.4538 },
    { name: 'Bengaluru (11 outlets)', lat: 12.9716, lng: 77.5946 },
    { name: 'Bhubaneshwar (9 outlets)', lat: 20.2961, lng: 85.8245 },
    { name: 'Mumbai (3 outlets)', lat: 19.0760, lng: 72.8777 },
    { name: 'Hyderabad (2 outlets)', lat: 17.3850, lng: 78.4867 },
    { name: 'Kolkata (2 outlets)', lat: 22.5726, lng: 88.3639 },
    { name: 'Lucknow (4 outlets)', lat: 26.8467, lng: 80.9462 },
  ];
  document.getElementById('detectNearestBtn').addEventListener('click', () => {
    const tip = document.getElementById('nearestTip');
    if (!navigator.geolocation) {
      tip.textContent = 'Location isn’t available on this browser — Zomato & Swiggy will auto-detect your closest Giani outlet when opened.';
      return;
    }
    tip.textContent = 'Checking nearest Giani hub…';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: la, longitude: lo } = pos.coords;
        let best = HUBS[0];
        let bestD = Infinity;
        for (const h of HUBS) {
          const d = Math.hypot(la - h.lat, lo - h.lng);
          if (d < bestD) { bestD = d; best = h; }
        }
        tip.innerHTML = `Nearest Giani hub: <strong style="color:var(--cobalt);">${best.name}</strong>. Open Zomato or Swiggy above for exact doorstep delivery.`;
      },
      () => {
        tip.textContent = 'Location permission was skipped — Zomato & Swiggy will detect your nearest Giani outlet automatically.';
      },
      { timeout: 6000 }
    );
  });

  // Floating Back-to-Top Button
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'fx-top-btn';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('is-visible', window.scrollY > 420);
  }, { passive: true });

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ambient Floating Bokeh Orbs on Hero Sections
  if (!prefersReduced) {
    document.querySelectorAll('.hero-v4-sticky, .page-hero').forEach((hero) => {
      if (hero.querySelector('.fx-bokeh-layer')) return;
      const layer = document.createElement('div');
      layer.className = 'fx-bokeh-layer';
      layer.setAttribute('aria-hidden', 'true');
      const orbs = [
        { s: 120, l: '8%', t: '18%', d: '11s', dl: '0s' },
        { s: 80, l: '22%', t: '72%', d: '14s', dl: '-3s' },
        { s: 150, l: '78%', t: '14%', d: '13s', dl: '-5s' },
        { s: 95, l: '88%', t: '68%', d: '10s', dl: '-2s' },
        { s: 64, l: '52%', t: '84%', d: '12s', dl: '-4s' },
      ];
      layer.innerHTML = orbs.map(
        (o) => `<span class="fx-orb" style="width:${o.s}px;height:${o.s}px;left:${o.l};top:${o.t};--dur:${o.d};--delay:${o.dl};"></span>`
      ).join('');
      hero.prepend(layer);
    });
  }

  // Staggered Scroll Reveal (auto-applies across key card groups)
  const autoRevealGroups = [
    { sel: '.portal-card', cls: 'fx-reveal-scale' },
    { sel: '.why-card', cls: 'fx-reveal' },
    { sel: '.step-node', cls: 'fx-reveal-scale' },
    { sel: '.format-box', cls: 'fx-reveal' },
    { sel: '.kpi-item', cls: 'fx-reveal-scale' },
    { sel: '.store-row', cls: 'fx-reveal' },
    { sel: '.faq-item', cls: 'fx-reveal' },
  ];

  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    }),
    { threshold: 0.08 }
  );

  function bindReveals() {
    document.querySelectorAll('.reveal').forEach((el, i) => {
      if (!el.style.getPropertyValue('--stagger')) {
        el.style.setProperty('--stagger', `${(i % 4) * 70}ms`);
      }
      io.observe(el);
    });
    autoRevealGroups.forEach(({ sel, cls }) => {
      document.querySelectorAll(sel).forEach((el, i) => {
        if (!el.dataset.fxBound) {
          el.dataset.fxBound = '1';
          el.classList.add(cls);
          el.style.setProperty('--stagger', `${(i % 5) * 75}ms`);
          io.observe(el);
        }
      });
    });
  }
  bindReveals();
  let fxQueued = false;
  new MutationObserver(() => {
    if (!fxQueued) {
      fxQueued = true;
      requestAnimationFrame(() => { fxQueued = false; bindReveals(); });
    }
  }).observe(document.body, { childList: true, subtree: true });

  // Desktop-only subtle 3D tilt on cards & magnetic hover on primary CTA buttons
  if (!prefersReduced && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.portal-card, .why-card, .format-box, .platform-card').forEach((card) => {
      card.classList.add('fx-tilt');
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('is-tilting');
        card.style.transform = `perspective(900px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn-order, .hero-v4-actions .btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
