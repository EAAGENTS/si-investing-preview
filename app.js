const signals = [
  { sector: 'Technology', type: 'ETF', ticker: 'XLK', country: 'US', name: 'Technology sector ETF', context: 'Down 5% from all-time high.', price: '$100.00', date: '2026-12-11', time: '10:15' },
  { sector: 'Energy', type: 'ETF', ticker: 'XLE', country: 'US', name: 'Energy sector ETF', context: 'Up 7% in 3 days. Overbought.', side: 'Sell', price: '$95.00', date: '2026-12-11', time: '09:42' },
  { sector: 'Health Care', type: 'ETF', ticker: 'XLV', country: 'US', name: 'Health Care sector ETF', context: 'Down 4% in 2 days. Oversold.', price: '$145.00', date: '2026-12-11', time: '09:15' },
  { topics: ['AI', 'Semiconductors'], sector: 'Technology', type: 'Stock', ticker: 'NVDA', country: 'US', name: 'NVIDIA', price: '$135.00', date: '2026-12-10', time: '09:05' },
  { topics: ['AI', 'Semiconductors'], sector: 'Technology', type: 'Stock', ticker: 'ASML', country: 'NL', name: 'ASML Holding', side: 'Sell', price: '€1,180.00', date: '2026-12-09', time: '15:20' },
  { topics: ['AI', 'Semiconductors'], sector: 'Technology', type: 'Stock', ticker: 'ASML', country: 'NL', name: 'ASML Holding', price: '€1,040.00', date: '2026-12-08', time: '11:10' },
  { sector: 'Communication Services', type: 'ETF', ticker: 'XLC', country: 'US', name: 'Communication Services', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Consumer Discretionary', type: 'ETF', ticker: 'XLY', country: 'US', name: 'Consumer Discretionary', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Consumer Staples', type: 'ETF', ticker: 'XLP', country: 'US', name: 'Consumer Staples', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Energy', type: 'ETF', ticker: 'XLE', country: 'US', name: 'Energy', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Financials', type: 'ETF', ticker: 'XLF', country: 'US', name: 'Financials', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Health Care', type: 'ETF', ticker: 'XLV', country: 'US', name: 'Health Care', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Industrials', type: 'ETF', ticker: 'XLI', country: 'US', name: 'Industrials', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Materials', type: 'ETF', ticker: 'XLB', country: 'US', name: 'Materials', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Real Estate', type: 'ETF', ticker: 'XLRE', country: 'US', name: 'Real Estate', price: '$100.00', date: '2026-12-07', time: '10:00' },
  { sector: 'Utilities', type: 'ETF', ticker: 'XLU', country: 'US', name: 'Utilities', price: '$100.00', date: '2026-12-07', time: '10:00' },

  { topics: ['Space'], sector: 'Industrials', type: 'Stock', ticker: 'PL', country: 'US', name: 'Planet Labs', price: '$100.00', date: '2026-12-07', time: '09:00' },
  { topics: ['Drones'], sector: 'Industrials', type: 'Stock', ticker: 'KTOS', country: 'US', name: 'Kratos', price: '$100.00', date: '2026-12-07', time: '09:00' },
  { topics: ['Crypto'], sector: 'Financials', type: 'Stock', ticker: 'COIN', country: 'US', name: 'Coinbase', price: '$100.00', date: '2026-12-07', time: '09:00' },
  { topics: ['Nuclear'], sector: 'Utilities', type: 'Stock', ticker: 'CEG', country: 'US', name: 'Constellation Energy', price: '$100.00', date: '2026-12-07', time: '09:00' },
  { topics: ['Solar'], sector: 'Technology', type: 'Stock', ticker: 'FSLR', country: 'US', name: 'First Solar', price: '$100.00', date: '2026-12-07', time: '09:00' },
  { topics: ['Cybersecurity'], sector: 'Technology', type: 'Stock', ticker: 'CRWD', country: 'US', name: 'CrowdStrike', price: '$100.00', date: '2026-12-07', time: '09:00' },
  { topics: ['Defense'], sector: 'Industrials', type: 'Stock', ticker: 'LMT', country: 'US', name: 'Lockheed Martin', price: '$100.00', date: '2026-12-07', time: '09:00' },

];
const signalTableDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: '2-digit', timeZone: 'UTC' });
const signalDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const rows = document.querySelector('#rows');
const search = document.querySelector('#signal-search');
const fullPrompt = search.placeholder;
const narrowSearch = matchMedia('(max-width:480px)');
function sizeSearchPrompt() {
  search.placeholder = narrowSearch.matches ? 'Search signals…' : fullPrompt;
}
sizeSearchPrompt();
narrowSearch.addEventListener('change',sizeSearchPrompt);
const typeButtons = [...document.querySelectorAll('.type-filter [data-type]')];
const sectorButtons = [...document.querySelectorAll('.sector-filter [data-sector]')];
const topicButtons = [...document.querySelectorAll('[data-topic]')];
const countryButtons = [...document.querySelectorAll('[data-country]')];
const filterButtons = { type: typeButtons, sector: sectorButtons, topic: topicButtons, country: countryButtons };
const splitLayout = matchMedia('(min-width:1024px)');
const directions = [...document.querySelectorAll('.side-options button')];
function direction() {
  return document.querySelector('#trades-view').hidden
    ? directions.find(b => b.getAttribute('aria-pressed') === 'true').value : '';
}
for (const choice of directions) choice.onclick = () => {
  for (const button of directions) button.setAttribute('aria-pressed',String(button===choice));
  render();
};
splitLayout.addEventListener('change', () => render());
const empty = document.querySelector('#signal-empty');
const dialog = document.querySelector('#details');
const historyPanel = document.querySelector('#signal-chart-panel');
const historyChart = document.querySelector('#signal-history-chart');
let signalHistoryPoints = [];
let selectedSignal = null;
let visibleSignals = [];
let signalsVisible = false;
let rotationPaused = false;
let manualSelection = false;
function stopRotation() {
  manualSelection = true;
  rotationPaused = true;
}
function updatePreviewArrows(panel, items, selected) {
  const index = items.indexOf(selected);
  panel.querySelector('[data-step="-1"]').disabled = index <= 0;
  panel.querySelector('[data-step="1"]').disabled = index < 0 || index >= items.length - 1;
}
function show(title, content) {
  document.querySelector('#dialog-title').textContent = title;
  const paragraph = document.createElement('p');
  paragraph.textContent = content;
  document.querySelector('#dialog-body').replaceChildren(paragraph);
  dialog.showModal();
}
function render() {
  const query = search.value.trim().toLowerCase();
  const enabledTypes = new Set(typeButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.type));
  const enabledSectors = new Set(sectorButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.sector));
  const selectedTopics = topicButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.topic);
  const enabledCountries = new Set(countryButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.country));
  const matchesFilters = ({ ticker, name, type, sector, country, topics = [] }) =>
    enabledTypes.has(type) && enabledCountries.has(country) && enabledSectors.has(sector) &&
    (selectedTopics.length === topicButtons.length || selectedTopics.some(topic => topics.includes(topic))) &&
    (ticker.toLowerCase().includes(query) || name.toLowerCase().includes(query));
  updateFilterControls();
  if (!document.querySelector('#trades-view').hidden) {
    const ranked = examples.filter(matchesFilters);
    ranked.sort((a,b) => displayedReturn(b) - displayedReturn(a));
    renderTrades(ranked.slice(0, 3));
    return;
  }
  rows.replaceChildren();
  const sideFilter = direction();
  const matches = signals.filter(s => matchesFilters(s) && (!sideFilter || (s.side || 'Buy') === sideFilter)).slice(0, 3);
  visibleSignals = matches;
  historyPanel.querySelector('.chart-nav').hidden = matches.length < 2;
  empty.hidden = matches.length > 0;
  if (!matches.includes(selectedSignal)) selectedSignal = matches[0] || null;
  updatePreviewArrows(historyPanel, matches, selectedSignal);
  historyPanel.hidden = !selectedSignal;
  for (const signal of matches) {
    const row = rows.insertRow();
    const company = row.insertCell();
    const detail = document.createElement('small');
    detail.textContent = signal.name;
    const select = document.createElement('button');
    select.type = 'button';
    select.className = 'signal-select';
    select.textContent = signal.ticker;
    select.setAttribute('aria-pressed', String(signal === selectedSignal));
    select.setAttribute('aria-label', 'View chart for ' + signal.ticker + ', ' + (signal.side || 'Buy') + ' signal on ' + signal.date);
    row.addEventListener('click', event => {
      stopRotation();
      selectedSignal = signal;
      render();
      if (window.matchMedia('(max-width: 600px)').matches) {
        historyPanel.focus({ preventScroll: true });
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        historyPanel.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'nearest' });
      } else {
        if (event.detail === 0) {
          rows.querySelector('.signal-select[aria-pressed="true"]').focus({ preventScroll: true });
        }
        if (splitLayout.matches) return;
        const rect = historyPanel.getBoundingClientRect();
        const stickyHeader = document.querySelector('body > header');
        const topInset = stickyHeader?.getBoundingClientRect().bottom || 0;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (rect.bottom > window.innerHeight || rect.top < topInset) {
          historyPanel.scrollIntoView({
            behavior: reducedMotion ? 'instant' : 'smooth',
            block: rect.height <= window.innerHeight - topInset && rect.top < topInset ? 'start' : 'end'
          });
        }
      }
    });
    company.append(select, detail);
    row.classList.toggle('selected-signal', signal === selectedSignal);
    const side = signal.side || 'Buy';
    const badge = document.createElement('span');
    badge.className = 'tag ' + side.toLowerCase();
    badge.textContent = side;
    row.insertCell().append(badge);
    row.insertCell().textContent = signal.price;
    const date = document.createElement('time');
    date.dateTime = signal.date;
    date.textContent = signalTableDate.format(new Date(signal.date));
    row.insertCell().append(date);
    row.insertCell().textContent = signal.time;
    const context = row.insertCell();
    context.className = 'signal-context';
    context.textContent = signal.context || '';
  }
  if (selectedSignal) drawSignalHistory(selectedSignal);
}
function updateFilterControls() {
  const count = Object.values(filterButtons).filter(group => group.some(b => b.getAttribute('aria-pressed') === 'false')).length;
  document.querySelector('.filter-toggle span').textContent = (count + Number(!!direction())) || '';
  for (const [kind, buttons] of Object.entries(filterButtons)) {
    const allSelected = buttons.every(button => button.getAttribute('aria-pressed') === 'true');
    document.querySelector('[data-all="' + kind + '"]').textContent = allSelected ? 'Clear all' : 'Select all';
  }
}
document.querySelectorAll('[data-all]').forEach(control => control.addEventListener('click', () => {
  const buttons = filterButtons[control.dataset.all];
  const select = !buttons.every(button => button.getAttribute('aria-pressed') === 'true');
  buttons.forEach(button => button.setAttribute('aria-pressed', String(select)));
  render();
}));
// Map the adjacent rows into plot coordinates, accounting for desktop zoom.
function signalGrid(plot, top, bottom, labelY) {
  const fallback = {top, bottom, labelY};
  if (!splitLayout.matches) return fallback;
  const view = plot.closest('[id$="-view"]');
  const first = view.querySelector('tbody:not(.locked-preview) tr');
  const locked = view.querySelector('.locked-preview');
  const rect = plot.getBoundingClientRect();
  if (!first || !locked || !rect.height) return fallback;
  const y = node => (node.getBoundingClientRect().top - rect.top) * plot.clientHeight / rect.height;
  const start = Math.max(top, y(first));
  const end = Math.min(bottom, y(locked));
  if (end - start < 120) return fallback;
  return {top:start, bottom:end, labelY:end + locked.getBoundingClientRect().height * plot.clientHeight / rect.height / 2 + 4};
}
function setChartTitle(selector, ticker, name) {
  const detail = document.createElement('span');
  detail.className = 'chart-company';
  detail.textContent = ' · ' + name;
  document.querySelector(selector).replaceChildren(ticker, detail);
}
function drawSignalHistory(signal) {
  setChartTitle('#signal-chart-title', signal.ticker, signal.name);
  const side = signal.side || 'Buy';
  document.querySelector('#chart-context').textContent = signal.context || '';
  const priceLabel = document.querySelector('#signal-chart-price');
  priceLabel.textContent = side + ' signal · ' + signal.price;
  priceLabel.className = side === 'Sell' ? 'sell-key' : 'buy-key';
  document.querySelector('#signal-chart-time').textContent = signalDate.format(new Date(signal.date)) + ' · ' + signal.time + ' CET';
  historyChart.setAttribute('aria-label', 'Illustrative one-year daily price line for ' + signal.ticker + ', ending at the selected ' + side.toLowerCase() + ' signal at ' + signal.price);
  if (historyPanel.closest("[hidden]")) return;
  const width = historyChart.clientWidth;
  const height = historyChart.clientHeight;
  const scale = window.devicePixelRatio || 1;
  historyChart.width = Math.round(width * scale);
  historyChart.height = Math.round(height * scale);
  const ctx = historyChart.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const seed = [...signal.ticker].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const currency = signal.price[0];
  const signalPrice = Number(signal.price.replace(/[^0-9.]/g, ''));
  let random = seed;
  let close = 1;
  const path = Array.from({ length: 252 }, () => {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    close *= 1 + .0007 + (random / 2 ** 32 - .5) * .045;
    return close;
  });
  const values = path.map(value => value / path.at(-1) * signalPrice);
  const dates = [];
  for (let day = new Date(signal.date + 'T00:00:00Z'); dates.length < values.length; day.setUTCDate(day.getUTCDate() - 1)) {
    if (day.getUTCDay() !== 0 && day.getUTCDay() !== 6) dates.unshift(new Date(day));
  }
  const dailyPrices = values;
  const min = Math.min(...dailyPrices);
  const range = Math.max(...dailyPrices) - min;
  ctx.font = getComputedStyle(historyChart).getPropertyValue('--axis-size').trim() + ' system-ui';
  const prices = Array.from({length:4}, (_, i) =>
    currency + Math.round(min + range * i / 3).toLocaleString('en-US'));
  const right = width - 20 - Math.ceil(Math.max(...prices.map(price => ctx.measureText(price).width)));
  const {top,bottom,labelY} = signalGrid(historyChart,splitLayout.matches ? 10 : 14,height-23,height-5);
  historyPanel.querySelector('#signal-hover-marker').style.bottom = (height-bottom)+'px';
  const xAt = i => 8 + i * (right - 8) / (dailyPrices.length - 1);
  const yAt = price => bottom - (price - min) / range * (bottom - top);
  ctx.strokeStyle = '#343746';
  ctx.fillStyle = '#a9adc0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = bottom - i * (bottom - top) / 3;
    ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(right, y); ctx.stroke();
    ctx.fillText(prices[i], right + 17, y + 4);
  }
  const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', year: '2-digit', timeZone: 'UTC' });
  for (const fraction of [0, .5, 1]) {
    const date = new Date(Date.parse(signal.date) - Math.round(365 * (1 - fraction)) * 86400000);
    ctx.textAlign = fraction === 0 ? 'left' : fraction === 1 ? 'right' : 'center';
    ctx.fillText(monthLabel.format(date), 8 + (right - 8) * fraction, labelY);
  }
  ctx.strokeStyle = '#e3e5ee';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xAt(0), yAt(dailyPrices[0]));
  for (let i = 1; i < dailyPrices.length; i++) {
    ctx.lineTo(xAt(i), yAt(dailyPrices[i]));
  }
  ctx.stroke();
  const x = xAt(dailyPrices.length - 1);
  const y = yAt(signalPrice);
  const connector = document.querySelector('#signal-connector');
  const panelRect = historyPanel.getBoundingClientRect();
  const plotRect = historyChart.getBoundingClientRect();
  const label = document.querySelector('.chart-signal-meta');
  label.style.transform = '';
  const labelRect = label.getBoundingClientRect();
  // Bounding rectangles include desktop zoom, while SVG and canvas coordinates do not.
  const panelScale = panelRect.width / historyPanel.offsetWidth;
  const plotScale = plotRect.width / width;
  const signalX = plotRect.left + x * plotScale;
  label.style.transform = `translateX(${(plotRect.right - labelRect.right) / panelScale}px)`;
  const line = connector.querySelector('line');
  line.setAttribute('x1', (signalX - panelRect.left) / panelScale);
  line.setAttribute('y1', (labelRect.bottom - panelRect.top) / panelScale);
  line.setAttribute('x2', (signalX - panelRect.left) / panelScale);
  line.setAttribute('y2', (plotRect.top + y * plotScale - panelRect.top) / panelScale);
  connector.style.color = side === 'Sell' ? '#ffabb5' : '#94e1ba';
  const pulse = document.querySelector('#signal-pulse');
  pulse.style.color = side === 'Sell' ? '#ffabb5' : '#94e1ba';
  pulse.hidden = false;
  pulse.style.left = x + 'px';
  pulse.style.top = y + 'px';
  ctx.fillStyle = side === 'Sell' ? '#ffabb5' : '#94e1ba';
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
  signalHistoryPoints = dailyPrices.map((price, index) => ({
    x: xAt(index), y: yAt(price), price,
    date: dates[index],
    currency
  }));
  hideSignalHover();
}
const signalTooltip = document.querySelector('#signal-tooltip');
const signalHoverMarker = document.querySelector('#signal-hover-marker');
function showSignalTooltip(event) {
  if (!signalHistoryPoints.length) return;
  const rect = historyChart.getBoundingClientRect();
  const pointerX = (event.clientX - rect.left) * historyChart.clientWidth / rect.width;
  const point = signalHistoryPoints.reduce((closest, candidate) =>
    Math.abs(candidate.x - pointerX) < Math.abs(closest.x - pointerX) ? candidate : closest
  );
  signalTooltip.textContent = `${signalDate.format(point.date)} · ${point.currency}${point.price.toFixed(2)}`;
  signalTooltip.hidden = false;
  const spacing = signalHistoryPoints[1].x - signalHistoryPoints[0].x;
  signalHoverMarker.style.left = point.x + 'px';
  signalHoverMarker.style.width = spacing + 'px';
  signalHoverMarker.style.setProperty('--hover-point-y', point.y + 'px');
  signalHoverMarker.hidden = false;
}
function hideSignalHover() {
  signalTooltip.hidden = true;
  signalHoverMarker.hidden = true;
}
historyChart.addEventListener('pointermove', showSignalTooltip);
historyChart.addEventListener('pointerdown', showSignalTooltip);
historyChart.addEventListener('pointerleave', hideSignalHover);
new ResizeObserver(() => { if (selectedSignal && historyChart.clientWidth) drawSignalHistory(selectedSignal); }).observe(historyChart);
search.addEventListener('input', render);
Object.values(filterButtons).flat().forEach(button => button.addEventListener('click', () => {
  button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  render();
}));
for (const button of document.querySelectorAll('[data-account]')) {
  button.onclick = () => show('Account access', 'A future version will support sign-in with Google or an email link. This local preview does not collect data.');
}
for (const info of document.querySelectorAll('.benefit-info')) {
  const button = info.querySelector('.benefit-info-button');
  const tooltip = info.querySelector('.benefit-tooltip');
  const setOpen = open => {
    tooltip.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  info.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') setOpen(true); });
  info.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse' && document.activeElement !== button) setOpen(false); });
  button.addEventListener('click', () => setOpen(tooltip.hidden));
  button.addEventListener('blur', () => setOpen(false));
  button.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
}
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => { document.querySelector('.mobile-nav').open = false; });
});
document.querySelector('#intro-plans-link').addEventListener('click', event => {
  event.preventDefault();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('#plans').scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
  history.pushState(null, '', '#plans');
});
for (const button of document.querySelectorAll('[data-signup]')) {
  button.onclick = () => show('Create a free account', 'Account creation is not available in this preview yet.');
}
const joinDialog = document.querySelector('#free-join');
const inviteUrl = ''; // Set to the free community invite before launch.
const joinStatus = joinDialog.querySelector('[role="status"]');
const freeButton = document.querySelector('#alert-example');
freeButton.setAttribute('aria-haspopup', 'dialog');
freeButton.onclick = () => joinDialog.showModal();
const goals = joinDialog.querySelector('details');
const source = joinDialog.querySelector('#join-source');
const goalSummary = goals.querySelector('summary');
const goalPrompt = goalSummary.textContent;
function updateJoinFields() {
  const selected = [...goals.querySelectorAll('input:checked')].map(box => box.value);
  goalSummary.textContent = selected.length > 1 ? selected.length + ' goals selected' : selected[0] || goalPrompt;
  goals.nextElementSibling.hidden = !selected.includes('Something else');
  source.parentElement.nextElementSibling.hidden = source.value !== 'Other';
}
joinDialog.addEventListener('change', updateJoinFields);
joinDialog.onclose = () => {
  joinDialog.querySelector('form').reset();
  goals.open = false;
  updateJoinFields();
  joinDialog.scrollTop = 0;
  joinStatus.hidden = true;
};
document.querySelector('#join-action').onclick = () => {
  if (inviteUrl) {
    window.location.assign(inviteUrl);
    return;
  }
  joinStatus.hidden = false;
  joinStatus.scrollIntoView({block:'nearest'});
};

