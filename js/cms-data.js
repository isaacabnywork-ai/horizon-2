/**
 * Shared CMS Data Store — Smart Energy Solutions Marine Services Ltd.
 * Persisted in localStorage under STORAGE_KEY so edits in admin.html
 * sync live to index.html.
 */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'smart_energy_cms_v9';
  const INQUIRIES_KEY = 'smart_energy_inquiries_v1';

  const DEFAULT_CMS_DATA = {
    meta: {
      version: '9.0.0',
      lastUpdated: new Date().toISOString()
    },
    brand: {
      name: 'Smart Energy Solutions',
      fullName: 'Smart Energy Solutions Marine Services Ltd.',
      tagline: 'Smarter Energy. Less Fuel. More Profit.',
      logoInitials: 'SES',
      adminBarEnabled: false
    },
    theme: {
      presetName: 'Smart Energy Brand',
      primaryNavy: '#662D90',
      secondaryTeal: '#239C56',
      accentEmerald: '#239C56',
      accentGold: '#FFD93D',
      surfaceLight: '#F7F5FA',
      fontHeading: 'DM Sans',
      fontBody: 'DM Sans'
    },
    visibility: {
      hero: true,
      missionVision: true,
      about: true,
      technologies: true,
      contact: true
    },
    hero: {
      eyebrow: 'INNOVATION · EFFICIENCY · SUSTAINABILITY',
      title: 'Smarter Energy. Less Fuel. More Profit.',
      subtitle: 'Practical Savings-Based Repayment Scheme financing, wind-assisted propulsion, and comprehensive marine energy audits—cutting fuel consumption and emissions with measurable commercial returns.',
      primaryCtaLabel: 'Explore Our Solutions',
      primaryCtaHref: '#technologies',
      secondaryCtaLabel: 'About Our Approach',
      secondaryCtaHref: '#about',
      backgroundImage: 'assets/green-energy-ship.jpg'
    },
    homeStatements: {
      visionTitle: 'Vision',
      visionStatement: 'To lead the global transition towards a cleaner, smarter, and carbon-neutral future through innovative, sustainable, and economically viable energy solutions',
      missionTitle: 'Mission',
      missionStatement: 'Saving the climate for a profitable and sustainable ocean energy',
      valuePropTitle: 'Value Proposition',
      valuePropStatement: 'We combine proven marine energy-efficiency technologies, performance-linked Savings-Based Repayment Scheme financing, and transparent monitoring to overcome high upfront costs and deliver verified fuel and carbon savings for shipowners, charterers, and investors.'
    },
    about: {
      eyebrow: 'About Us',
      heading: 'Driving Maritime Efficiency. Delivering Sustainable Profitability.',
      lead: 'At Smart Energy Solutions Marine Services Ltd., we believe the future of shipping lies in smarter energy management, improved operational efficiency, and sustainable profitability.',
      paragraphs: [
        'We are dedicated to helping shipowners and operators reduce fuel consumption, optimize vessel performance, and lower operating costs through innovative, practical, and commercially viable energy-saving solutions.',
        'Our approach combines maritime technical expertise, advanced energy-efficiency technologies, and performance-driven strategies to create measurable value throughout a vessel’s operational life.',
        'We aim to make energy efficiency not just an environmental responsibility, but a strategic business advantage.'
      ],
      ciiNote: 'Our Philosophy: Less Fuel. Lower Costs. Greater Returns.',
      transition: '',
      hurdles: [],
      image: 'assets/green-port.jpg'
    },
    technologies: [
      {
        id: 'pays',
        tabLabel: 'Financial Engineered Model',
        badge: 'Savings-Based Repayment Scheme',
        title: 'Financial Engineered Model',
        summary: 'We are exploring through a series of pilots the potential effectiveness of a Savings-Based Repayment Scheme, a financing model proven to be effective in other sectors.',
        image: 'assets/green-port.jpg',
        metrics: [
          { value: 'Low CapEx', label: 'Reduced Upfront Capital' },
          { value: 'Verified', label: 'Transparent Data Sharing' },
          { value: 'Shared Value', label: 'Owners, Charterers & Investors' }
        ],
        highlights: [
          'Reduced upfront capital requirements for shipowners',
          'Potentially positive cash flow from the beginning of the project',
          'Improved access to energy-saving technologies',
          'Reduced fuel consumption and associated emissions',
          'Opportunities for third-party financing',
          'Performance-based commercial arrangements',
          'Potential long-term benefits for shipowners, charterers, and investors'
        ],
        details: 'Savings-Based Repayment Scheme\nInnovative Financing for Sustainable Maritime Energy Efficiency\n\nAt Smart Energy Solutions Marine Services Ltd., we believe that improving vessel energy efficiency should be both environmentally responsible and financially sustainable. Our Savings-Based Repayment Scheme offers an innovative financing approach designed to help shipowners adopt Energy Efficiency Technologies (EETs) while minimizing upfront capital investment.\n\nThe scheme enables shipowners and operators to implement energy-saving solutions through flexible repayment arrangements linked to the actual financial savings achieved from reduced fuel consumption. By aligning investment costs with measurable operational benefits, we aim to make energy-efficiency improvements more accessible, practical, and commercially attractive.\n\nTransparency and performance verification are central to our approach. Through reliable performance monitoring and data sharing, stakeholders can evaluate fuel savings, assess the effectiveness of installed technologies, and establish a clear connection between energy-efficiency improvements and financial returns.\n\nOur approach is designed to deliver multiple benefits:\n\n• Reduced Upfront Investment: Minimize initial capital expenditure through savings-linked repayment arrangements.\n• Improved Fuel Efficiency: Reduce fuel consumption and associated operating costs.\n• Lower Environmental Impact: Support greenhouse gas emission reductions and maritime decarbonization objectives.\n• Transparent Performance Monitoring: Enable measurable verification of energy savings and technology effectiveness.\n• Flexible Financial Solutions: Align repayment obligations with demonstrated operational savings.\n• Long-Term Value Creation: Encourage continued investment in sustainable maritime technologies.\n\nBy combining marine technical expertise, innovative financing solutions, performance monitoring, and long-term service support, Smart Energy Solutions Marine Services Ltd. aims to bridge the gap between energy-efficiency technology and commercial implementation.\n\nOur Commitment\n"Making Maritime Energy Efficiency Affordable, Measurable, and Sustainable."\n\nWe are committed to helping shipowners and operators transition toward cleaner, more efficient vessel operations by transforming verified fuel savings into opportunities for sustainable investment and long-term financial value.'
      },
      {
        id: 'wind',
        tabLabel: 'WAPS - Wind Assisted Propulsion System',
        badge: 'Wind-Assisted Propulsion',
        title: 'WAPS - Wind Assisted Propulsion System',
        summary: 'Modern wind-assisted propulsion systems harness natural wind energy to generate supplementary forward thrust—helping commercial vessels burn less fuel and cut greenhouse gas emissions without disrupting cargo operations.',
        image: 'assets/wind-ship.jpg',
        metrics: [
          { value: '5–30%', label: 'Indicative Fuel Savings' },
          { value: 'Retrofit Ready', label: 'Newbuilds & Existing Ships' },
          { value: 'CII / FuelEU', label: 'Compliance Support' }
        ],
        highlights: [
          'Converts ambient wind into auxiliary propulsive thrust to reduce main-engine load',
          'Adaptable to both retrofits and newbuild vessels across bulkers, tankers, and cargo ships',
          'Compact, modular deck footprint designed to keep port and cargo operations clear',
          'Automated control and stowing adapt smoothly to changing wind and weather conditions',
          'Supports compliance with IMO targets, EU ETS, and FuelEU Maritime incentives'
        ],
        details: 'Wind-assisted propulsion complements conventional marine engines by capturing free, renewable wind power along favorable trade routes. When installed on deck and integrated with automated control software, these systems trim bunker consumption, lower carbon intensity, and strengthen long-term commercial resilience as fuel and carbon prices rise. Actual fuel savings vary depending on vessel design, route wind profile, and operating speed.'
      },
      {
        id: 'energy-audit',
        tabLabel: 'Energy Audit',
        badge: 'Vessel Efficiency Diagnostics',
        title: 'Energy Audit',
        summary: 'Structured onboard and operational energy audits identify where fuel and electrical power are wasted—delivering an actionable, ROI-ranked roadmap to lower operating costs and emissions.',
        image: 'assets/carbon-capture.jpg',
        metrics: [
          { value: 'Baseline', label: 'Full Vessel Energy Profile' },
          { value: 'VFDs & Aux', label: 'Electrical Load Optimization' },
          { value: 'ROI Ranked', label: 'Actionable Upgrade Plan' }
        ],
        highlights: [
          'Comprehensive review of main engines, auxiliary generators, boilers, and hotel loads',
          'Identifies pump and fan electrical savings—including Variable Frequency Drive (VFD) retrofits',
          'Benchmarks hull, propeller, and operational efficiency against CII and IMO targets',
          'Prioritizes quick-win operational fixes alongside high-return capital retrofits',
          'Establishes transparent measurement baselines to support Savings-Based Repayment financing'
        ],
        details: 'A maritime energy audit combines operational data analysis with onboard technical inspection to map every major fuel and power consumer across a vessel. By pinpointing losses in cooling pumps, ventilation fans, lighting, propulsion, and voyage execution, shipowners gain clear visibility into cost-effective upgrades such as variable frequency drives (VFDs), hydrodynamic improvements, and smarter energy management.'
      }
    ],
    media: [
      { id: 'm-0', name: 'Green Energy Efficient Ship', url: 'assets/green-energy-ship.jpg', type: 'Built-in' },
      { id: 'm-1', name: 'Hero Ocean Vessel', url: 'assets/hero-vessel.jpg', type: 'Built-in' },
      { id: 'm-2', name: 'Wind Propulsion Ship', url: 'assets/wind-ship.jpg', type: 'Built-in' },
      { id: 'm-3', name: 'Green Energy Smart Port', url: 'assets/green-port.jpg', type: 'Built-in' },
      { id: 'm-4', name: 'Electrical / Marine Engineering Deck', url: 'assets/carbon-capture.jpg', type: 'Built-in' }
    ],
    settings: {
      email: 'info@smartenergysolutions.marine',
      phone: '+44 20 7123 4567',
      address: 'Smart Energy Solutions Marine Services Ltd.',
      footerAbout: 'Saving the climate for a profitable and sustainable ocean energy.',
      copyright: '© 2026 Smart Energy Solutions Marine Services Ltd.'
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function deepMerge(target, source) {
    if (typeof source !== 'object' || source === null) return target;
    Object.keys(source).forEach((key) => {
      const sVal = source[key];
      const tVal = target[key];
      if (Array.isArray(sVal)) {
        target[key] = sVal;
      } else if (typeof sVal === 'object' && sVal !== null && typeof tVal === 'object' && tVal !== null && !Array.isArray(tVal)) {
        target[key] = deepMerge(Object.assign({}, tVal), sVal);
      } else {
        target[key] = sVal;
      }
    });
    return target;
  }

  function loadCMSData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_CMS_DATA);
      return deepMerge(clone(DEFAULT_CMS_DATA), JSON.parse(raw));
    } catch (e) {
      return clone(DEFAULT_CMS_DATA);
    }
  }

  function saveCMSData(data) {
    data.meta = data.meta || {};
    data.meta.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('maris-cms-updated', { detail: data }));
    return data;
  }

  function resetCMSData() {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = clone(DEFAULT_CMS_DATA);
    window.dispatchEvent(new CustomEvent('maris-cms-updated', { detail: fresh }));
    return fresh;
  }

  function loadInquiries() {
    try {
      const raw = localStorage.getItem(INQUIRIES_KEY);
      if (!raw) {
        return [
          {
            id: 'inq-seed-1',
            type: 'Financial Engineered Model',
            name: 'Capt. Anders Berg',
            organization: 'FjordLine Bulk Carriers',
            email: 'a.berg@fjordline.example',
            message: 'Exploring the Savings-Based Repayment Scheme and vessel energy audits across 4 Handysize vessels.',
            date: new Date(Date.now() - 86400000 * 2).toISOString(),
            status: 'New'
          }
        ];
      }
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }

  function saveInquiry(inquiry) {
    const list = loadInquiries();
    const record = Object.assign({
      id: 'inq-' + Date.now(),
      date: new Date().toISOString(),
      status: 'New'
    }, inquiry);
    list.unshift(record);
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(list));
    return record;
  }

  function updateInquiries(list) {
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(list));
  }

  function applyThemeVariables(theme) {
    if (!theme) return;
    const root = document.documentElement;
    if (theme.primaryNavy) root.style.setProperty('--navy', theme.primaryNavy);
    if (theme.secondaryTeal) root.style.setProperty('--teal-dark', theme.secondaryTeal);
    if (theme.accentEmerald) root.style.setProperty('--accent', theme.accentEmerald);
    if (theme.accentGold) root.style.setProperty('--gold', theme.accentGold);
    if (theme.surfaceLight) root.style.setProperty('--surface', theme.surfaceLight);
  }

  global.MarisCMS = {
    STORAGE_KEY,
    INQUIRIES_KEY,
    DEFAULT_CMS_DATA: clone(DEFAULT_CMS_DATA),
    loadCMSData,
    saveCMSData,
    resetCMSData,
    loadInquiries,
    saveInquiry,
    updateInquiries,
    applyThemeVariables,
    clone
  };
})(window);
