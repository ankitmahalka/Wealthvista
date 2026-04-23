const funds = [
  {
    name: 'WealthVista Bluechip Equity Fund',
    category: 'Equity',
    risk: 'High',
    oneYearReturn: '18.4%',
    expenseRatio: '1.12%',
    aum: '₹18,420 Cr'
  },
  {
    name: 'WealthVista Balanced Advantage Fund',
    category: 'Hybrid',
    risk: 'Moderate',
    oneYearReturn: '13.1%',
    expenseRatio: '0.91%',
    aum: '₹10,802 Cr'
  },
  {
    name: 'WealthVista Corporate Bond Fund',
    category: 'Debt',
    risk: 'Low',
    oneYearReturn: '8.2%',
    expenseRatio: '0.62%',
    aum: '₹6,340 Cr'
  },
  {
    name: 'WealthVista Nifty 50 Index Fund',
    category: 'Index',
    risk: 'Moderate',
    oneYearReturn: '16.8%',
    expenseRatio: '0.19%',
    aum: '₹12,225 Cr'
  },
  {
    name: 'WealthVista Midcap Opportunities Fund',
    category: 'Equity',
    risk: 'High',
    oneYearReturn: '21.7%',
    expenseRatio: '1.28%',
    aum: '₹8,912 Cr'
  },
  {
    name: 'WealthVista Dynamic Asset Allocation Fund',
    category: 'Hybrid',
    risk: 'Moderate',
    oneYearReturn: '11.4%',
    expenseRatio: '0.83%',
    aum: '₹4,980 Cr'
  }
];

const fundRows = document.getElementById('fundRows');
const categoryFilter = document.getElementById('categoryFilter');
const riskFilter = document.getElementById('riskFilter');
const searchFund = document.getElementById('searchFund');

function renderFunds() {
  const category = categoryFilter.value;
  const risk = riskFilter.value;
  const query = searchFund.value.trim().toLowerCase();

  const filtered = funds.filter((fund) => {
    const categoryMatch = category === 'All' || fund.category === category;
    const riskMatch = risk === 'All' || fund.risk === risk;
    const queryMatch = fund.name.toLowerCase().includes(query);
    return categoryMatch && riskMatch && queryMatch;
  });

  fundRows.innerHTML = filtered
    .map(
      (fund) => `
        <tr>
          <td>${fund.name}</td>
          <td>${fund.category}</td>
          <td>${fund.risk}</td>
          <td>${fund.oneYearReturn}</td>
          <td>${fund.expenseRatio}</td>
          <td>${fund.aum}</td>
        </tr>
      `
    )
    .join('');

  if (!filtered.length) {
    fundRows.innerHTML = `
      <tr>
        <td colspan="6">No funds match your filters. Try another combination.</td>
      </tr>
    `;
  }
}

categoryFilter.addEventListener('change', renderFunds);
riskFilter.addEventListener('change', renderFunds);
searchFund.addEventListener('input', renderFunds);

const sipForm = document.getElementById('sipForm');
const calcResult = document.getElementById('calcResult');

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
}

sipForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const monthlySip = Number(document.getElementById('monthlySip').value);
  const annualReturn = Number(document.getElementById('annualReturn').value);
  const years = Number(document.getElementById('years').value);

  if (monthlySip < 500 || annualReturn <= 0 || years <= 0) {
    calcResult.textContent = 'Please enter valid values for SIP amount, return, and duration.';
    return;
  }

  const monthlyRate = annualReturn / 12 / 100;
  const months = years * 12;
  const futureValue =
    monthlySip *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
    (1 + monthlyRate);

  calcResult.textContent = `Estimated future value: ${formatINR(futureValue)}`;
});

const contactForm = document.getElementById('contactForm');
const contactResult = document.getElementById('contactResult');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const capacity = document.getElementById('capacity').value;
  const message = document.getElementById('message').value.trim();

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid || !capacity || !message) {
    contactResult.textContent = 'Please complete all fields with valid information.';
    return;
  }

  contactResult.textContent = `Thanks, ${name}! Our advisor team will contact you within one business day.`;
  contactForm.reset();
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
  mainNav.classList.toggle('open');
});

const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const persistedTheme = localStorage.getItem('wv-theme');

if (persistedTheme === 'dark') {
  root.setAttribute('data-theme', 'dark');
  themeToggle.textContent = 'Light mode';
}

themeToggle.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  if (isDark) {
    root.removeAttribute('data-theme');
    localStorage.setItem('wv-theme', 'light');
    themeToggle.textContent = 'Dark mode';
  } else {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('wv-theme', 'dark');
    themeToggle.textContent = 'Light mode';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
renderFunds();