const backtestPerformance = {
  mag7: [
    ['2026', 28.13366132, 9.79777348],
    ['2025', 54.47409465, 25.8114338],
  ],
  sectors: [
    ['2026', 15.59867945, 6.25015446],
    ['2025', 25.98588899, 11.36308215],
  ],
};
const universe = { value: 'sectors' };
const performanceBody = document.querySelector('#performance-rows');
function renderPerformance() {
  performanceBody.replaceChildren();
  for (const [period, strategy, dca] of backtestPerformance[universe.value]) {
    const row = performanceBody.insertRow();
    const label = document.createElement('th');
    label.scope = 'row';
    const periodButton = document.createElement('button');
    periodButton.type = 'button';
    periodButton.className = 'performance-period';
    periodButton.textContent = period;
    periodButton.setAttribute('aria-pressed', String(period === '2026'));
    label.append(periodButton);
    row.addEventListener('click', () => selectPerformancePeriod(period, strategy, dca, periodButton));
    row.append(label);
    const strategyValue = document.createElement('span');
    strategyValue.className = 'performance-strategy-value';
    strategyValue.textContent = strategy.toFixed(1) + '%';
    row.insertCell().append(strategyValue);
    row.insertCell().textContent = dca.toFixed(1) + '%';
    const uplift = (strategy - dca) / dca * 100;
    const cell = row.insertCell();
    cell.className = uplift < 0 ? 'negative' : 'positive';
    cell.textContent = (strategy / dca).toFixed(1) + '×';
  }
}
const [, sectorSignalReturn, sectorHoldReturn] = backtestPerformance.sectors[0];
const sectorMultiple = (sectorSignalReturn / sectorHoldReturn).toFixed(1) + '×';
for (const [method, value] of [['hold', sectorHoldReturn], ['signal', sectorSignalReturn]]) {
  document.querySelectorAll('[data-sector-return="' + method + '"]').forEach(label => {
    label.textContent = value.toFixed(Number(label.dataset.decimals ?? 1)) + '%';
  });
}
document.querySelectorAll('[data-sector-multiple]').forEach(label => {
  label.textContent = sectorMultiple;
});
document.querySelectorAll('a[href="#sector-backtest"]').forEach(link => {
  link.addEventListener('click', () => {
    universe.value = 'sectors';
    renderPerformance();
    document.querySelector('#sector-backtest').open = true;
  });
});
renderPerformance();

