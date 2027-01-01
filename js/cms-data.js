/**
 * Shared CMS Data Store — Smart Energy Solutions Marine Services Ltd.
 * Persisted in localStorage under STORAGE_KEY so edits in admin.html
 * sync live to index.html.
 */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'smart_energy_cms_v6';
  const INQUIRIES_KEY = 'smart_energy_inquiries_v1';

  const DEFAULT_CMS_DATA = {
    meta: {
      version: '6.0.0',
      lastUpdated: new Date().toISOString()
    },
    brand: {
      name: 'Smart Energy Solutions',
      fullName: 'Smart Energy Solutions Marine Services Ltd.',
      tagline: 'Smarter energy. Lower fuel. Profitable shipping.',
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
      eyebrow: 'Smart Energy Solutions Marine Services Ltd.',
      title: 'Smarter energy. Lower fuel. Profitable shipping.',
      subtitle: 'Practical wind propulsion, Pay-As-You-Save financing, and smart electrical integration—cutting maritime fuel consumption and emissions with measurable commercial returns.',
      primaryCtaLabel: 'Energy Technologies',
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
      valuePropStatement: 'We combine proven marine energy-efficiency technologies, performance-linked Pay-As-You-Save (PAYS) financing, and transparent monitoring to overcome high upfront costs and deliver verified fuel and carbon savings for shipowners, charterers, and investors.'
    },
    about: {
      eyebrow: 'About',
      heading: 'Why energy efficiency matters now',
      lead: 'Improving energy efficiency is a fail-safe approach for managing energy costs. For shipping, where green fuels face hefty premiums, limited availability and lower energy densities than conventional fossil fuels, using less fuels of any kind becomes increasingly important to achieve IMO targets.',
      ciiNote: 'The Carbon Intensity Indicator (CII), with its increasingly stringent yearly targets, also encourages immediate action through energy efficiency measures.',
      transition: 'Despite their proven benefits, implementation of energy efficient technologies (EETs) has been slow and patchy. Two key hurdles stand in the way.',
      hurdles: [
        {
          number: '01',
          title: 'Data Variability & Uncertainty',
          description: 'First, the variable operating conditions of ships lead to data variability and uncertainty, making it difficult to assess the true impact of energy efficient technologies.'
        },
        {
          number: '02',
          title: 'The Split Incentive Problem',
          description: 'Second, shipowners bear the upfront costs of implementing these measures, while the fuel savings and economic benefits flow to charterers, creating a split incentive problem that discourages widespread adoption.'
        }
      ],
      image: 'assets/green-port.jpg'
    },
    technologies: [
      {
        id: 'wind',
        tabLabel: 'Wind Assisted Propulsion',
        badge: 'Wind-Assisted Propulsion',
        title: 'Wind Assisted Propulsion System',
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
        id: 'pays',
        tabLabel: 'Financial Engineered Model',
        badge: 'Pay-As-You-Save (PAYS)',
        title: 'Financial Engineered Model (PAYS)',
        summary: 'We are exploring through a series of pilots the potential effectiveness of a Pay-As-You-Save (PAYS) scheme, a financing model proven to be effective in other sectors.',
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
        details: 'PAYS leverages transparent data sharing, allowing stakeholders to verify fuel savings and attribute them to specific technologies. This link between performance and financing unlocks further investments, spurring adoption of EETs.\n\nThe maritime industry faces increasing pressure to improve vessel energy efficiency, reduce greenhouse gas emissions, and manage the financial implications of decarbonization. Although energy-saving technologies are commercially available, their adoption is frequently constrained by high initial capital expenditure, uncertainty regarding operational savings, and competing investment priorities.\n\nThe Pay-As-You-Save (PAYS) financing model offers an alternative approach. Under this model, energy efficiency improvements are financed through arrangements in which repayment is linked to the financial savings generated by the installed technologies. Rather than requiring shipowners to fund the entire investment upfront, the PAYS approach can distribute investment costs over an agreed period.\n\nFor Smart Energy Solutions Marine Services Ltd., the PAYS model presents an opportunity to develop a marine energy-efficiency business combining technical expertise, financing arrangements, performance monitoring, and long-term service contracts.'
      },
      {
        id: 'electrical',
        tabLabel: 'Electrical Integration',
        badge: 'Smart Aux Systems',
        title: 'Electrical Integration',
        summary: 'Variable frequency drives can be installed to reduce the electrical consumption of pumps.',
        image: 'assets/carbon-capture.jpg',
        metrics: [
          { value: 'VFD', label: 'Variable Frequency Drives' },
          { value: 'Lower Load', label: 'Pump Electrical Savings' },
          { value: 'Retrofit', label: 'Existing Engine Rooms' }
        ],
        highlights: [
          'Matches pump motor speed precisely to real-time cooling and system demand',
          'Eliminates wasteful constant-speed throttling losses across auxiliary systems',
          'Reduces onboard electrical consumption, auxiliary engine load, and fuel burn',
          'Lowers mechanical wear and maintenance intervals on marine pumps and motors'
        ],
        details: 'Installing variable frequency drives (VFDs) on seawater cooling, lubrication, and auxiliary pumps allows electric motors to dynamically adjust output rather than running continuously at full speed. Integrated smoothly alongside vessel power management systems, VFDs deliver reliable, immediate electrical energy savings.'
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
            type: 'Wind Assisted Propulsion',
            name: 'Capt. Anders Berg',
            organization: 'FjordLine Bulk Carriers',
            email: 'a.berg@fjordline.example',
            message: 'Exploring GT Wings AirWing™ retrofit feasibility and PAYS financing across 4 Handysize vessels.',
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
