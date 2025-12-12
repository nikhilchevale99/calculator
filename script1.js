// script.js
const amountEl = document.getElementById('amount');
const fromEl = document.getElementById('from');
const toEl = document.getElementById('to');
const convertBtn = document.getElementById('convert');
const resultEl = document.getElementById('result');
const messageEl = document.getElementById('message');
const swapBtn = document.getElementById('swap');

// Simple fallback rates (USD-based) used if API is unreachable.
// NOTE: these are static and for fallback only. Update them as needed.
const fallbackRates = {
  USD: 1,
  EUR: 0.91,
  INR: 86.7,
  GBP: 0.79,
  JPY: 157.4,
  AUD: 1.61,
  CAD: 1.34
};

function formatNumber(num){
  // show up to 2 decimal places but hide trailing zeros
  return new Intl.NumberFormat(undefined, {maximumFractionDigits: 2, minimumFractionDigits: 0}).format(num);
}

async function convert(){
  const amount = parseFloat(amountEl.value);
  const from = fromEl.value;
  const to = toEl.value;

  if (!isFinite(amount) || amount < 0){
    resultEl.textContent = 'Enter a valid amount';
    return;
  }

  // quick UI feedback
  messageEl.textContent = 'Fetching rate…';
  convertBtn.disabled = true;
  swapBtn.disabled = true;

  try {
    // Use exchangerate.host convert endpoint (no API key).
    // Example: https://api.exchangerate.host/convert?from=USD&to=INR&amount=100
    const url = https://api.exchangerate.host/convert?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&amount=${encodeURIComponent(amount)};
    const resp = await fetch(url, {cache: 'no-cache'});
    if (!resp.ok) throw new Error('Network response not ok');

    const data = await resp.json();
    if (data && data.result != null){
      const converted = Number(data.result);
      resultEl.textContent = ${formatNumber(converted)} ${to};
      messageEl.textContent = 1 ${from} ≈ ${formatNumber(data.info?.rate ?? converted/amount)} ${to};
      return;
    } else {
      // fallback to local calculation below
      throw new Error('Invalid API response');
    }
  } catch (err) {
    // Fallback: compute using fallbackRates (USD anchor)
    messageEl.textContent = 'API failed — using fallback rates.';
    const fromRate = fallbackRates[from];
    const toRate = fallbackRates[to];

    if (fromRate == null || toRate == null){
      resultEl.textContent = 'Rate not available for selected currency.';
    } else {
      // convert amount -> USD -> target (because rates are USD-based)
      const amountInUSD = amount / fromRate;
      const converted = amountInUSD * toRate;
      resultEl.textContent = ${formatNumber(converted)} ${to};
      messageEl.textContent += ` 1 ${from} ≈ ${formatNumber(toRate / fromRate)} ${to}`;
    }
  } finally {
    convertBtn.disabled = false;
    swapBtn.disabled = false;
  }
}

convertBtn.addEventListener('click', (e) => {
  e.preventDefault();
  convert();
});

swapBtn.addEventListener('click', (e) => {
  e.preventDefault();
  const a = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = a;
  // re-run conversion for UX
  convert();
});

// auto-convert on input changes (debounced)
let debounce;
[amountEl, fromEl, toEl].forEach(el => {
  el.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(convert, 450);
  });
});

// initial convert on page load
window.addEventListener('load', () => {
  // ensure selects have sensible defaults
  if (!fromEl.value) fromEl.value = 'USD';
  if (!toEl.value) toEl.value = 'INR';
  convert();
});