function drawJourneyChart(canvas) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const values = [42, 48, 44, 37, 31, 39, 45, 54, 50, 42, 36, 44, 53, 63, 58, 65, 72];
  const point = i => [20 + i * (width - 40) / (values.length - 1), height - 24 - (values[i] - 25) / 50 * (height - 32)];
  ctx.strokeStyle = '#343746';
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(0, i * height / 4); ctx.lineTo(width, i * height / 4); ctx.stroke();
  }
  ctx.beginPath();
  [1, 4, 7, 10, 13, 16].forEach((index, i) => {
    const [x, y] = point(index);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#bfaaff'; ctx.lineWidth = 2; ctx.stroke();
  const monthly = canvas.dataset.chart === 'monthly';
  const marks = monthly ? [1, 4, 7, 10, 13, 16] : [4, 7, 10, 16];
  marks.forEach((index, i) => {
    const [x, y] = point(index);
    ctx.fillStyle = monthly || i % 2 === 0 ? '#94e1ba' : '#ffabb5';
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#a9adc0';
  ctx.font = '9px system-ui';
  ctx.textAlign = 'center';
  [1, 4, 7, 10, 13, 16].forEach((index, i) => {
    ctx.fillText(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i], point(index)[0], height - 5);
  });
}
const sectorTooltip = document.querySelector('#sector-tooltip');
const sectorWheel = document.querySelector('.sector-wheel');
for (const sector of document.querySelectorAll('.wheel-sector')) {
  sector.setAttribute('aria-describedby', 'sector-tooltip');
  const showSector = () => {
    sectorTooltip.textContent = sector.dataset.sector;
    sectorTooltip.hidden = false;
    const wheelRect = sectorWheel.getBoundingClientRect();
    const sectorRect = sector.getBoundingClientRect();
    const left = sectorRect.left - wheelRect.left + sectorRect.width / 2 - sectorTooltip.offsetWidth / 2;
    sectorTooltip.style.left = `${Math.max(4, Math.min(left, wheelRect.width - sectorTooltip.offsetWidth - 4))}px`;
    const above = sectorRect.top - wheelRect.top - sectorTooltip.offsetHeight - 7;
    sectorTooltip.style.top = `${above >= 0 ? above : sectorRect.bottom - wheelRect.top + 7}px`;
  };
  sector.addEventListener('mouseenter', showSector);
  sector.addEventListener('focus', showSector);
  sector.addEventListener('click', showSector);
  sector.addEventListener('mouseleave', () => {
    if (document.activeElement !== sector) sectorTooltip.hidden = true;
  });
  sector.addEventListener('blur', () => { sectorTooltip.hidden = true; });
}
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('.wheel-sector')) sectorTooltip.hidden = true;
});
const journeyCharts = document.querySelectorAll('.journey-chart');
function drawJourneyCharts() { journeyCharts.forEach(drawJourneyChart); }
drawJourneyCharts();
window.addEventListener('resize', drawJourneyCharts);


