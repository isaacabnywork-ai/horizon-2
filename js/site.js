/**
 * Smart Energy Solutions Marine Services Ltd. — Public Website Renderer
 * Clean 4-tab layout synced live with admin.html.
 */

(function () {
  'use strict';

  let cms = window.MarisCMS.loadCMSData();
  let activeTechId = 'pays';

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
      if (/less fuel\.?\s+more profit/i.test(formatted)) {
        formatted = formatted.replace(/^(.*?)(less fuel\.?)\s+(more profit\.?)/i, '<span class="hero-line-1">$1<span class="energi-highlight">$2</span></span><br>$3');
      } else if (/lower fuel\.?\s+profitable/i.test(formatted)) {
        formatted = formatted.replace(/^(.*?)(lower fuel\.?)\s+(profitable)/i, '<span class="hero-line-1">$1<span class="energi-highlight">$2</span></span><br>$3');
      } else {
        formatted = formatted.replace(
          /(less fuel|lower fuel|profitable|net-zero|ocean|clean|smart|sustainable)/i,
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
    setText('about-eyebrow', ab.eyebrow || 'About Us');
    setText('about-heading', ab.heading);
    setText('about-lead', ab.lead);
    const parasEl = document.getElementById('about-paragraphs');
    if (parasEl) {
      parasEl.innerHTML = (ab.paragraphs || []).map((p) => `<p class="about-body-p">${esc(p)}</p>`).join('');
    }
    setText('about-cii', ab.ciiNote);
    const transEl = document.getElementById('about-transition');
    if (transEl) {
      transEl.textContent = ab.transition || '';
      transEl.style.display = ab.transition ? '' : 'none';
    }
    const aboutImg = document.getElementById('about-img');
    if (aboutImg && ab.image) aboutImg.src = ab.image;

    const hurdlesEl = document.getElementById('about-hurdles');
    if (hurdlesEl) {
      const hurdles = ab.hurdles || [];
      hurdlesEl.style.display = hurdles.length ? '' : 'none';
      hurdlesEl.innerHTML = hurdles.map((h) => `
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

    tablist.className = 'tech-boxes-grid';
    tablist.innerHTML = list.map((t, idx) => {
      const selected = t.id === activeTechId;
      return `
        <button
          type="button"
          class="tech-box-tab"
          role="tab"
          id="tab-${esc(t.id)}"
          data-tab-id="${esc(t.id)}"
          aria-selected="${selected}"
          tabindex="${selected ? '0' : '-1'}"
        >
          <span class="tech-box-top">
            <span class="tech-box-num">0${idx + 1}</span>
            <span class="tech-box-badge">${esc(t.badge)}</span>
          </span>
          <strong class="tech-box-title">${esc(t.tabLabel)}</strong>
          <span class="tech-box-action">${selected ? 'Viewing details' : 'View details →'}</span>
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
                  <summary>${t.id === 'pays' ? 'Read full Savings-Based Repayment overview +' : 'Read technical overview +'}</summary>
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
      <div class="pays-framework" aria-label="How blended finance and diversification unlock the Savings-Based Repayment Scheme">
        <div class="pays-framework-head">
          <span class="pays-framework-eyebrow">Savings-Based Repayment Architecture</span>
          <h4>Blended finance &amp; project diversification unlock repayment</h4>
        </div>

        <div class="pays-modern-grid">
          <!-- Step 1: Confidence Through Data -->
          <div class="pays-mod-card">
            <span class="pays-step-tag">01 · Predictability</span>
            <h5>Data tightens savings certainty</h5>
            <p class="pays-mod-note">Simulations and real-time monitoring reduce both estimation bias and variance.</p>

            <div class="pays-range-list">
              <div class="pays-range-item">
                <div class="pays-range-top">
                  <span>Baseline Estimate</span>
                  <strong>Wide spread</strong>
                </div>
                <div class="pays-range-track">
                  <div class="pays-range-bar is-wide" style="left:12%; width:76%;"></div>
                  <div class="pays-range-mid" style="left:56%;"></div>
                </div>
              </div>

              <div class="pays-range-item">
                <div class="pays-range-top">
                  <span>Verified Simulation</span>
                  <strong class="is-green">Tight target band</strong>
                </div>
                <div class="pays-range-track">
                  <div class="pays-range-bar is-tight" style="left:28%; width:32%;"></div>
                  <div class="pays-range-mid is-green" style="left:44%;"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 2: Risk Diversification Cards -->
          <div class="pays-mod-card">
            <span class="pays-step-tag">02 · Diversification</span>
            <h5>Risk spread matches investor tiers</h5>
            <p class="pays-mod-note">Blending projects with different return spreads aligns each tranche with the right capital.</p>

            <div class="pays-tier-grid">
              <div class="pays-tier-col">
                <div class="pays-spread-meter"><span style="height:24%; background:#662D90;"></span></div>
                <strong>2%</strong>
                <small>Project A</small>
                <div class="pays-pills">
                  <span class="pays-pill p-senior">Senior</span>
                </div>
              </div>
              <div class="pays-tier-col">
                <div class="pays-spread-meter"><span style="height:44%; background:#523082;"></span></div>
                <strong>4%</strong>
                <small>Project B</small>
                <div class="pays-pills">
                  <span class="pays-pill p-senior">Senior</span>
                  <span class="pays-pill p-mezz">Mezz.</span>
                </div>
              </div>
              <div class="pays-tier-col">
                <div class="pays-spread-meter"><span style="height:70%; background:#239C56;"></span></div>
                <strong>8%</strong>
                <small>Project C</small>
                <div class="pays-pills">
                  <span class="pays-pill p-senior">Senior</span>
                  <span class="pays-pill p-mezz">Mezz.</span>
                  <span class="pays-pill p-eq">Equity</span>
                </div>
              </div>
              <div class="pays-tier-col">
                <div class="pays-spread-meter"><span style="height:96%; background:#FFD93D;"></span></div>
                <strong>12%</strong>
                <small>Project D</small>
                <div class="pays-pills">
                  <span class="pays-pill p-senior">Senior</span>
                  <span class="pays-pill p-mezz">Mezz.</span>
                  <span class="pays-pill p-eq">Equity</span>
                  <span class="pays-pill p-cat">Catalytic</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 3: Capital Stack Ladder -->
          <div class="pays-mod-card">
            <span class="pays-step-tag">03 · Security Stack</span>
            <h5>Structured risk &amp; reward layers</h5>
            <p class="pays-mod-note">Seniority protects conservative lenders while junior layers absorb early-stage risk.</p>

            <ol class="pays-stack-ladder">
              <li class="st-1"><span>Senior Secured Mortgage</span><small>Lowest risk</small></li>
              <li class="st-2"><span>Junior Secured Mortgage</span><small>Priority</small></li>
              <li class="st-3"><span>Mezzanine Debt</span><small>Balanced</small></li>
              <li class="st-4"><span>Unsecured</span><small>Moderate</small></li>
              <li class="st-5"><span>Equity</span><small>Growth</small></li>
              <li class="st-6"><span>First Loss</span><small>Highest return</small></li>
            </ol>
            <div class="pays-stack-axis">
              <span>← Priority Repayment</span>
              <span>Higher Risk &amp; Reward →</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function selectTechTab(tabId, focusTab = false) {
    activeTechId = tabId;
    const tabs = Array.from(document.querySelectorAll('#tech-tablist .tech-box-tab'));
    const panels = Array.from(document.querySelectorAll('#tech-panels [role="tabpanel"]'));

    tabs.forEach((tab) => {
      const active = tab.dataset.tabId === tabId;
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
      const action = tab.querySelector('.tech-box-action');
      if (action) action.textContent = active ? 'Viewing details' : 'View details →';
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
    const tabs = Array.from(document.querySelectorAll('#tech-tablist .tech-box-tab'));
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
