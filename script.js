document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.main-nav a');
  const serviceToggle = document.querySelector('.nav-dropdown-toggle');
  const serviceItem = document.querySelector('.nav-has-dropdown');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      body.classList.toggle('nav-open');
    });
  }

  navLinks.forEach((link) =>
    link.addEventListener('click', () => {
      body.classList.remove('nav-open');
      if (serviceItem) serviceItem.classList.remove('nav-open-local');
    }),
  );

  if (serviceToggle && serviceItem) {
    serviceToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      serviceItem.classList.toggle('nav-open-local');
    });

    document.addEventListener('click', (e) => {
      if (!serviceItem.contains(e.target)) {
        serviceItem.classList.remove('nav-open-local');
      }
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const inventory = [
    {
      id: 1,
      name: 'Toyota Land Cruiser Prado TX',
      year: 2018,
      price: 7800000,
      body: 'suv',
      location: 'Nairobi',
      tags: ['Diesel', '4x4', '7 seater'],
    },
    {
      id: 2,
      name: 'Mazda CX-5',
      year: 2017,
      price: 3200000,
      body: 'suv',
      location: 'Nairobi',
      tags: ['Petrol', '2.0L', 'Low mileage'],
    },
    {
      id: 3,
      name: 'Toyota Axio Hybrid',
      year: 2016,
      price: 1650000,
      body: 'sedan',
      location: 'Mombasa',
      tags: ['Hybrid', '1.5L', 'Economical'],
    },
    {
      id: 4,
      name: 'Volkswagen Golf TSI',
      year: 2015,
      price: 1450000,
      body: 'hatchback',
      location: 'Nairobi',
      tags: ['Turbo', '1.4L'],
    },
    {
      id: 5,
      name: 'Toyota Hilux Double Cab',
      year: 2019,
      price: 4900000,
      body: 'pickup',
      location: 'Nakuru',
      tags: ['Diesel', '4x4', 'Workhorse'],
    },
    {
      id: 6,
      name: 'Nissan Note',
      year: 2015,
      price: 930000,
      body: 'hatchback',
      location: 'Nairobi',
      tags: ['Petrol', '1.2L'],
    },
  ];

  const overseasStock = [
    {
      id: 'jp-1',
      name: 'Toyota Alphard Executive Lounge',
      year: 2020,
      priceUsd: 43500,
      origin: 'Japan',
      notes: ['Leather interior', 'Power doors', 'Ideal for executives'],
    },
    {
      id: 'uk-1',
      name: 'Range Rover Sport HSE',
      year: 2019,
      priceUsd: 62000,
      origin: 'United Kingdom',
      notes: ['Diesel', 'Panoramic roof', 'Full service history'],
    },
    {
      id: 'uae-1',
      name: 'Toyota Land Cruiser 300 ZX',
      year: 2022,
      priceUsd: 96000,
      origin: 'UAE',
      notes: ['V6 Twin Turbo', 'Zero mileage', 'Ideal for Kenya spec'],
    },
  ];

  const inventoryList = document.getElementById('inventory-list');
  const filterType = document.getElementById('inventory-filter-type');
  const filterBudget = document.getElementById('inventory-filter-budget');

  function formatKes(amount) {
    return 'KES ' + amount.toLocaleString('en-KE');
  }

  function renderInventory() {
    if (!inventoryList) return;

    const type = filterType ? filterType.value : 'all';
    const budget = filterBudget ? filterBudget.value : 'all';

    const items = inventory.filter((item) => {
      const matchType = type === 'all' || item.body === type;
      let matchBudget = true;
      if (budget === 'under2m') matchBudget = item.price < 2000000;
      else if (budget === '2to4m') matchBudget = item.price >= 2000000 && item.price <= 4000000;
      else if (budget === 'above4m') matchBudget = item.price > 4000000;
      return matchType && matchBudget;
    });

    if (!items.length) {
      inventoryList.innerHTML =
        '<p class="muted text-center span-all">No vehicles match the selected filters. Try adjusting the filters or contact us for sourcing.</p>';
      return;
    }

    inventoryList.innerHTML = items
      .map(
        (item) => `
          <article class="card vehicle-card">
            <div class="vehicle-card-header">
              <h3>${item.name}</h3>
              <span class="pill pill-outline">${item.year}</span>
            </div>
            <p class="vehicle-meta">
              <span class="vehicle-price">${formatKes(item.price)}</span>
              <span class="vehicle-location">${item.location}</span>
            </p>
            <p class="vehicle-tags">${item.tags.join(' · ')}</p>
            <button class="btn btn-outline btn-full">Request Details</button>
          </article>
        `,
      )
      .join('');
  }

  if (filterType) filterType.addEventListener('change', renderInventory);
  if (filterBudget) filterBudget.addEventListener('change', renderInventory);
  renderInventory();

  const overseasList = document.getElementById('overseas-list');
  if (overseasList) {
    overseasList.innerHTML = overseasStock
      .map(
        (item) => `
        <article class="card vehicle-card">
          <div class="vehicle-card-header">
            <h3>${item.name}</h3>
            <span class="pill pill-outline">${item.year}</span>
          </div>
          <p class="vehicle-meta">
            <span class="vehicle-price">USD ${item.priceUsd.toLocaleString('en-US')}</span>
            <span class="vehicle-location">${item.origin}</span>
          </p>
          <ul class="vehicle-notes">
            ${item.notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
          <button class="btn btn-outline btn-full">Reserve from Overseas</button>
        </article>
      `,
      )
      .join('');
  }

  function handleForm(id, message) {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert(message);
      form.reset();
    });
  }

  handleForm(
    'direct-import-form',
    'Thank you for your request. Our team will contact you shortly about your direct import.',
  );
  handleForm(
    'sell-form',
    'Thank you for submitting your vehicle. We will review the details and reach out with a valuation.',
  );
  handleForm(
    'appointment-form',
    'Your appointment has been received. We will confirm the date and time with you soon.',
  );

  const dutyForm = document.getElementById('duty-form');
  const dutyResult = document.getElementById('duty-result');

  function toNumber(el) {
    const value = el?.value ? Number(el.value) : NaN;
    return Number.isFinite(value) ? value : NaN;
  }

  if (dutyForm && dutyResult) {
    dutyForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const cif = toNumber(document.getElementById('duty-cif'));
      const engine = toNumber(document.getElementById('duty-engine'));
      const year = toNumber(document.getElementById('duty-year'));
      const fuelEl = document.getElementById('duty-fuel');
      const fuel = fuelEl?.value || '';

      if (!cif || !engine || !year || !fuel) {
        alert('Please fill in all fields to estimate duties.');
        return;
      }

      const usdToKes = 130;
      const cifKes = cif * usdToKes;

      const age = new Date().getFullYear() - year;
      const ageFactor = Math.min(Math.max(age, 0), 8);

      const fuelFactor =
        fuel === 'Petrol' ? 1 : fuel === 'Diesel' ? 1.08 : fuel === 'Hybrid' ? 0.92 : 0.85;

      const importDuty = cifKes * 0.25;
      const exciseBase = cifKes + importDuty;
      let exciseRate = 0.2;
      if (engine > 2500) exciseRate = 0.35;
      else if (engine < 1500) exciseRate = 0.1;
      const exciseDuty = exciseBase * exciseRate * fuelFactor;

      const vatBase = cifKes + importDuty + exciseDuty;
      const vat = vatBase * 0.16;

      const idf = Math.max(cifKes * 0.035, 5000);
      const rdl = cifKes * 0.02;

      const ageAdjustment = cifKes * (ageFactor * 0.01);

      const totalTaxes = importDuty + exciseDuty + vat + idf + rdl + ageAdjustment;
      const landedCost = cifKes + totalTaxes;

      const row = (label, value, isTotal) => `
        <div class="duty-breakdown-row${isTotal ? ' duty-breakdown-total' : ''}">
          <span class="duty-breakdown-label">${label}</span>
          <span class="duty-breakdown-value">${formatKes(Math.round(value))}</span>
        </div>
      `;

      dutyResult.innerHTML = `
        <h3>Estimated Taxes & Landed Cost</h3>
        <p class="muted tiny">
          This is a rough illustration for planning only. For official calculations, integrate directly with
          the calculator on calculator.co.ke.
        </p>
        <div class="duty-breakdown">
          ${row('CIF Value (KES)', cifKes, false)}
          ${row('Import Duty (25%)', importDuty, false)}
          ${row('Excise Duty (approx.)', exciseDuty, false)}
          ${row('VAT (16%)', vat, false)}
          ${row('Import Declaration Fee (IDF)', idf, false)}
          ${row('Railway Development Levy (RDL)', rdl, false)}
          ${row('Age Adjustment (approx.)', ageAdjustment, false)}
          ${row('Total Estimated Taxes', totalTaxes, true)}
          ${row('Estimated Landed Cost (Vehicle + Taxes)', landedCost, true)}
        </div>
      `;
    });
  }
});