document.addEventListener('click', event => {
  for (const menu of document.querySelectorAll('.filter-menu[open]')) {
    if (!menu.contains(event.target)) menu.open = false;
  }
});
document.querySelector('.filter-menus').addEventListener('keydown', event => {
  const menu = event.target.closest('.filter-menu[open]');
  if (event.key !== 'Escape' || !menu) return;
  event.preventDefault();
  menu.open = false;
  menu.querySelector('summary').focus();
});

// Rotate only while the preview is visible and the visitor has not started exploring it.
const signalSection = document.querySelector('#signalen');
const reducedSignalMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let visibleTrades = [];
let rotationTimer;
let exploringChart = false;
function stepPreview(step, automatic = false) {
  const trades = !document.getElementById('trades-view').hidden;
  const items = trades ? visibleTrades : visibleSignals;
  if (items.length < 2) return;
  const current = items.indexOf(trades ? activeTrade : selectedSignal);
  const reset = automatic && current === items.length - 1;
  const next = items[reset ? 0 : current + step];
  if (!next) return;
  if (trades) {
    displayTrade(next);
  } else {
    selectedSignal = next;
    render();
  }
}
for (const button of signalSection.querySelectorAll('.chart-nav button')) {
  button.addEventListener('click', () => {
    stopRotation();
    stepPreview(Number(button.dataset.step));
  });
}
function restartRotation() {
  clearInterval(rotationTimer);
  if (!signalsVisible || document.hidden || reducedSignalMotion.matches) return;
  rotationTimer = setInterval(() => {
    if (rotationPaused || exploringChart) return;
    const arrow = signalSection.querySelector('div[id$="-view"]:not([hidden]) .chart-nav:not([hidden]) button[data-step="1"]');
    if (!arrow) return;
    const resetting = arrow.disabled;
    stepPreview(1, true);
    if (resetting) return;
    arrow.animate([
      { backgroundColor: '#40345a', borderColor: '#c0aaff', color: '#fff' },
      { backgroundColor: 'transparent', borderColor: '#49475d', color: 'var(--accent)' }
    ], { duration: 480, easing: 'ease-out' });
  }, 5000);
}
new IntersectionObserver(entries => {
  signalsVisible = entries[0].isIntersecting;
  restartRotation();
}, { threshold: 0.1 }).observe(signalSection);
document.addEventListener('visibilitychange', restartRotation);
reducedSignalMotion.addEventListener('change', restartRotation);
signalSection.addEventListener('pointerdown', () => { rotationPaused = true; });
signalSection.addEventListener('focusin', () => { rotationPaused = true; });
for (const plot of signalSection.querySelectorAll('.closed-chart, .signal-chart-panel')) {
  plot.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') exploringChart = true;
  });
  plot.addEventListener('pointerleave', () => {
    exploringChart = false;
    restartRotation();
  });
}

const timeline = document.querySelector('.performance-timeline svg');
const monthNames = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });
const benchmarkPoints = timeline.querySelector('.timeline-benchmark').points;
const strategyPoints = timeline.querySelector('.timeline-strategy').points;
const timelineTooltip = document.createElement('div');
timelineTooltip.className = 'performance-month-tooltip';
timelineTooltip.hidden = true;
timeline.after(timelineTooltip);
const monthMarkers = ['benchmark', 'strategy'].map(series => {
  const marker = document.createElementNS(timeline.namespaceURI, 'path');
  marker.setAttribute('class', 'timeline-endpoint timeline-' + series + '-dot');
  marker.setAttribute('visibility', 'hidden');
  marker.setAttribute('pointer-events', 'none');
  marker.setAttribute('aria-hidden', 'true');
  timeline.append(marker);
  return marker;
});


