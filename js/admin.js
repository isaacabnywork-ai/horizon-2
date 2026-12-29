/**
 * Smart Energy Solutions Marine Services Ltd. — WordPress-Style Admin CMS
 * Edits window.MarisCMS data live and syncs across tabs via localStorage.
 */

(function () {
  'use strict';

  let cms = window.MarisCMS.loadCMSData();
  let inquiries = window.MarisCMS.loadInquiries();
  let currentView = location.hash.replace('#', '') || 'dashboard';

  const PRESETS = [
    { name: 'Smart Energy Brand', primaryNavy: '#662D90', secondaryTeal: '#239C56', accentEmerald: '#239C56', accentGold: '#FFD93D', surfaceLight: '#F7F5FA' },
    { name: 'Energi Editorial', primaryNavy: '#0A0101', secondaryTeal: '#04022C', accentEmerald: '#3344DD', accentGold: '#ABA234', surfaceLight: '#F7F7F7' },
    { name: 'Oceanic Authority', primaryNavy: '#071C2E', secondaryTeal: '#0B4F6C', accentEmerald: '#0F9D8F', accentGold: '#D99B26', surfaceLight: '#F4F7FA' },
    { name: 'Nordic Maritime', primaryNavy: '#0A2540', secondaryTeal: '#1B5E7A', accentEmerald: '#00A896', accentGold: '#E0A458', surfaceLight: '#F2F6F9' }
  ];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('admin-toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 3200);
  }

  function pushPreview(scrollSection) {
    const frame = document.getElementById('live-preview-frame');
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage({
      type: 'maris-cms-preview',
      data: cms,
      scrollTo: scrollSection || null
    }, '*');
  }

  function markDirty() {
    const b = document.getElementById('unsaved-badge');
    if (b) b.hidden = false;
    pushPreview();
  }

  function publishAll() {
    window.MarisCMS.saveCMSData(cms);
    const b = document.getElementById('unsaved-badge');
    if (b) b.hidden = true;
    updateTopbarMeta();
    pushPreview();
    showToast('Published! All changes are live.');
  }

  function updateTopbarMeta() {
    const ti = document.getElementById('topbar-initials');
    if (ti) ti.textContent = cms.brand.logoInitials || 'SES';
    const ts = document.getElementById('topbar-site-name');
    if (ts) ts.textContent = cms.brand.name || 'Site Admin';
    const newCount = inquiries.filter((i) => i.status === 'New').length;
    document.getElementById('sidebar-inq-count').textContent = String(newCount);
    const savedEl = document.getElementById('last-saved-label');
    if (savedEl && cms.meta?.lastUpdated) {
      savedEl.textContent = `Saved ${new Date(cms.meta.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
  }

  function switchView(view) {
    currentView = view;
    location.hash = view;
    document.querySelectorAll('.wp-menu-item').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });
    document.getElementById('wp-sidebar')?.classList.remove('is-open');
    renderView();
    const sectionMap = { home: 'home', about: 'about', technologies: 'technologies', settings: 'contact', customizer: 'home' };
    if (sectionMap[view]) pushPreview(sectionMap[view]);
  }

  function mediaOptionsHTML(selectedUrl) {
    return (cms.media || []).map((m) => `<option value="${esc(m.url)}" ${m.url === selectedUrl ? 'selected' : ''}>${esc(m.name)}</option>`).join('');
  }

  function renderDashboard() {
    const newInq = inquiries.filter((i) => i.status === 'New').length;
    return `
      <div class="wp-page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Manage all 4 sections of <strong>${esc(cms.brand.fullName || cms.brand.name)}</strong>.</p>
        </div>
      </div>

      <section class="wp-welcome">
        <div>
          <h2>${esc(cms.brand.name)} CMS</h2>
          <p>Customize colors, Hero, Vision/Mission/Value Proposition, About &amp; EET hurdles, and the 3 Energy Technologies tabs (GT Wings, PAYS, VFDs) with live sync.</p>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <button type="button" class="wp-btn wp-btn-primary" data-goto="technologies">Edit Technologies</button>
          <a href="index.html" target="_blank" rel="noopener" class="wp-btn wp-btn-secondary">Preview Live Site ↗</a>
        </div>
      </section>

      <div class="wp-grid-4" style="margin-bottom:1.25rem;">
        <div class="stat-tile"><strong>4</strong><span>Top Nav Tabs</span></div>
        <div class="stat-tile"><strong>${(cms.technologies || []).length}</strong><span>Energy Tech Tabs</span></div>
        <div class="stat-tile"><strong>${(cms.about?.hurdles || []).length}</strong><span>About Hurdle Cards</span></div>
        <div class="stat-tile"><strong>${newInq}</strong><span>New Inquiries</span></div>
      </div>

      <div class="wp-card">
        <div class="wp-card-head"><h3>Quick Edit</h3></div>
        <div class="wp-card-body wp-grid-2">
          <button type="button" class="wp-btn wp-btn-secondary" data-goto="home" style="justify-content:space-between;"><span>Home — Hero, Vision, Mission &amp; Value Prop</span><span>→</span></button>
          <button type="button" class="wp-btn wp-btn-secondary" data-goto="about" style="justify-content:space-between;"><span>About — Efficiency, CII &amp; Hurdles</span><span>→</span></button>
          <button type="button" class="wp-btn wp-btn-secondary" data-goto="technologies" style="justify-content:space-between;"><span>Energy Tech — GT Wings, PAYS &amp; VFDs</span><span>→</span></button>
          <button type="button" class="wp-btn wp-btn-secondary" data-goto="customizer" style="justify-content:space-between;"><span>Appearance &amp; Theme Colors</span><span>→</span></button>
        </div>
      </div>
    `;
  }

  function renderCustomizer() {
    const t = cms.theme;
    return `
      <div class="wp-page-header">
        <div><h1>Appearance &amp; Theme</h1><p>Customize brand name, initials, and color palette.</p></div>
        <button type="button" class="wp-btn wp-btn-primary" id="save-inline">Save &amp; Publish</button>
      </div>
      <div class="wp-card">
        <div class="wp-card-head"><h2>Theme Presets</h2></div>
        <div class="wp-card-body">
          <div class="preset-grid">
            ${PRESETS.map((p, idx) => `
              <button type="button" class="preset-btn" data-preset="${idx}">
                <div class="preset-swatches">
                  <span style="background:${p.primaryNavy}"></span>
                  <span style="background:${p.secondaryTeal}"></span>
                  <span style="background:${p.accentEmerald}"></span>
                  <span style="background:${p.accentGold}"></span>
                </div>
                <strong>${esc(p.name)}</strong>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="wp-grid-2">
        <div class="wp-card">
          <div class="wp-card-head"><h2>Site Identity</h2></div>
          <div class="wp-card-body">
            <div class="wp-field"><label>Brand Name</label><input type="text" id="b-name" value="${esc(cms.brand.name)}"></div>
            <div class="wp-field"><label>Tagline</label><input type="text" id="b-tagline" value="${esc(cms.brand.tagline)}"></div>
            <div class="wp-field"><label>Initials</label><input type="text" id="b-initials" maxlength="3" value="${esc(cms.brand.logoInitials)}"></div>
          </div>
        </div>
        <div class="wp-card">
          <div class="wp-card-head"><h2>Color Palette</h2></div>
          <div class="wp-card-body">
            <div class="wp-field"><label>Primary Dark / Active Pill</label><div class="wp-color-row"><input type="color" id="t-navy" value="${esc(t.primaryNavy)}"><input type="text" id="t-navy-hex" value="${esc(t.primaryNavy)}"></div></div>
            <div class="wp-field"><label>Accent Hover Color</label><div class="wp-color-row"><input type="color" id="t-accent" value="${esc(t.accentEmerald)}"><input type="text" id="t-accent-hex" value="${esc(t.accentEmerald)}"></div></div>
            <div class="wp-field"><label>Highlight Gradient Start</label><div class="wp-color-row"><input type="color" id="t-gold" value="${esc(t.accentGold)}"><input type="text" id="t-gold-hex" value="${esc(t.accentGold)}"></div></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const hs = cms.homeStatements || {};
    return `
      <div class="wp-page-header">
        <div><h1>Home Tab</h1><p>Edit Hero banner, Vision, Mission, and Value Proposition statements.</p></div>
        <button type="button" class="wp-btn wp-btn-primary" id="save-inline">Save &amp; Publish</button>
      </div>
      <div class="wp-card">
        <div class="wp-card-head"><h2>Hero Banner</h2></div>
        <div class="wp-card-body">
          <div class="wp-grid-2">
            <div class="wp-field"><label>Eyebrow</label><input type="text" id="h-eyebrow" value="${esc(cms.hero.eyebrow)}"></div>
            <div class="wp-field"><label>Hero Image</label><select id="h-bg-sel">${mediaOptionsHTML(cms.hero.backgroundImage)}</select></div>
          </div>
          <div class="wp-field"><label>Headline</label><input type="text" id="h-title" value="${esc(cms.hero.title)}"></div>
          <div class="wp-field"><label>Subtitle</label><textarea id="h-sub" rows="2">${esc(cms.hero.subtitle)}</textarea></div>
        </div>
      </div>
      <div class="wp-card">
        <div class="wp-card-head"><h2>Vision, Mission &amp; Value Proposition</h2></div>
        <div class="wp-card-body">
          <div class="wp-field"><label>Vision Statement</label><textarea id="hs-vision" rows="3">${esc(hs.visionStatement)}</textarea></div>
          <div class="wp-field"><label>Mission Statement</label><textarea id="hs-mission" rows="2">${esc(hs.missionStatement)}</textarea></div>
          <div class="wp-field"><label>Value Proposition Statement</label><textarea id="hs-vp" rows="3">${esc(hs.valuePropStatement)}</textarea></div>
        </div>
      </div>
    `;
  }

  function renderAbout() {
    const ab = cms.about || {};
    return `
      <div class="wp-page-header">
        <div><h1>About Tab</h1><p>Edit the energy efficiency narrative, CII callout, and two key hurdles.</p></div>
        <button type="button" class="wp-btn wp-btn-primary" id="save-inline">Save &amp; Publish</button>
      </div>
      <div class="wp-card">
        <div class="wp-card-head"><h2>About Narrative</h2></div>
        <div class="wp-card-body">
          <div class="wp-grid-2">
            <div class="wp-field"><label>Section Heading</label><input type="text" id="ab-head" value="${esc(ab.heading)}"></div>
            <div class="wp-field"><label>Section Image</label><select id="ab-img">${mediaOptionsHTML(ab.image)}</select></div>
          </div>
          <div class="wp-field"><label>Lead Paragraph</label><textarea id="ab-lead" rows="3">${esc(ab.lead)}</textarea></div>
          <div class="wp-field"><label>CII Callout</label><textarea id="ab-cii" rows="2">${esc(ab.ciiNote)}</textarea></div>
          <div class="wp-field"><label>Transition Line</label><input type="text" id="ab-trans" value="${esc(ab.transition)}"></div>
        </div>
      </div>
      <div class="wp-card">
        <div class="wp-card-head"><h2>Two Key Hurdles</h2></div>
        <div class="wp-card-body wp-grid-2">
          ${(ab.hurdles || []).map((h, i) => `
            <div class="repeater-item">
              <div class="wp-field"><label>Hurdle ${esc(h.number)} Title</label><input type="text" data-hurdle="${i}:title" value="${esc(h.title)}"></div>
              <div class="wp-field" style="margin-bottom:0;"><label>Description</label><textarea rows="3" data-hurdle="${i}:description">${esc(h.description)}</textarea></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderTechnologies() {
    return `
      <div class="wp-page-header">
        <div><h1>Energy Technologies (3 Tabs)</h1><p>Customize GT Wings Wind Propulsion, PAYS Financial Model, and Electrical Integration (VFDs).</p></div>
        <button type="button" class="wp-btn wp-btn-primary" id="save-inline">Save &amp; Publish</button>
      </div>
      ${(cms.technologies || []).map((t, i) => `
        <div class="wp-card">
          <div class="wp-card-head"><h2>0${i + 1}. ${esc(t.tabLabel)}</h2><span class="row-badge badge-blue">${esc(t.badge)}</span></div>
          <div class="wp-card-body">
            <div class="wp-grid-3">
              <div class="wp-field"><label>Tab Label</label><input type="text" data-tech="${i}:tabLabel" value="${esc(t.tabLabel)}"></div>
              <div class="wp-field"><label>Badge</label><input type="text" data-tech="${i}:badge" value="${esc(t.badge)}"></div>
              <div class="wp-field"><label>Image</label><select data-tech="${i}:image">${mediaOptionsHTML(t.image)}</select></div>
            </div>
            <div class="wp-field"><label>Title</label><input type="text" data-tech="${i}:title" value="${esc(t.title)}"></div>
            <div class="wp-field"><label>Summary</label><textarea rows="2" data-tech="${i}:summary">${esc(t.summary)}</textarea></div>
            <div class="wp-field"><label>Highlights / Principal Benefits (one per line)</label><textarea rows="5" data-tech-hl="${i}">${esc((t.highlights || []).join('\n'))}</textarea></div>
            <div class="wp-field"><label>Full Overview (expandable on site)</label><textarea rows="5" data-tech="${i}:details">${esc(t.details)}</textarea></div>
          </div>
        </div>
      `).join('')}
    `;
  }

  function renderMedia() {
    return `
      <div class="wp-page-header"><div><h1>Media Library</h1><p>Upload local images or add URLs to reuse across the site.</p></div></div>
      <div class="wp-card">
        <div class="wp-card-body wp-grid-2">
          <div class="wp-field"><label>Upload Image</label><input type="file" id="media-file-input" accept="image/*"></div>
          <form id="media-url-form" style="display:grid; gap:0.5rem;">
            <input type="text" id="media-url-name" placeholder="Image name" required style="padding:0.48rem; border:1px solid #8c8f94; border-radius:4px;">
            <div style="display:flex; gap:0.5rem;">
              <input type="url" id="media-url-val" placeholder="https://..." required style="flex:1; padding:0.48rem; border:1px solid #8c8f94; border-radius:4px;">
              <button type="submit" class="wp-btn wp-btn-primary">Add</button>
            </div>
          </form>
        </div>
      </div>
      <div class="wp-card"><div class="wp-card-body"><div class="media-grid">
        ${(cms.media || []).map((m, i) => `
          <div class="media-item">
            <img src="${esc(m.url)}" alt="${esc(m.name)}">
            <div class="media-item-meta">
              <strong>${esc(m.name)}</strong>
              <div class="media-item-actions">
                <button type="button" class="wp-btn wp-btn-secondary wp-btn-sm" data-copy-media="${esc(m.url)}">Copy</button>
                ${m.type !== 'Built-in' ? `<button type="button" class="wp-btn wp-btn-danger wp-btn-sm" data-del-media="${i}">Delete</button>` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div></div></div>
    `;
  }

  function renderInquiries() {
    return `
      <div class="wp-page-header"><div><h1>Inquiries</h1><p>Messages submitted via the Contact form.</p></div></div>
      <div class="wp-card"><div class="wp-table-wrap"><table class="wp-table">
        <thead><tr><th>Sender</th><th>Interest</th><th>Message</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${inquiries.length ? inquiries.map((q, i) => `
            <tr>
              <td><strong>${esc(q.name)}</strong><br><small>${esc(q.organization)}</small><br><a href="mailto:${esc(q.email)}" style="font-size:0.78rem;">${esc(q.email)}</a></td>
              <td><span class="row-badge badge-blue">${esc(q.type)}</span></td>
              <td style="max-width:340px;">${esc(q.message)}</td>
              <td><select data-inq-status="${i}">${['New', 'Reviewed', 'Archived'].map((s) => `<option ${q.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
              <td><button type="button" class="wp-btn wp-btn-danger wp-btn-sm" data-del-inq="${i}">Delete</button></td>
            </tr>
          `).join('') : '<tr><td colspan="5">No inquiries yet.</td></tr>'}
        </tbody>
      </table></div></div>
    `;
  }

  function renderSettings() {
    const s = cms.settings;
    return `
      <div class="wp-page-header">
        <div><h1>Settings &amp; Backup</h1><p>Contact details, footer text, export/import JSON, or reset defaults.</p></div>
        <button type="button" class="wp-btn wp-btn-primary" id="save-inline">Save &amp; Publish</button>
      </div>
      <div class="wp-card"><div class="wp-card-body">
        <div class="wp-grid-2">
          <div class="wp-field"><label>Email</label><input type="email" id="s-email" value="${esc(s.email)}"></div>
          <div class="wp-field"><label>Phone</label><input type="text" id="s-phone" value="${esc(s.phone)}"></div>
        </div>
        <div class="wp-field"><label>Company Name / Address</label><input type="text" id="s-addr" value="${esc(s.address)}"></div>
        <div class="wp-field"><label>Copyright Line</label><input type="text" id="s-copy" value="${esc(s.copyright)}"></div>
      </div></div>
      <div class="wp-card"><div class="wp-card-body" style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        <button type="button" class="wp-btn wp-btn-primary" id="btn-export-json">Export JSON</button>
        <label class="wp-btn wp-btn-secondary" style="cursor:pointer;">Import JSON<input type="file" id="input-import-json" accept="application/json" hidden></label>
        <button type="button" class="wp-btn wp-btn-danger" id="btn-reset-cms">Reset Defaults</button>
      </div></div>
    `;
  }

  function renderView() {
    const main = document.getElementById('wp-main');
    if (!main) return;
    updateTopbarMeta();
    const map = { dashboard: renderDashboard, customizer: renderCustomizer, home: renderHome, about: renderAbout, technologies: renderTechnologies, media: renderMedia, inquiries: renderInquiries, settings: renderSettings };
    main.innerHTML = (map[currentView] || renderDashboard)();
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.goto)));
    document.getElementById('save-inline')?.addEventListener('click', publishAll);
    const bindInput = (id, cb) => { const el = document.getElementById(id); if (el) el.addEventListener('input', () => { cb(el.value); markDirty(); }); };

    document.querySelectorAll('[data-preset]').forEach((btn) => btn.addEventListener('click', () => {
      cms.theme = Object.assign({}, cms.theme, PRESETS[Number(btn.dataset.preset)]);
      markDirty(); renderView(); showToast('Preset applied. Click Publish Changes.');
    }));
    bindInput('b-name', (v) => { cms.brand.name = v; });
    bindInput('b-tagline', (v) => { cms.brand.tagline = v; });
    bindInput('b-initials', (v) => { cms.brand.logoInitials = v; });

    const bindColor = (pId, hId, k) => {
      const p = document.getElementById(pId), h = document.getElementById(hId);
      if (!p || !h) return;
      p.addEventListener('input', () => { h.value = p.value; cms.theme[k] = p.value; markDirty(); });
      h.addEventListener('input', () => { if (/^#[0-9a-fA-F]{6}$/.test(h.value)) { p.value = h.value; cms.theme[k] = h.value; markDirty(); } });
    };
    bindColor('t-navy', 't-navy-hex', 'primaryNavy');
    bindColor('t-accent', 't-accent-hex', 'accentEmerald');
    bindColor('t-gold', 't-gold-hex', 'accentGold');

    bindInput('h-eyebrow', (v) => { cms.hero.eyebrow = v; });
    bindInput('h-bg-sel', (v) => { cms.hero.backgroundImage = v; });
    bindInput('h-title', (v) => { cms.hero.title = v; });
    bindInput('h-sub', (v) => { cms.hero.subtitle = v; });
    bindInput('hs-vision', (v) => { cms.homeStatements.visionStatement = v; });
    bindInput('hs-mission', (v) => { cms.homeStatements.missionStatement = v; });
    bindInput('hs-vp', (v) => { cms.homeStatements.valuePropStatement = v; });

    bindInput('ab-head', (v) => { cms.about.heading = v; });
    bindInput('ab-img', (v) => { cms.about.image = v; });
    bindInput('ab-lead', (v) => { cms.about.lead = v; });
    bindInput('ab-cii', (v) => { cms.about.ciiNote = v; });
    bindInput('ab-trans', (v) => { cms.about.transition = v; });
    document.querySelectorAll('[data-hurdle]').forEach((el) => el.addEventListener('input', () => {
      const [i, k] = el.dataset.hurdle.split(':'); cms.about.hurdles[Number(i)][k] = el.value; markDirty();
    }));

    document.querySelectorAll('[data-tech]').forEach((el) => el.addEventListener('input', () => {
      const [i, k] = el.dataset.tech.split(':'); cms.technologies[Number(i)][k] = el.value; markDirty();
    }));
    document.querySelectorAll('[data-tech-hl]').forEach((el) => el.addEventListener('input', () => {
      cms.technologies[Number(el.dataset.techHl)].highlights = el.value.split('\n').map((s) => s.trim()).filter(Boolean); markDirty();
    }));

    document.getElementById('media-file-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => { cms.media.unshift({ id: 'm-' + Date.now(), name: f.name, url: r.result, type: 'Uploaded' }); publishAll(); renderView(); }; r.readAsDataURL(f);
    });
    document.getElementById('media-url-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      cms.media.unshift({ id: 'm-' + Date.now(), name: document.getElementById('media-url-name').value, url: document.getElementById('media-url-val').value, type: 'URL' });
      publishAll(); renderView();
    });
    document.querySelectorAll('[data-copy-media]').forEach((b) => b.addEventListener('click', () => { navigator.clipboard?.writeText(b.dataset.copyMedia); showToast('Copied!'); }));
    document.querySelectorAll('[data-del-media]').forEach((b) => b.addEventListener('click', () => { cms.media.splice(Number(b.dataset.delMedia), 1); publishAll(); renderView(); }));

    document.querySelectorAll('[data-inq-status]').forEach((s) => s.addEventListener('change', () => { inquiries[Number(s.dataset.inqStatus)].status = s.value; window.MarisCMS.updateInquiries(inquiries); updateTopbarMeta(); showToast('Status updated.'); }));
    document.querySelectorAll('[data-del-inq]').forEach((b) => b.addEventListener('click', () => { inquiries.splice(Number(b.dataset.delInq), 1); window.MarisCMS.updateInquiries(inquiries); renderView(); }));

    bindInput('s-email', (v) => { cms.settings.email = v; });
    bindInput('s-phone', (v) => { cms.settings.phone = v; });
    bindInput('s-addr', (v) => { cms.settings.address = v; });
    bindInput('s-copy', (v) => { cms.settings.copyright = v; });

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(cms, null, 2)], { type: 'application/json' }));
      a.download = 'smart-energy-solutions-cms.json'; a.click();
    });
    document.getElementById('input-import-json')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => { try { cms = JSON.parse(r.result); publishAll(); renderView(); } catch { showToast('Invalid JSON.'); } }; r.readAsText(f);
    });
    document.getElementById('btn-reset-cms')?.addEventListener('click', () => {
      if (confirm('Reset all content to defaults?')) { cms = window.MarisCMS.resetCMSData(); renderView(); showToast('Reset complete.'); }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.wp-menu-item').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));
    document.getElementById('btn-publish-all')?.addEventListener('click', publishAll);
    document.getElementById('admin-menu-toggle')?.addEventListener('click', () => document.getElementById('wp-sidebar')?.classList.toggle('is-open'));

    // Side-by-side Live Preview controls
    const shell = document.getElementById('wp-shell');
    const toggleBtn = document.getElementById('btn-toggle-preview');
    const stage = document.getElementById('wp-preview-stage');
    const frame = document.getElementById('live-preview-frame');

    toggleBtn?.addEventListener('click', () => {
      const open = shell.classList.toggle('has-preview');
      toggleBtn.textContent = open ? 'Hide Preview' : 'Show Preview';
      toggleBtn.setAttribute('aria-pressed', String(open));
      if (open) pushPreview();
    });

    document.querySelectorAll('.wp-device-btn[data-device]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.wp-device-btn[data-device]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        stage.classList.remove('is-tablet', 'is-mobile');
        if (btn.dataset.device === 'tablet') stage.classList.add('is-tablet');
        if (btn.dataset.device === 'mobile') stage.classList.add('is-mobile');
      });
    });

    document.getElementById('btn-refresh-preview')?.addEventListener('click', () => {
      if (frame) frame.src = 'index.html?t=' + Date.now();
    });

    frame?.addEventListener('load', () => pushPreview());

    switchView(currentView);
  });
})();
