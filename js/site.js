/**
 * Smart Energy Solutions Marine Services Ltd. — Public Website Renderer
 * Clean 4-tab layout synced live with admin.html.
 */

(function () {
  'use strict';

  let cms = window.MarisCMS.loadCMSData();
  let activeTechId = 'wind';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const toast = document.getElementById('site-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.hidden = true; }, 3500);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val ?? '';
  }

  function renderSite() {
    window.MarisCMS.applyThemeVariables(cms.theme);
    document.title = `${cms.brand.name} — ${cms.brand.tagline}`;

    // Brand
    const brandDisplay = cms.brand.name.endsWith('.') ? cms.brand.name : `${cms.brand.name}.`;
    setText('brand-name', brandDisplay);
    setText('brand-name-mobile', brandDisplay);
    setText('footer-brand-name', brandDisplay);

    // Hero
    setText('hero-eyebrow', cms.hero.eyebrow);
    const titleEl = document.getElementById('hero-title');
    if (titleEl) {
      let formatted = esc(cms.hero.title);
      if (/lower fuel\.?\s+profitable/i.test(formatted)) {
        formatted = formatted.replace(/^(.*?)(lower fuel\.?)\s+(profitable)/i, '<span class="hero-line-1">$1<span class="energi-highlight">$2</span></span><br>$3');
      } else {
        formatted = formatted.replace(
          /(lower fuel|profitable|net-zero|ocean|clean|smart|sustainable)/i,
          '<span class="energi-highlight">$1</span>'
        );
      }
      titleEl.innerHTML = formatted;
    }
    setText('hero-subtitle', cms.hero.subtitle);
    setText('hero-cta-primary-text', cms.hero.primaryCtaLabel);
    const pCta = document.getElementById('hero-cta-primary');
    if (pCta) pCta.setAttribute('href', cms.hero.primaryCtaHref || '#technologies');
    const sCta = document.getElementById('hero-cta-secondary');
    if (sCta) {
      sCta.textContent = cms.hero.secondaryCtaLabel;
      sCta.setAttribute('href', cms.hero.secondaryCtaHref || '#about');
    }
    const heroImg = document.getElementById('hero-bg-img');
    if (heroImg && cms.hero.backgroundImage) heroImg.src = cms.hero.backgroundImage;

    // Home Statements (Vision, Mission, Value Proposition)
    const hs = cms.homeStatements || {};
    setText('vision-title', hs.visionTitle || 'Vision');
    setText('vision-statement', hs.visionStatement);
    setText('mission-title', hs.missionTitle || 'Mission');
    setText('mission-statement', `“${hs.missionStatement || ''}”`);
    setText('valueprop-title', hs.valuePropTitle || 'Value Proposition');
    setText('valueprop-statement', hs.valuePropStatement);

    // About Section
    const ab = cms.about || {};
    setText('about-eyebrow', ab.eyebrow || 'About');
    setText('about-heading', ab.heading);
    setText('about-lead', ab.lead);
    setText('about-cii', ab.ciiNote);
    setText('about-transition', ab.transition);
    const aboutImg = document.getElementById('about-img');
    if (aboutImg && ab.image) aboutImg.src = ab.image;

    const hurdlesEl = document.getElementById('about-hurdles');
    if (hurdlesEl) {
      hurdlesEl.innerHTML = (ab.hurdles || []).map((h) => `
        <article class="hurdle-card">
          <span class="hurdle-num">${esc(h.number)}</span>
          <h3>${esc(h.title)}</h3>
          <p>${esc(h.description)}</p>
        </article>
      `).join('');
    }

    // 3 Energy Technologies Tabs
    renderTechTabs();

    // Contact & Footer
    setText('contact-address', cms.settings.address);
    const emailEl = document.getElementById('contact-email');
    if (emailEl) {
      emailEl.textContent = cms.settings.email;
      emailEl.href = `mailto:${cms.settings.email}`;
    }
    setText('contact-phone', cms.settings.phone);
    setText('footer-copyright', (cms.settings.copyright || '').toUpperCase());
  }

  function renderTechTabs() {
    const tablist = document.getElementById('tech-tablist');
    const panelsWrap = document.getElementById('tech-panels');
    if (!tablist || !panelsWrap) return;

    const list = cms.technologies || [];
    if (!list.some((t) => t.id === activeTechId) && list[0]) activeTechId = list[0].id;

    tablist.innerHTML = list.map((t, idx) => {
      const selected = t.id === activeTechId;
      return `
        <button
          type="button"
          class="initiative-tab"
          role="tab"
          id="tab-${esc(t.id)}"
          data-tab-id="${esc(t.id)}"
          aria-selected="${selected}"
          tabindex="${selected ? '0' : '-1'}"
        >
          <span class="tab-index">0${idx + 1}</span>
          ${esc(t.tabLabel)}
        </button>
      `;
    }).join('');

    panelsWrap.innerHTML = list.map((t) => {
      const selected = t.id === activeTechId;
      const metrics = (t.metrics || []).map((m) => `
        <div class="mini-metric">
          <strong>${esc(m.value)}</strong>
          <span>${esc(m.label)}</span>
        </div>
      `).join('');
      const highlights = (t.highlights || []).map((h) => `<li>${esc(h)}</li>`).join('');
      const detailParagraphs = String(t.details || '')
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((p) => `<p>${esc(p)}</p>`)
        .join('');

      return `
        <div
          role="tabpanel"
          id="panel-${esc(t.id)}"
          aria-labelledby="tab-${esc(t.id)}"
          data-panel-id="${esc(t.id)}"
          ${selected ? '' : 'hidden="until-found"'}
        >
          <div class="initiative-panel-card">
            <div class="initiative-copy">
              <span class="initiative-status">${esc(t.badge)}</span>
              <h3>${esc(t.title)}</h3>
              <p class="initiative-summary">${esc(t.summary)}</p>
              <div class="initiative-mini-metrics">${metrics}</div>
              <div class="tech-benefits-block">
                <h4 class="tech-subhead">${t.id === 'pays' ? 'Principal Benefits' : 'Key Highlights'}</h4>
                <ul class="initiative-highlights-pills">${highlights}</ul>
              </div>
              ${detailParagraphs ? `
                <details class="initiative-brief-toggle">
                  <summary>${t.id === 'pays' ? 'Read full PAYS overview +' : 'Read technical overview +'}</summary>
                  <div class="initiative-desc">${detailParagraphs}</div>
                </details>
              ` : ''}
            </div>
            <div class="initiative-media">
              <img src="${esc(t.image)}" alt="${esc(t.title)}">
              <span class="initiative-media-chip">${esc(t.badge)}</span>
            </div>
          </div>
          ${t.id === 'pays' ? renderPaysDiagramHTML() : ''}
        </div>
      `;
    }).join('');

    bindTechTabEvents();
  }

  function renderPaysDiagramHTML() {
    return `
      <div class="pays-framework" aria-label="Blended finance and project diversification can unlock PAYS">
        <div class="pays-framework-head">
          <span class="pays-framework-eyebrow">PAYS Financing Framework</span>
          <h4>Blended finance and project diversification can unlock PAYS</h4>
        </div>

        <div class="pays-panels-grid">
          <!-- Panel 1: Simulations -->
          <div class="pays-panel">
            <h5>Simulations provide confidence in expected savings</h5>
            <div class="pays-sim-stack">
              <div class="pays-sim-box">
                <span class="pays-sim-label">Lower Mean Bias</span>
                <svg viewBox="0 0 220 92" class="pays-svg" aria-label="Distribution curve shifting left to green expected savings">
                  <line x1="8" y1="82" x2="212" y2="82" stroke="#D8CFE4" stroke-width="1.5"/>
                  <path d="M22,82 C55,82 78,50 105,22 C125,8 148,42 198,82 Z" fill="#D9D5E2" opacity="0.85"/>
                  <path d="M16,82 C36,80 54,18 76,18 C98,18 118,58 178,82 Z" fill="#239C56" opacity="0.9"/>
                  <line x1="112" y1="24" x2="80" y2="24" stroke="#662D90" stroke-width="2.2" marker-end="url(#pays-arrow)"/>
                  <defs>
                    <marker id="pays-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6 Z" fill="#662D90"/>
                    </marker>
                  </defs>
                </svg>
              </div>
              <div class="pays-sim-box">
                <span class="pays-sim-label">Reduced Uncertainty Spread</span>
                <svg viewBox="0 0 220 92" class="pays-svg" aria-label="Distribution curve narrowing into tighter green confidence band">
                  <line x1="8" y1="82" x2="212" y2="82" stroke="#D8CFE4" stroke-width="1.5"/>
                  <path d="M24,82 C62,78 86,28 110,20 C134,28 158,78 196,82 Z" fill="#D9D5E2" opacity="0.85"/>
                  <path d="M74,82 C88,78 96,12 110,12 C124,12 132,78 146,82 Z" fill="#239C56" opacity="0.92"/>
                  <line x1="48" y1="44" x2="82" y2="48" stroke="#662D90" stroke-width="2" marker-end="url(#pays-arrow)"/>
                  <line x1="172" y1="44" x2="138" y2="48" stroke="#662D90" stroke-width="2" marker-end="url(#pays-arrow)"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Panel 2: Spread & Investor Seniority -->
          <div class="pays-panel">
            <h5>Spread defines risk for each investor tier &amp; seniority</h5>
            <div class="pays-curves-row">
              <div class="pays-curve-col">
                <svg viewBox="0 0 60 36" class="pays-curve-svg" aria-hidden="true">
                  <path d="M4,33 C18,33 22,5 30,5 C38,5 42,33 56,33" fill="none" stroke="#662D90" stroke-width="2"/>
                  <line x1="30" y1="5" x2="30" y2="33" stroke="#D8CFE4" stroke-dasharray="2,2"/>
                </svg>
                <span class="pays-curve-pct">2%</span>
                <strong>Project A</strong>
              </div>
              <div class="pays-curve-col">
                <svg viewBox="0 0 60 36" class="pays-curve-svg" aria-hidden="true">
                  <path d="M4,33 C14,33 19,8 30,8 C41,8 46,33 56,33" fill="none" stroke="#662D90" stroke-width="2"/>
                  <line x1="30" y1="8" x2="30" y2="33" stroke="#D8CFE4" stroke-dasharray="2,2"/>
                </svg>
                <span class="pays-curve-pct">4%</span>
                <strong>Project B</strong>
              </div>
              <div class="pays-curve-col">
                <svg viewBox="0 0 60 36" class="pays-curve-svg" aria-hidden="true">
                  <path d="M4,33 C10,12 18,9 30,9 C42,9 50,12 56,33" fill="none" stroke="#239C56" stroke-width="2"/>
                  <line x1="30" y1="9" x2="30" y2="33" stroke="#D8CFE4" stroke-dasharray="2,2"/>
                </svg>
                <span class="pays-curve-pct">8%</span>
                <strong>Project C</strong>
              </div>
              <div class="pays-curve-col">
                <svg viewBox="0 0 60 36" class="pays-curve-svg" aria-hidden="true">
                  <path d="M4,33 C14,31 20,7 30,7 C40,7 44,24 56,33" fill="none" stroke="#FFD93D" stroke-width="2.4"/>
                  <line x1="30" y1="7" x2="30" y2="33" stroke="#D8CFE4" stroke-dasharray="2,2"/>
                </svg>
                <span class="pays-curve-pct">12%</span>
                <strong>Project D</strong>
              </div>
            </div>

            <table class="pays-matrix">
              <tbody>
                <tr>
                  <th>Senior finance</th>
                  <td><span class="pays-check">✓</span></td>
                  <td><span class="pays-check">✓</span></td>
                  <td><span class="pays-check">✓</span></td>
                  <td><span class="pays-check">✓</span></td>
                </tr>
                <tr>
                  <th>Mezzanine</th>
                  <td></td>
                  <td><span class="pays-check">✓</span></td>
                  <td><span class="pays-check">✓</span></td>
                  <td><span class="pays-check">✓</span></td>
                </tr>
                <tr>
                  <th>Equity</th>
                  <td></td>
                  <td></td>
                  <td><span class="pays-check">✓</span></td>
                  <td><span class="pays-check">✓</span></td>
                </tr>
                <tr>
                  <th>Catalytic equity</th>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td><span class="pays-check is-gold">✓</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Panel 3: Security Vessel Capital Stack -->
          <div class="pays-panel">
            <h5>Security &amp; Capital Stack</h5>
            <div class="pays-vessel-wrap">
              <svg viewBox="0 0 360 155" class="pays-vessel-svg" role="img" aria-label="Vessel capital stack diagram from Senior secured mortgage on the left (lower risk) to First loss on the right (higher risk)">
                <!-- Bridge & funnel -->
                <rect x="22" y="32" width="14" height="32" rx="2" fill="#662D90"/>
                <rect x="40" y="20" width="10" height="44" rx="2" fill="#662D90"/>
                <rect x="54" y="40" width="12" height="24" rx="2" fill="#662D90"/>
                <rect x="14" y="60" width="60" height="8" rx="2" fill="#662D90"/>
                <!-- Tanker domes -->
                <path d="M22,74 A32,26 0 0,1 86,74 Z" fill="#662D90" opacity="0.88"/>
                <path d="M90,74 A26,24 0 0,1 142,74 Z" fill="#523082" opacity="0.9"/>
                <path d="M146,74 A24,24 0 0,1 194,74 Z" fill="#239C56" opacity="0.92"/>
                <path d="M198,74 A24,24 0 0,1 246,74 Z" fill="#4BB577" opacity="0.9"/>
                <path d="M250,74 A22,22 0 0,1 294,74 Z" fill="#BFE5CE"/>
                <!-- Hull segments -->
                <path d="M10,74 L88,74 L88,118 L24,118 Q12,118 10,74 Z" fill="#662D90"/>
                <rect x="89" y="74" width="55" height="44" fill="#523082"/>
                <rect x="145" y="74" width="51" height="44" fill="#239C56"/>
                <rect x="197" y="74" width="51" height="44" fill="#4BB577"/>
                <rect x="249" y="74" width="47" height="44" fill="#FFD93D"/>
                <path d="M297,74 L350,74 Q346,104 334,118 L297,118 Z" fill="#2A1D38"/>
                <!-- Segment labels -->
                <text x="51" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">Senior</text>
                <text x="51" y="101" text-anchor="middle" font-size="7" fill="#FFFFFF">secured</text>
                <text x="51" y="110" text-anchor="middle" font-size="7" fill="#FFFFFF">mortgage</text>

                <text x="116" y="92" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">Junior</text>
                <text x="116" y="101" text-anchor="middle" font-size="7" fill="#FFFFFF">secured</text>
                <text x="116" y="110" text-anchor="middle" font-size="7" fill="#FFFFFF">mortgage</text>

                <text x="170" y="96" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">Mezzanine</text>
                <text x="170" y="106" text-anchor="middle" font-size="7" fill="#FFFFFF">debt</text>

                <text x="222" y="101" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">Unsecured</text>

                <text x="272" y="101" text-anchor="middle" font-size="8" font-weight="700" fill="#662D90">Equity</text>

                <text x="320" y="101" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">First loss</text>

                <!-- Risk & reward arrow -->
                <line x1="16" y1="136" x2="340" y2="136" stroke="#662D90" stroke-width="1.8" marker-end="url(#pays-arrow)"/>
                <text x="180" y="150" text-anchor="middle" font-size="9.5" font-weight="600" fill="#662D90">Risk and reward</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function selectTechTab(tabId, focusTab = false) {
    activeTechId = tabId;
    const tabs = Array.from(document.querySelectorAll('#tech-tablist .initiative-tab'));
    const panels = Array.from(document.querySelectorAll('#tech-panels [role="tabpanel"]'));

    tabs.forEach((tab) => {
      const active = tab.dataset.tabId === tabId;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (active) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (focusTab) tab.focus();
      }
    });
    panels.forEach((panel) => {
      if (panel.dataset.panelId === tabId) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', 'until-found');
    });
  }

  function bindTechTabEvents() {
    const tabs = Array.from(document.querySelectorAll('#tech-tablist .initiative-tab'));
    const panels = Array.from(document.querySelectorAll('#tech-panels [role="tabpanel"]'));

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectTechTab(tab.dataset.tabId));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          selectTechTab(tabs[next].dataset.tabId, true);
        }
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => selectTechTab(panel.dataset.panelId));
    });
  }

  function bindGlobalEvents() {
    // Sticky header glass transition
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      header?.classList.toggle('is-scrolled', window.scrollY > 30);
    }, { passive: true });

    // Active nav pill tracking on scroll
    const navLinks = Array.from(document.querySelectorAll('.primary-nav a'));
    const sectionOrder = [
      { navId: 'home', el: document.getElementById('section-hero') },
      { navId: 'about', el: document.getElementById('about') },
      { navId: 'technologies', el: document.getElementById('technologies') },
      { navId: 'contact', el: document.getElementById('contact') }
    ].filter((s) => s.el);

    const setActiveNav = (navId) => {
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${navId}`));
    };

    const updateActiveNav = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
      for (const sec of sectionOrder) {
        const top = sec.el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = sec.navId;
      }
      // If scrolled to the very bottom, highlight Contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        current = 'contact';
      }
      setActiveNav(current);
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
    navLinks.forEach((a) => {
      a.addEventListener('click', () => {
        const target = (a.getAttribute('href') || '').replace('#', '');
        if (target) setActiveNav(target);
      });
    });

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const toggle = document.getElementById('mobile-menu-toggle');
    const closeDrawer = () => {
      if (drawer) drawer.hidden = true;
      toggle?.setAttribute('aria-expanded', 'false');
    };
    toggle?.addEventListener('click', () => {
      if (drawer) drawer.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
    });
    document.getElementById('mobile-drawer-close')?.addEventListener('click', closeDrawer);
    document.getElementById('mobile-drawer-backdrop')?.addEventListener('click', closeDrawer);
    drawer?.querySelectorAll('.drawer-link').forEach((l) => l.addEventListener('click', closeDrawer));

    // Contact form -> saves to Admin Panel Inquiries
    document.getElementById('partner-contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      window.MarisCMS.saveInquiry({
        type: fd.get('type') || 'General Inquiry',
        name: fd.get('name'),
        organization: fd.get('organization'),
        email: fd.get('email'),
        message: fd.get('message')
      });
      e.target.reset();
      showToast('Thank you! Your message has been sent.');
    });

    // Live cross-tab sync with admin.html
    window.addEventListener('storage', (e) => {
      if (e.key === window.MarisCMS.STORAGE_KEY) {
        cms = window.MarisCMS.loadCMSData();
        renderSite();
        showToast('Site updated live from Admin Panel.');
      }
    });

    // Live side-by-side iframe preview updates from admin.html (before publishing)
    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'maris-cms-preview' && e.data.data) {
        cms = e.data.data;
        renderSite();
        if (e.data.scrollTo) {
          document.getElementById(e.data.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSite();
    bindGlobalEvents();
  });
})();