const timelineShapes = [benchmarkPoints, strategyPoints].map(points =>
  Array.from(points, point => (168.75 - point.y) / (168.75 - points.getItem(points.length - 1).y))
);

function selectPerformancePeriod(period, strategyReturn, benchmarkReturn, button) {
  performanceBody.querySelectorAll('.performance-period').forEach(control => {
    control.setAttribute('aria-pressed', String(control === button));
  });
  const monthCount = 12;
  const scale = period === '2026' ? 20 : 30;
  const yAt = value => 168.75 - 133.65 * value / scale;
  const returns = [benchmarkReturn, strategyReturn];
  const series = timelineShapes.map((shape, index) =>
    Array.from({ length: monthCount }, (_, month) => {
      const value = shape[Math.round(month * (shape.length - 1) / (monthCount - 1))] * returns[index];
      return { x: 30 + month * 355 / (monthCount - 1), y: yAt(value), value };
    })
  );
  document.querySelector('#chart-year').textContent = period;
  const row = button.closest('tr');
  document.querySelector('[data-year-step="-1"]').disabled = !row.nextElementSibling;
  document.querySelector('[data-year-step="1"]').disabled = !row.previousElementSibling;
  timeline.setAttribute('aria-label', period + ' illustrative monthly return paths');
  const axis = timeline.querySelector('.timeline-percent-axis');
  const grid = timeline.querySelector('.timeline-grid path');
  axis.replaceChildren();
  const lines = [];
  for (let value = scale; value >= 0; value -= 5) {
    const y = yAt(value);
    const label = document.createElementNS(timeline.namespaceURI, 'text');
    label.setAttribute('x', '25');
    label.setAttribute('y', y);
    label.textContent = value + '%';
    axis.append(label);
    lines.push('M30 ' + y + 'H385');
  }
  grid.setAttribute('d', lines.join(' '));
  const months = timeline.querySelectorAll('.timeline-axis:not(.timeline-percent-axis) text');
  months[1].textContent = monthCount === 9 ? 'May' : 'Jun';
  months[2].textContent = monthCount === 9 ? 'Sep' : 'Dec';
  ['benchmark', 'strategy'].forEach((name, index) => {
    const points = series[index];
    const end = points.at(-1);
    timeline.querySelector('.timeline-' + name).setAttribute('points', points.map(p => p.x + ',' + p.y).join(' '));
    timeline.querySelector('.timeline-endpoint.timeline-' + name + '-dot').setAttribute('d', 'M385 ' + end.y + 'h0');
    const label = timeline.querySelector('.timeline-end.timeline-' + name + '-dot');
    label.setAttribute('y', end.y);
    label.textContent = end.value.toFixed(1) + '%';
  });
  const top = series[1].at(-1).y + 14;
  const bottom = series[0].at(-1).y - 14;
  const [shaft, head] = timeline.querySelectorAll('.timeline-return-gap path');
  shaft.setAttribute('d', 'M398 ' + top + 'V' + bottom);
  head.setAttribute('d', 'M394 ' + (top + 4) + 'L398 ' + top + 'L402 ' + (top + 4));
  const multiple = (strategyReturn / benchmarkReturn).toFixed(1);
  const multipleLabel = timeline.querySelector('.timeline-multiple');
  multipleLabel.setAttribute('y', (top + bottom) / 2 - 3);
  multipleLabel.setAttribute('aria-label', multiple + ' times return');
  multipleLabel.querySelector('tspan').textContent = multiple + '×';
  updateMoneyDemo(period, series);
  renderPerformanceMonths(series, Number(period.slice(0, 4)));
}

function renderPerformanceMonths(series, year) {
  timeline.querySelectorAll('.performance-month-target').forEach(target => target.remove());
  timelineTooltip.hidden = true;
  monthMarkers.forEach(marker => marker.setAttribute('visibility', 'hidden'));
  for (let month = 0; month < series[0].length; month++) {
    const points = series.map(line => line[month]);
    const [benchmark, strategy] = points;
    const monthName = monthNames.format(new Date(Date.UTC(year, month, 1)));
    const summary = monthName + ' · S&P 500 ' + benchmark.value.toFixed(1) +
      '% · Our approach ' + strategy.value.toFixed(1) + '%';
    const target = document.createElementNS(timeline.namespaceURI, 'rect');
    const width = 355 / (series[0].length - 1);
    target.setAttribute('x', benchmark.x - width / 2);
    target.setAttribute('y', '16.2');
    target.setAttribute('width', width);
    target.setAttribute('height', '152.55');
    target.setAttribute('tabindex', '0');
    target.setAttribute('aria-label', summary);
    target.setAttribute('class', 'performance-month-target');
    const showMonth = () => {
      timelineTooltip.textContent = summary;
      timelineTooltip.hidden = false;
      points.forEach((point, index) => {
        monthMarkers[index].setAttribute('d', 'M' + point.x + ' ' + point.y + 'h0');
        monthMarkers[index].setAttribute('visibility', 'visible');
      });
    };
    const hideMonth = () => {
      timelineTooltip.hidden = true;
      monthMarkers.forEach(marker => marker.setAttribute('visibility', 'hidden'));
    };
    target.addEventListener('pointerenter', showMonth);
    target.addEventListener('pointerleave', hideMonth);
    target.addEventListener('click', showMonth);
    target.addEventListener('focus', showMonth);
    target.addEventListener('blur', hideMonth);
    timeline.append(target);
  }
}

const demoYear = document.querySelector('#demo-start-year');
const demoMonth = document.querySelector('#demo-month');
const demoBalance = document.querySelector('#demo-balance');
const demoDeposit = document.querySelector('#demo-deposit');
const demoResults = document.querySelector('#demo-results');
const euros = new Intl.NumberFormat('nl-NL', {style: 'currency', currency: 'EUR', maximumFractionDigits: 0});
for (let month = 0; month < 12; month++) {
  demoMonth.add(new Option(monthNames.format(new Date(Date.UTC(2026, month, 1))), month));
}

// Convert cumulative chart points to month-to-month growth before applying cash flows.
function projectedPath(points, start, months, balance, deposit) {
  const path = [balance];
  for (let offset = 0; offset < months; offset++) {
    const month = (start + offset) % 12;
    const previous = month ? 100 + points[month - 1].value : 100;
    balance = (balance + deposit) * (100 + points[month].value) / previous;
    path.push(balance);
  }
  return path;
}

const growthChart = document.querySelector('#growth-chart');
const growthDate = document.querySelector('#growth-date');
const compactEuro = new Intl.NumberFormat('en-IE', {
  style: 'currency', currency: 'EUR', notation: 'compact', maximumSignificantDigits: 3
});
let growthData;

function drawGrowth() {
  if (!growthData) return;
  const { paths, start, period, months, dates } = growthData;
  growthChart.hidden = false;
  const width = growthChart.clientWidth;
  if (!width) return;
  const bottom = width < 420 ? 190 : 235;
  const left = 60, right = width - 10;
  const peak = Math.max(1, ...paths.flat());
  const unit = 10 ** Math.floor(Math.log10(peak / 4));
  const step = Math.ceil(peak / 4 / unit) * unit;
  const x = i => left + (right - left) * i / months;
  const y = amount => bottom - (bottom - 14) * amount / (4 * step);
  growthChart.setAttribute('viewBox', '0 0 ' + width + ' ' + (bottom + 30));
  growthChart.replaceChildren();
  function add(tag, attrs, text) {
    const node = document.createElementNS(growthChart.namespaceURI, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    growthChart.append(node);
    return node;
  }
  for (let k = 0; k <= 4; k++) {
    const pos = y(k * step);
    add('line', {x1:left, x2:right, y1:pos, y2:pos, stroke:'var(--line)'});
    add('text', {x:left - 7, y:pos + 4, 'text-anchor':'end'}, compactEuro.format(k * step));
  }
  const long = months === 360;
  const ticks = Math.min(months, width < 420 ? 3 : 6);
  for (let k = 0; k <= ticks; k++) {
    const i = Math.round(k * months / ticks);
    const label = !i ? 'Start' : long ? 'Yr ' + i / 12 : dates[i-1].slice(0,3) + ' ' + dates[i-1].slice(-2);
    add('text', {x:x(i), y:bottom + 21, 'text-anchor': !i ? 'start' : i === months ? 'end' : 'middle'}, label);
  }
  const colors = ['var(--green)', '#cbd0df', 'var(--accent)'];
  const names = ['Total contributed', 'S&P 500', 'Our strategy'];
  demoResults.replaceChildren();
  const values = paths.map((path, j) => {
    add('polyline', {points:path.map((amount,i)=>x(i)+','+y(amount)).join(' '),
      fill:'none', stroke:colors[j], 'stroke-width':j ? 2 : 1.5,
      'stroke-linejoin':'round', 'stroke-dasharray':j ? 'none' : '4 4'});
    const row = document.createElement('div');
    row.style.setProperty('--series', colors[j]);
    const value = document.createElement('strong');
    row.append(names[j],value);
    demoResults.append(row);
    return value;
  });
  const guide = add('line', {y1:10, y2:bottom, stroke:'#aaa5bf', 'stroke-dasharray':'3 4'});
  const markers = colors.map(fill=>add('circle',{fill,r:3.5}));
  let currentMonth = months;
  function showPoint(i) {
    currentMonth = i;
    const duration = [Math.floor(i/12), i%12].map((n,j) => n ? n + (j ? ' month' : ' year') + (n === 1 ? '' : 's') : '').filter(Boolean).join(' ');
    const when = !i ? 'at the start' : long ? 'after ' + duration : 'by ' + dates[i-1];
    growthDifference.textContent = euros.format(paths[2][i]) + ' with our strategy ' + when + '.';
    guide.setAttribute('x1',x(i));
    guide.setAttribute('x2',x(i));
    guide.setAttribute('opacity',i===months ? 0 : .6);
    growthDate.textContent = !i ? 'Starting balance' : long
      ? 'After ' + [Math.floor(i/12), i%12].map((n,j) => n ? n + (j ? ' month' : ' year') + (n === 1 ? '' : 's') : '').filter(Boolean).join(' · ')
      : 'End of ' + dates[i-1];
    paths.forEach((path,j)=>{
      markers[j].setAttribute('cx',x(i));
      markers[j].setAttribute('cy',y(path[i]));
      values[j].textContent=euros.format(path[i]);
    });
  }
  growthChart.onpointerdown = growthChart.onpointermove = event => {
    const rect = growthChart.getBoundingClientRect();
    const pos = (event.clientX - rect.left) * width / rect.width;
    showPoint(Math.max(0,Math.min(months,Math.round((pos-left)*months/(right-left)))));
  };
  growthChart.onkeydown = event => {
    const next = { ArrowLeft: currentMonth-1, ArrowRight: currentMonth+1, Home: 0, End: months }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    showPoint(Math.max(0, Math.min(months, next)));
  };
  growthChart.onblur = growthChart.onpointerleave = growthChart.onpointercancel = () => showPoint(months);
  showPoint(months);
}
let lastGrowthWidth;
new ResizeObserver(([entry]) => {
  if (lastGrowthWidth === entry.contentRect.width) return;
  lastGrowthWidth = entry.contentRect.width;
  drawGrowth();
}).observe(growthChart);

const shortRange = document.querySelector('#demo-short');
const longRange = document.querySelector('#demo-long');
const growthDifference = document.querySelector('#growth-difference');
const rateFields = [document.querySelector('#fund-rate'), document.querySelector('#strategy-rate')];
const ratePreset = document.querySelector('#rate-preset');
function updateMoneyDemo(period, series) {
  const annual = backtestPerformance[universe.value];
  const today = new Date();
  const finalYear = Math.min(today.getFullYear(), 2026);
  const finalMonth = today.getFullYear() > 2026 ? 11 : today.getMonth() - 1;
  function applyRatePreset() {
    const preset = ratePreset.value;
    const rows = preset === 'average' ? annual : annual.filter(([year]) => year === preset);
    if (rows.length) {
      rateFields.forEach((field, i) => {
        const total = rows.reduce((sum, row) => sum + row[2 - i], 0);
        field.value = (total / rows.length).toFixed(1);
      });
    }
    calculate();
  }
  ratePreset.onchange = applyRatePreset;
  function calculate() {
    const long = longRange.getAttribute('aria-pressed') === 'true';
    demoMonth.disabled = demoYear.disabled = long;
    document.querySelector('#rate-panel').hidden = !long;
    for (const field of rateFields) {
      const marker = field.parentElement.querySelector('span');
      const context = document.createElement('canvas').getContext('2d');
      const style = getComputedStyle(field);
      context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const displayed = field.value.replace('.', new Intl.NumberFormat().format(1.1).replace(/\d/g, ''));
      marker.style.left = `min(${8 + context.measureText(displayed || '0').width + 1}px, calc(100% - 19px))`;
    }
    const invalidRate = long && rateFields.some(field => !field.value || !field.validity.valid);
    if (invalidRate || [demoBalance, demoDeposit].some(field => !field.value || !field.validity.valid)) {
      growthDifference.textContent = ''; growthData = null; growthChart.hidden = true; growthDate.textContent = '';
      demoResults.textContent = invalidRate ? 'Enter annual returns of −100% or higher.' : 'Enter amounts from €0 to €100,000,000.';
      return;
    }
    const year = Number(demoYear.value), month = Number(demoMonth.value);
    const balance = demoBalance.valueAsNumber, deposit = demoDeposit.valueAsNumber;
    const dates = [];
    if (!long) for (let y=year; y<=finalYear; y++) for (let m=(y===year ? month : 0); m <= (y===finalYear ? finalMonth : 11); m++) dates.push({year:y, month:m});
    if (!long && !dates.length) {
      growthData = null; growthChart.hidden = true; growthDate.textContent = growthDifference.textContent = '';
      demoResults.textContent = 'Choose a starting month before the latest completed month.'; return;
    }
    const months = long ? 360 : dates.length;
    const contributions = Array.from({length: months + 1}, (_, i) => balance + i * deposit);
    const paths = long ? rateFields.map(field => {
      const factor = (1 + field.valueAsNumber / 100) ** (1 / 12), path = [balance];
      for (let i=0; i<months; i++) path.push((path[i] + deposit) * factor);
      return path;
    }) : [2,1].map((rateIndex, index) => {
      const path = [balance];
      for (const {year:y,month:m} of dates) {
        const row = annual.find(r => Number(r[0]) === y);
        const rate = row[rateIndex], shape = timelineShapes[index];
        const current = shape[Math.round(m * (shape.length - 1) / 11)] * rate;
        const previous = m ? shape[Math.round((m - 1) * (shape.length - 1) / 11)] * rate : 0;
        path.push((path.at(-1) + deposit) * (100 + current) / (100 + previous));
      }
      return path;
    });
    if (paths.some(path => !Number.isFinite(path.at(-1) * 100))) {
      growthData = null; growthChart.hidden = true; growthDifference.textContent = growthDate.textContent = '';
      demoResults.textContent = 'Try a smaller annual return.'; return;
    }
    growthData = { paths: [contributions, ...paths], start:month, period, months,
      dates: dates.map(d => monthNames.format(new Date(Date.UTC(d.year,d.month,1))) + ' ' + d.year) };
    drawGrowth();
  }
  for (const button of [shortRange, longRange]) button.onclick = () => {
    shortRange.setAttribute('aria-pressed', String(button === shortRange));
    longRange.setAttribute('aria-pressed', String(button === longRange)); calculate();
  };
  for (const field of [demoYear, demoMonth, demoBalance, demoDeposit]) field.oninput = calculate;
  for (const field of rateFields) field.oninput = () => {
    ratePreset.value = 'custom';
    calculate();
  };
  applyRatePreset();
}

for (const arrow of document.querySelectorAll('[data-year-step]')) {
  arrow.addEventListener('click', () => {
    const years = [...performanceBody.querySelectorAll('.performance-period')].reverse();
    const current = years.findIndex(year => year.getAttribute('aria-pressed') === 'true');
    years[current + Number(arrow.dataset.yearStep)]?.click();
  });
}
performanceBody.querySelector('.performance-period').click();

// Illustrative trades only. Rank by the price change between entry and exit.
const examples = [
  ['XLK','2026-04-06',80,'2026-10-06',100,[80,84,82,86,85,90,94,91,96,100]],
  ['XLE','2026-06-15',75,'2026-11-12',88.5,[75,74,78,81,79,84,82,85,88.5]],
  ['XLV','2026-08-03',125,'2026-12-01',140,[125,128,124,129,133,132,137,140]],
  ['NVDA','2026-07-07',120,'2026-11-09',132,[120,119,124,122,128,132]],
  ['PL','2026-08-11',10,'2026-11-18',10.8,[10,10.3,9.9,10.5,10.8]],
  ['COIN','2026-09-10',200,'2026-12-04',210,[200,198,205,202,210]]
].map(([ticker, entry, buy, exit, sell, prices]) => ({
  ...signals.find(signal => signal.ticker === ticker), entry, buy, exit, sell, prices,
  days: (Date.parse(exit) - Date.parse(entry)) / 86400000,
  gain: sell / buy - 1
}));

const returnMode = document.querySelector('.return-mode');
const returnHeader = returnMode.parentElement;
const returnSelect = returnMode.querySelector('select');
const mobileReturns = matchMedia('(max-width:600px)');
function displayedReturn(trade) {
  if (returnSelect.value === 'total') return trade.gain;
  return Math.expm1(Math.log1p(trade.gain) / Math.max(1, trade.days));
}
function positionReturnMode() {
  const firstCell = closedTable.rows[0]?.cells[4];
  const target = mobileReturns.matches && firstCell ? firstCell : returnHeader;
  if (returnMode.parentElement !== target) target.prepend(returnMode);
}
mobileReturns.addEventListener('change', positionReturnMode);
returnMode.addEventListener('click', event => event.stopPropagation());
returnSelect.addEventListener('pointerdown', () => returnMode.classList.add('pointer-open'));
returnSelect.addEventListener('keydown', () => returnMode.classList.remove('pointer-open'));
returnSelect.addEventListener('blur', () => returnMode.classList.remove('pointer-open'));
returnSelect.addEventListener('change', () => {
  const keyboardFocus = !returnMode.classList.contains('pointer-open') && returnSelect.matches(':focus-visible');
  activeTrade = null;
  render();
  if (keyboardFocus) returnSelect.focus({preventScroll:true});
  else returnSelect.blur();
});

const closedTable = document.querySelector('.closed-table tbody');
const tradePlot = document.querySelector('.closed-chart svg');
const pct = n => (n > 0 ? '+' : '') + (100*n).toFixed(1) + '%';
const dayMs = 86400000;
function monthsBefore(ms, count) {
  const d = new Date(ms);
  const end = Date.UTC(d.getUTCFullYear(), d.getUTCMonth()-count+1, 0);
  return end - Math.max(0, new Date(end).getUTCDate()-d.getUTCDate()) * dayMs;
}

// Synthetic weekday samples for the preview. Replace with exchange closes when connected.
function tradeHistory(trade) {
  const entry = Date.parse(trade.entry), exit = Date.parse(trade.exit);
  const end = exit;
  const start = Math.min(monthsBefore(end,12), monthsBefore(entry,3));
  const anchors = [[start,trade.buy*1.08],[start+(entry-start)*.7,trade.buy*1.14],
    ...trade.prices.map((price,i)=>[entry+(exit-entry)*i/(trade.prices.length-1),price])];
  let segment=1, seed=trade.days, noise=0;
  const data=[];
  for(let date=start;date<=end;date+=dayMs) {
    if([0,6].includes(new Date(date).getUTCDay())) continue;
    while(date>anchors[segment][0]) segment++;
    const [a,p]=anchors[segment-1], [b,q]=anchors[segment];
    const f=(date-a)/(b-a);
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    noise=noise*.88+(seed/4294967296-.5)*.032;
    data.push({date,price:(p+(q-p)*f)*(1+noise*Math.sin(Math.PI*f))});
  }
  return {start,end,entry,exit,data};
}

let activeTrade;
function drawTrade() {
  const width=tradePlot.clientWidth;
  if (!width || !activeTrade) return;
  const {start,end,entry,exit,data}=tradeHistory(activeTrade);
  const prices=data.map(d=>d.price);
  const left=10,right=width-55;
  // Match SVG coordinates to the rendered card so text keeps its natural proportions.
  const {top,bottom,labelY:monthY} = signalGrid(tradePlot,66,tradePlot.clientHeight-28,tradePlot.clientHeight-7);
  if (bottom <= 66) return;
  const low=Math.floor(Math.min(...prices)), step=Math.ceil((Math.max(...prices)-low)/4)||1;
  const x=date=>left+(date-start)/(end-start)*(right-left);
  const y=price=>bottom-(price-low)/(step*4)*(bottom-top);
  const monthLabel=ms=>signalTableDate.format(new Date(ms)).split(' ').slice(1).join(' ');
  tradePlot.setAttribute('viewBox','0 0 '+width+' '+tradePlot.clientHeight);
  tradePlot.setAttribute('preserveAspectRatio','none');
  tradePlot.replaceChildren();
  function add(tag,attrs,label) {
    const node=document.createElementNS(tradePlot.namespaceURI,tag);
    for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    if(label) node.textContent=label;
    tradePlot.append(node);
    return node;
  }
  const shade=add('rect',{y:45,height:bottom-45,fill:'#c0aaff22',width:0});
  for(let i=0;i<5;i++){
    const price=low+step*i;
    add('line',{x1:left,x2:right,y1:y(price),y2:y(price),stroke:'var(--line)'});
    add('text',{x:right+16,y:y(price)+4,fill:'#bac0d2'},'$'+price);
  }
  const intervals=Math.max(2,Math.min(12,Math.floor((right-left)/88)));
  for(let i=0;i<=intervals;i++){
    const date=start+(end-start)*i/intervals;
    add('text',{x:x(date),y:monthY,fill:'#bac0d2','text-anchor':i===0?'start':i===intervals?'end':'middle'},monthLabel(date));
  }
  add('polyline',{points:data.map(d=>x(d.date)+','+y(d.price)).join(' '),fill:'none',stroke:'#cbd0df','stroke-width':1.5});
  add('polyline',{points:data.filter(d=>d.date>=entry&&d.date<=exit).map(d=>x(d.date)+','+y(d.price)).join(' '),fill:'none',stroke:'var(--accent)','stroke-width':2});
  const {days,gain}=activeTrade;
  const label=add('text',{class:'trade-label',y:16,fill:'var(--text)','font-weight':650,'text-anchor':'middle'});
  const percent=document.createElementNS(tradePlot.namespaceURI,'tspan');
  percent.setAttribute('fill','var(--green)');
  percent.textContent=pct(gain);
  label.append(percent, ' in '+days+(days===1?' day':' days'));
  const labelWidth=label.getComputedTextLength();
  const buyX=x(entry),sellX=x(exit);
  const center=Math.max(labelWidth/2+4, Math.min(width-labelWidth/2-4, (buyX+sellX)/2));
  label.setAttribute('x',center);
  const span = sellX - buyX;
  if (span >= 14) {
    add('path',{d:`M${buyX} 25H${sellX}m-6 -4l6 4-6 4`,fill:'none',stroke:'var(--accent)',
      'stroke-width':1.5,'stroke-linecap':'round','stroke-linejoin':'round'});
  }
  for(const [name,date,price,color] of [['Buy',entry,activeTrade.buy,'var(--green)'],['Sell',exit,activeTrade.sell,'#ffabb5']]){
    const pos=x(date);
    const labelY = 44;
    const anchor = span >= 40 ? 'middle' : name === 'Buy' ? 'end' : 'start';
    const offset = span >= 40 ? 0 : name === 'Buy' ? -3 : 3;
    add('line',{x1:pos,x2:pos,y1:labelY+7,y2:y(price),stroke:color,'stroke-dasharray':'3 4'});
    add('text',{class:'trade-label',x:pos+offset,y:labelY,fill:color,'font-weight':700,'text-anchor':anchor},name);
    add('circle',{cx:pos,cy:y(price),r:4.5,fill:color});
  }
  const marker=add('circle',{r:4,fill:'white',stroke:'#443561'});
  const readout=document.querySelector('#closed-readout');
  let index=data.length-1;
  function clear(){
    shade.setAttribute('width',0);
    marker.setAttribute('visibility','hidden');
    const priceAndDate = (price, date) => '$' + price.toFixed(2) +
      (splitLayout.matches ? ' (' + signalTableDate.format(new Date(date)) + ')' : '');
    readout.textContent = 'Buy ' + priceAndDate(activeTrade.buy, activeTrade.entry) +
      ' · Sell ' + priceAndDate(activeTrade.sell, activeTrade.exit);
  }
  function showDay(i){
    index=Math.max(0,Math.min(i,data.length-1));
    const {date,price}=data[index],d=new Date(date);
    const from=Math.max(start,Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1));
    const to=Math.min(end,Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1));
    shade.setAttribute('x',x(from));
    shade.setAttribute('width',x(to)-x(from));
    marker.setAttribute('cx',x(date));
    marker.setAttribute('cy',y(price));
    marker.setAttribute('visibility','visible');
    readout.textContent=signalDate.format(d)+' · $'+price.toFixed(2);
  }
  tradePlot.onpointermove=tradePlot.onpointerdown=e=>{
    const rect=tradePlot.getBoundingClientRect();
    const px=(e.clientX-rect.left)*width/rect.width;
    showDay(data.reduce((best,d,i)=>Math.abs(x(d.date)-px)<Math.abs(x(data[best].date)-px)?i:best,0));
  };
  tradePlot.onpointerleave=tradePlot.onpointercancel=tradePlot.onblur=clear;
  tradePlot.onkeydown=e=>{
    if(e.key==='Escape') clear();
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      showDay(index+(e.key==='ArrowLeft'?-1:1));
    }
  };
  clear();
}
new ResizeObserver(drawTrade).observe(tradePlot);
window.addEventListener('resize', drawTrade);
function displayTrade(trade) {
  const {ticker} = trade;
  closedTable.querySelectorAll('tr').forEach((row, index) => {
    const selected = visibleTrades[index] === trade;
    row.classList.toggle('selected-signal', selected);
    row.querySelector('.trade-ticker').setAttribute('aria-pressed', String(selected));
  });
  setChartTitle('#closed-title', ticker, trade.name);
  activeTrade = trade;
  updatePreviewArrows(document.querySelector('.closed-chart'), visibleTrades, trade);
  drawTrade();
}
function renderTrades(matches) {
  visibleTrades = matches;
  document.querySelector('.closed-chart .chart-nav').hidden = matches.length < 2;
  closedTable.replaceChildren();
  document.querySelector('#trade-empty').hidden = matches.length > 0;
  document.querySelector('.closed-chart').hidden = !matches.length;
  if (!matches.length) {
    activeTrade = null;
    positionReturnMode();
    return;
  }
  for (const trade of matches) {
    const row = closedTable.insertRow();
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = trade.ticker;
    const name = document.createElement('small');
    name.textContent = trade.name;
    button.className = 'trade-ticker';
    button.setAttribute('aria-label', 'View chart for ' + trade.ticker);
    row.insertCell().append(button, name);
    for (const [price, date] of [[trade.buy,trade.entry],[trade.sell,trade.exit]]) {
      const cell = row.insertCell();
      const time = document.createElement('time');
      time.dateTime = date;
      time.textContent = signalTableDate.format(new Date(date));
      cell.append('$' + price.toFixed(2),time);
    }
    row.insertCell().textContent = trade.days;
    const value = displayedReturn(trade);
    row.insertCell().textContent = returnSelect.value === 'daily'
      ? (value > 0 ? '+' : '') + (100 * value).toFixed(2) + '%'
      : pct(value);
    ['ETF','Buy','Sell','Days held',returnSelect.selectedOptions[0].text].forEach((label,i)=>{
      if(i) row.cells[i].dataset.label=label;
    });
    row.onclick = () => {
      stopRotation();
      displayTrade(trade);
      if (!splitLayout.matches) document.querySelector('.closed-chart').scrollIntoView({
        block:'nearest', behavior:reducedSignalMotion.matches ? 'instant' : 'smooth'
      });
    };
  }
  positionReturnMode();
  displayTrade(matches.includes(activeTrade) ? activeTrade : matches[0]);
}

for (const panel of document.querySelectorAll('#signalen .locked-preview td:first-child')) {
  panel.append(document.querySelector('#signal-gate').content.cloneNode(true));
}
const sharedFilters = document.querySelector('.signal-filters');
const toggleFilters = sharedFilters.querySelector('.filter-toggle');
toggleFilters.onclick = () => {
  const expanded = toggleFilters.getAttribute('aria-expanded') === 'true';
  toggleFilters.setAttribute('aria-expanded', String(!expanded));
  if (expanded) sharedFilters.querySelectorAll('details').forEach(menu => menu.open=false);
};
function showPreview(viewId) {
  document.querySelector('#' + viewId + ' .table-wrap').prepend(sharedFilters);
  render();
}
showPreview('trades-view');
const tradeSwitch = document.querySelectorAll('.trade-switch button');
for (const choice of tradeSwitch) {
  choice.onclick = () => {
    rotationPaused = manualSelection;
    exploringChart = false;
    restartRotation();
    for (const button of tradeSwitch) {
      button.setAttribute('aria-pressed', String(button === choice));
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== choice;
    }
    showPreview(choice.getAttribute('aria-controls'));
  };
}
if (new URLSearchParams(location.search).get('view') === 'latest') tradeSwitch[1].click();
