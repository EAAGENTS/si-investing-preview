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
    enabledTypes.has(type) && enabledCountries.has(country) && (sector == null || enabledSectors.has(sector)) &&
    (sector == null || selectedTopics.length === topicButtons.length || selectedTopics.some(topic => topics.includes(topic))) &&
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
  if (!matches.includes(selectedSignal)) selectedSignal = matches.find(s => s.key && s.key === selectedSignal?.key) || matches[0] || null;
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
  historyPanel.dispatchEvent(new Event('selectionchange'));
}
function updateFilterControls() {
  const count = Object.values(filterButtons).filter(group => group.some(b => b.getAttribute('aria-pressed') === 'false')).length;
  document.querySelector('.filter-toggle span').textContent = count || '';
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
  return {top:start, bottom:end, labelY:Math.min(labelY,end + locked.getBoundingClientRect().height * plot.clientHeight / rect.height / 2 + 4)};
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
  document.querySelector('#signal-chart-time').textContent = signalDate.format(new Date(signal.date)) + ' · ' + signal.time + ' ' + (signal.zone || 'CET');
  historyChart.setAttribute('aria-label', (signal.bars ? 'Daily closes and recorded technical signal for ' : 'Illustrative one-year daily price line for ') + signal.ticker + ', ending at the selected ' + side.toLowerCase() + ' signal at ' + signal.price);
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
  const signalPrice = signal.rawPrice ?? Number(signal.price.replace(/[^0-9.]/g, ''));
  const dates = [], dailyPrices = [];
  if (signal.bars) {
    for (const [day,close] of signal.bars) {
      dates.push(new Date(day+'T00:00:00Z'));
      dailyPrices.push(close);
    }
    dates.push(new Date(signal.at));
    dailyPrices.push(signalPrice);
  } else {
    let random = seed;
    let close = 1;
    const path = Array.from({ length: 252 }, () => {
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      close *= 1 + .0007 + (random / 2 ** 32 - .5) * .045;
      return close;
    });
    const values = path.map(value => value / path.at(-1) * signalPrice);
    for (let day = new Date(signal.date + 'T00:00:00Z'); dates.length < values.length; day.setUTCDate(day.getUTCDate() - 1)) {
      if (day.getUTCDay() !== 0 && day.getUTCDay() !== 6) dates.unshift(new Date(day));
    }
    dailyPrices.push(...values);
  }
  const min = Math.min(...dailyPrices);
  const range = Math.max(...dailyPrices) - min || 0.01;
  ctx.font = getComputedStyle(historyChart).getPropertyValue('--axis-size').trim() + ' system-ui';
  const prices = Array.from({length:4}, (_, i) =>
    currency + (min + range * i / 3).toLocaleString('en-US', {maximumFractionDigits: range < 0.1 ? 4 : range < 5 ? 2 : 0}));
  const right = width - 20 - Math.ceil(Math.max(...prices.map(price => ctx.measureText(price).width)));
  const {top,bottom,labelY} = signalGrid(historyChart,splitLayout.matches ? 10 : 14,height-23,height-5);
  historyPanel.querySelector('#signal-hover-marker').style.bottom = (height-bottom)+'px';
  const xAt = i => 8 + i * (right - 8) / (dailyPrices.length - 1);
  const yAt = price => bottom - (price - min) / range * (bottom - top);
  const area = ctx.createLinearGradient(0, top, 0, bottom);
  area.addColorStop(0, 'rgba(203,208,223,.12)');
  area.addColorStop(1, 'rgba(203,208,223,0)');
  ctx.fillStyle = area;
  ctx.beginPath();
  ctx.moveTo(xAt(0), bottom);
  dailyPrices.forEach((price,i) => ctx.lineTo(xAt(i), yAt(price)));
  ctx.lineTo(right, bottom);
  ctx.closePath();
  ctx.fill();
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
    const date = dates[Math.round((dates.length-1)*fraction)];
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
  signalTooltip.textContent = `${signalDate.format(point.date)} · ${point.currency}${point.price.toFixed(point.price < 1 ? 4 : 2)}`;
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

const monthlyPerformance = {"2025": [["2025-01-31", 1021.09, 1038.92, 2.18172414, 4.0262069], ["2025-02-28", 2010.67, 2035.41, 0.75470732, 2.50460976], ["2025-03-31", 2839.75, 2959.77, -8.29200581, -2.0816686], ["2025-04-30", 3809.91, 3950.47, -7.77343986, -2.02545361], ["2025-05-30", 5101.13, 5131.14, 3.42462955, 4.44087727], ["2025-06-30", 6417.6, 6374.56, 12.06548957, 10.82195827], ["2025-07-31", 7590.92, 7503.31, 14.86103933, 12.65773659], ["2025-08-29", 8776.62, 8746.73, 17.41951402, 16.74908411], ["2025-09-30", 10136.99, 10047.44, 22.84056721, 21.04163072], ["2025-10-31", 11407.13, 11094.1, 25.63802706, 19.93459411], ["2025-11-28", 12426.06, 12481.99, 23.98505386, 24.92574644], ["2025-12-31", 13443.19, 13596.69, 22.24994324, 24.61648285]], "2026": [["2026-01-30", 1009.13, 1012.87, 0.94560714, 1.33296429], ["2026-02-27", 1995.2, 2004.32, -0.33777778, 0.304], ["2026-03-31", 2857.62, 2911.77, -7.28265517, -4.51291379], ["2026-04-30", 4256.9, 4188.95, 10.43382253, 7.6740785], ["2026-05-29", 5529.76, 5379.06, 17.9415286, 12.83772998], ["2026-06-30", 6463.87, 6376.54, 13.33811502, 10.82702875], ["2026-07-31", 7468.9, 7594.7, 11.75034442, 14.90281473], ["2026-08-31", 8692.56, 8774.15, 15.4185391, 17.2349862], ["2026-09-30", 9667.17, 9390.77, 13.38276106, 7.83845428], ["2026-10-30", 10568.29, 10798.73, 10.37000483, 14.57501269], ["2026-11-30", 11214.51, 11764.9, 3.58413598, 12.78031611]]};
const backtestPerformance = { sectors: ['2026', '2025'].map(year => {
  const end = monthlyPerformance[year].at(-1);
  return [year, end[4], end[3]];
}) };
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
    periodButton.textContent = period === '2026' ? 'Jan–Nov 2026' : period;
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
function fitComparison() {
  const compact = timeline.clientWidth < 520;
  timeline.setAttribute('viewBox', compact ? '0 8 465 196' : '0 8 516 196');
  timeline.querySelector('.timeline-multiple').style.display = compact ? 'none' : '';
}
fitComparison();
new ResizeObserver(fitComparison).observe(timeline);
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


function selectPerformancePeriod(period, strategyReturn, benchmarkReturn, button) {
  performanceBody.querySelectorAll('.performance-period').forEach(control => {
    control.setAttribute('aria-pressed', String(control === button));
  });
  const rows = monthlyPerformance[period];
  const monthCount = rows.length;
  const scale = period === '2026' ? 20 : 30;
  const yAt = value => 168.75 - 133.65 * (value + 10) / (scale + 10);
  const series = [3,4].map(column => rows.map((row, month) => ({
    x: 30 + month * 355 / (monthCount - 1), y: yAt(row[column]), value: row[column]
  })));
  document.querySelector('#chart-year').textContent = period;
  const row = button.closest('tr');
  document.querySelector('[data-year-step="-1"]').disabled = !row.nextElementSibling;
  document.querySelector('[data-year-step="1"]').disabled = !row.previousElementSibling;
  timeline.setAttribute('aria-label', period + ' cumulative backtest returns by month');
  const axis = timeline.querySelector('.timeline-percent-axis');
  const grid = timeline.querySelector('.timeline-grid path');
  axis.replaceChildren();
  const lines = [];
  for (let value = scale; value >= -10; value -= 5) {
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
  months[2].textContent = monthCount === 11 ? 'Nov' : 'Dec';
  ['benchmark', 'strategy'].forEach((name, index) => {
    const points = series[index];
    const end = points.at(-1);
    timeline.querySelector('.timeline-' + name).setAttribute('points', points.map(p => p.x + ',' + p.y).join(' '));
    timeline.querySelector('.timeline-endpoint.timeline-' + name + '-dot').setAttribute('d', 'M385 ' + end.y + 'h0');
    const label = timeline.querySelector('.timeline-end.timeline-' + name + '-dot');
    label.setAttribute('y', end.y + (index ? -1 : 1) * Math.sign(strategyReturn - benchmarkReturn || 1) * Math.max(0, (21 - Math.abs(series[0].at(-1).y - series[1].at(-1).y)) / 2));
    label.textContent = end.value.toFixed(1) + '%';
  });
  const multiple = (strategyReturn / benchmarkReturn).toFixed(1);
  const callout = timeline.querySelector('.timeline-multiple');
  const midpoint = (series[0].at(-1).y + series[1].at(-1).y) / 2;
  callout.setAttribute('transform', 'translate(484 ' + Math.max(39, Math.min(163, midpoint)) + ')');
  callout.setAttribute('aria-label', multiple + ' times return');
  callout.querySelector('text').textContent = multiple + '×';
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
  const finalYear = 2026, finalMonth = 10;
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
        const rows = monthlyPerformance[y], column = index + 1;
        const factor = rows[m][column] / (1000 + (m ? rows[m-1][column] : 0));
        path.push((path.at(-1) + deposit) * factor);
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
  const entry = Date.parse(trade.buys?.[0]?.at || trade.entry), exit = Date.parse(trade.soldAt || trade.exit);
  if (trade.bars) {
    const start = Math.min(monthsBefore(exit,6), monthsBefore(entry,3));
    const data = trade.bars.filter(([day])=>day<trade.exit)
      .map(([day,price])=>({date:Date.parse(day+'T21:00:00Z'),price}))
      .filter(point=>point.date>=start);
    for (const b of trade.buys) data.push({date:Date.parse(b.at),price:b.price,side:'Buy'});
    data.push({date:exit,price:trade.sell,side:'Sell'});
    data.sort((a,b)=>a.date-b.date);
    return {start,end:exit,entry,exit,data};
  }
  const end = exit;
  const start = Math.min(monthsBefore(exit,6), monthsBefore(entry,3));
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
  for (const fill of trade.buys || []) {
    const point = data.find(d => d.date === Date.parse(fill.date));
    if (point) point.price = fill.price;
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
  const {top,bottom,labelY:monthY} = signalGrid(tradePlot,splitLayout.matches ? 33 : 48,tradePlot.clientHeight-28,tradePlot.clientHeight-7);
  if (bottom <= 48) return;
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
  const defs=add('defs',{});
  function fillHistory(points,id,color,opacity) {
    if (points.length < 2) return;
    const gradient=add('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:0,x2:0,y1:top,y2:bottom});
    defs.append(gradient);
    for (const offset of [0,1]) {
      gradient.append(add('stop',{offset,'stop-color':color,'stop-opacity':offset ? 0 : opacity}));
    }
    const coords=points.map(d=>x(d.date)+','+y(d.price));
    coords.push(x(points.at(-1).date)+','+bottom,x(points[0].date)+','+bottom);
    add('polygon',{points:coords.join(' '),fill:'url(#'+id+')','pointer-events':'none'});
  }
  fillHistory(data.filter(d=>d.date<=entry),'trade-history-fill','#cbd0df',.12);
  fillHistory(data.filter(d=>d.date>=entry && d.date<=exit),'trade-held-fill','#9966ff',.30);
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
  if (span > 0) {
    add('path',{d:`M${buyX} 25H${sellX}`,fill:'none',stroke:'var(--accent)',
      'stroke-width':1.5,'stroke-linecap':'round','stroke-linejoin':'round'});
  }
  const buys = activeTrade.buys || [{date:activeTrade.entry,price:activeTrade.buy}];
  const fills = buys.map(b => ({px:x(Date.parse(b.at || b.date)),py:y(b.price),color:'var(--green)'}));
  fills.push({px:sellX,py:y(activeTrade.sell),color:'#ffabb5'});
  for (const [i,{px,py,color}] of fills.entries()) {
    add('path',{class:i>0 && i<fills.length-1 ? 'fill-guide intermediate' : 'fill-guide',d:`M${px} 25V${py}`,fill:'none',stroke:color,'stroke-dasharray':'3 4'});
  }
  for (const {px,py,color} of fills) add('circle',{cx:px,cy:py,r:4.5,fill:color});
  const marker=add('circle',{r:4,fill:'white',stroke:'#443561'});
  const readout=document.querySelector('#closed-readout');
  let index=data.length-1;
  function clear(){
    shade.setAttribute('width',0);
    marker.setAttribute('visibility','hidden');
    readout.replaceChildren();
    function transaction(side, price, date) {
      const item=document.createElement('span');
      item.className='trade-fill '+side.toLowerCase();
      item.textContent=side;
      const amount=document.createElement('span');
      amount.className='fill-price';
      amount.textContent='$'+price.toFixed(2);
      item.append(amount);
      const when=document.createElement('small');
      when.textContent=signalTableDate.format(new Date(date));
      item.append(when);
      readout.append(item);
    }
    for (const buy of buys) transaction('Buy', buy.price, buy.at || buy.date);
    transaction('Sell',activeTrade.sell,activeTrade.soldAt || activeTrade.exit);
    readout.style.minHeight='';
    readout.style.minHeight=readout.offsetHeight+'px';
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
    readout.textContent=signalDate.format(d)+' · '+(data[index].side ? data[index].side+' ' : '')+'$'+price.toFixed(2);
  }
  tradePlot.onpointermove=tradePlot.onpointerdown=e=>{
    const rect=tradePlot.getBoundingClientRect();
    const px=(e.clientX-rect.left)*width/rect.width;
    const py=(e.clientY-rect.top)*tradePlot.clientHeight/rect.height;
    const distance = d => d.side ? Math.hypot(x(d.date)-px,y(d.price)-py) : Infinity;
    const hit = data.reduce((best,d,i)=>distance(d)<distance(data[best])?i:best,0);
    showDay(distance(data[hit])<=10 ? hit : data.reduce((best,d,i)=>Math.abs(x(d.date)-px)<Math.abs(x(data[best].date)-px)?i:best,0));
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
  tradePlot.dispatchEvent(new Event('selectionchange'));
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
      if (date === trade.entry && trade.buys?.length > 1) {
        time.textContent = trade.buys.length+' buys · avg';
        cell.title = trade.buys.map(b => b.date+' · $'+b.price.toFixed(2)).join('\n');
      }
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

;(()=>{const backtest={"charts":{"XLB":[["2025-01-02",41.605],["2025-01-03",41.595],["2025-01-06",41.88],["2025-01-07",41.87],["2025-01-08",42.065],["2025-01-10",41.655],["2025-01-13",42.585],["2025-01-14",43.12],["2025-01-15",43.51],["2025-01-16",43.875],["2025-01-17",44.175],["2025-01-21",44.745],["2025-01-22",44.37],["2025-01-23",44.605],["2025-01-24",44.5],["2025-01-27",44.53],["2025-01-28",44.37],["2025-01-29",44.295],["2025-01-30",44.73],["2025-01-31",44.39],["2025-02-03",44.435],["2025-02-04",44.555],["2025-02-05",44.545],["2025-02-06",44.69],["2025-02-07",44.155],["2025-02-10",44.38],["2025-02-11",44.63],["2025-02-12",44.305],["2025-02-13",45.085],["2025-02-14",44.93],["2025-02-18",45.495],["2025-02-19",44.96],["2025-02-20",44.855],["2025-02-21",44.045],["2025-02-24",43.99],["2025-02-25",44.335],["2025-02-26",44.32],["2025-02-27",44.005],["2025-02-28",44.4],["2025-03-03",43.51],["2025-03-04",42.9],["2025-03-05",44.035],["2025-03-06",43.805],["2025-03-07",43.905],["2025-03-10",43.015],["2025-03-11",42.65],["2025-03-12",42.455],["2025-03-13",42.44],["2025-03-14",43.0],["2025-03-17",43.515],["2025-03-18",43.465],["2025-03-19",43.615],["2025-03-20",43.34],["2025-03-21",42.885],["2025-03-24",43.265],["2025-03-25",43.265],["2025-03-26",43.335],["2025-03-27",43.31],["2025-03-28",42.53],["2025-03-31",42.985],["2025-04-01",43.14],["2025-04-02",43.49],["2025-04-03",41.53],["2025-04-04",38.94],["2025-04-07",38.29],["2025-04-08",37.145],["2025-04-09",40.36],["2025-04-10",39.095],["2025-04-11",40.255],["2025-04-14",40.715],["2025-04-15",40.42],["2025-04-16",40.085],["2025-04-17",40.385],["2025-04-21",39.75],["2025-04-22",40.68],["2025-04-23",40.73],["2025-04-24",41.605],["2025-04-25",41.305],["2025-04-28",41.375],["2025-04-29",41.725],["2025-04-30",41.95],["2025-05-01",41.76],["2025-05-02",42.455],["2025-05-05",42.155],["2025-05-06",41.86],["2025-05-07",41.61],["2025-05-08",42.175],["2025-05-09",42.27],["2025-05-12",43.26],["2025-05-13",43.03],["2025-05-14",42.645],["2025-05-15",43.095],["2025-05-16",43.52],["2025-05-19",43.65],["2025-05-20",43.555],["2025-05-21",42.97],["2025-05-22",42.95],["2025-05-23",42.845],["2025-05-27",43.6],["2025-05-28",43.015],["2025-05-29",43.15],["2025-05-30",43.155],["2025-06-02",43.42],["2025-06-03",43.85],["2025-06-04",44.015],["2025-06-05",43.775],["2025-06-06",43.88],["2025-06-09",44.185],["2025-06-10",44.455],["2025-06-11",44.005],["2025-06-12",44.205],["2025-06-13",43.695],["2025-06-16",44.07],["2025-06-17",43.635],["2025-06-18",43.495],["2025-06-20",43.2],["2025-06-23",43.46],["2025-06-24",43.83],["2025-06-25",43.425],["2025-06-26",43.89],["2025-06-27",43.935],["2025-06-30",43.895],["2025-07-01",45.035],["2025-07-02",45.72],["2025-07-03",45.685],["2025-07-07",45.245],["2025-07-08",45.615],["2025-07-09",45.885],["2025-07-10",46.125],["2025-07-11",45.745],["2025-07-14",45.5],["2025-07-15",44.565],["2025-07-16",44.68],["2025-07-17",45.0],["2025-07-18",45.105],["2025-07-21",45.325],["2025-07-22",45.965],["2025-07-23",46.115],["2025-07-24",45.64],["2025-07-25",46.18],["2025-07-28",45.515],["2025-07-29",45.345],["2025-07-30",44.425],["2025-07-31",43.875],["2025-08-01",43.365],["2025-08-04",43.93],["2025-08-05",44.25],["2025-08-06",43.76],["2025-08-07",43.965],["2025-08-08",44.17],["2025-08-11",44.08],["2025-08-12",44.63],["2025-08-13",45.485],["2025-08-14",45.02],["2025-08-15",44.995],["2025-08-18",44.75],["2025-08-19",45.03],["2025-08-20",45.04],["2025-08-21",45.205],["2025-08-22",46.085],["2025-08-25",45.825],["2025-08-26",45.96],["2025-08-27",46.065],["2025-08-28",46.07],["2025-08-29",46.15],["2025-09-02",45.805],["2025-09-03",45.485],["2025-09-04",45.655],["2025-09-05",45.98],["2025-09-08",46.03],["2025-09-09",45.27],["2025-09-10",45.365],["2025-09-11",46.285],["2025-09-12",45.835],["2025-09-15",45.47],["2025-09-16",45.34],["2025-09-17",45.445],["2025-09-18",45.405],["2025-09-19",45.405],["2025-09-22",45.18],["2025-09-23",45.045],["2025-09-24",44.47],["2025-09-25",43.905],["2025-09-26",44.41],["2025-09-29",44.59],["2025-09-30",44.815],["2025-10-01",44.345],["2025-10-02",44.865],["2025-10-03",44.94],["2025-10-06",44.885],["2025-10-07",44.705],["2025-10-08",44.96],["2025-10-09",44.34],["2025-10-10",43.425],["2025-10-13",44.115],["2025-10-14",44.56],["2025-10-15",44.35],["2025-10-16",44.035],["2025-10-17",43.935],["2025-10-20",44.47],["2025-10-21",44.295],["2025-10-22",44.17],["2025-10-23",44.685],["2025-10-24",44.495],["2025-10-27",44.47],["2025-10-28",44.535],["2025-10-29",43.7],["2025-10-30",43.095],["2025-10-31",42.835],["2025-11-03",42.57],["2025-11-04",42.37],["2025-11-05",42.615],["2025-11-06",42.405],["2025-11-07",42.92],["2025-11-10",43.315],["2025-11-11",43.77],["2025-11-12",44.085],["2025-11-13",43.81],["2025-11-14",43.39],["2025-11-17",42.725],["2025-11-18",42.765],["2025-11-19",42.875],["2025-11-20",42.23],["2025-11-21",43.19],["2025-11-24",43.265],["2025-11-25",43.905],["2025-11-26",44.435],["2025-11-28",44.69],["2025-12-01",44.6],["2025-12-02",44.18],["2025-12-03",44.495],["2025-12-04",44.24],["2025-12-05",44.09],["2025-12-08",43.48],["2025-12-09",43.38],["2025-12-10",44.23],["2025-12-11",45.13],["2025-12-12",45.15],["2025-12-15",45.12],["2025-12-16",44.99],["2025-12-17",45.18],["2025-12-18",45.17],["2025-12-19",45.36],["2025-12-22",45.66],["2025-12-23",45.74],["2025-12-24",45.84],["2025-12-26",46.12],["2025-12-29",45.76],["2025-12-30",45.73],["2025-12-31",45.34],["2026-01-02",46.12],["2026-01-05",46.59],["2026-01-06",47.49],["2026-01-07",46.67],["2026-01-08",47.49],["2026-01-09",48.26],["2026-01-12",48.53],["2026-01-13",48.73],["2026-01-14",48.75],["2026-01-15",48.96],["2026-01-16",48.68],["2026-01-20",48.21],["2026-01-21",49.23],["2026-01-22",49.52],["2026-01-23",49.96],["2026-01-26",50.02],["2026-01-27",49.99],["2026-01-28",49.95],["2026-01-29",50.01],["2026-01-30",49.29],["2026-02-02",49.64],["2026-02-03",50.71],["2026-02-04",51.89],["2026-02-05",50.51],["2026-02-06",51.52],["2026-02-09",52.18],["2026-02-10",52.9],["2026-02-11",53.61],["2026-02-12",52.85],["2026-02-13",53.31],["2026-02-17",52.71],["2026-02-18",53.02],["2026-02-19",52.85],["2026-02-20",52.97],["2026-02-23",52.98],["2026-02-24",53.37],["2026-02-25",53.05],["2026-02-26",53.01],["2026-02-27",53.41],["2026-03-02",53.24],["2026-03-03",51.95],["2026-03-04",51.92],["2026-03-05",50.83],["2026-03-06",49.86],["2026-03-09",50.0],["2026-03-10",49.88],["2026-03-11",49.84],["2026-03-12",49.69],["2026-03-13",49.2],["2026-03-16",49.4],["2026-03-17",49.53],["2026-03-18",48.48],["2026-03-19",47.74],["2026-03-20",46.99],["2026-03-23",47.55],["2026-03-24",48.45],["2026-03-25",49.42],["2026-03-26",49.1],["2026-03-27",48.91],["2026-03-30",49.09],["2026-03-31",49.97],["2026-04-01",50.48],["2026-04-02",50.4],["2026-04-06",50.22],["2026-04-07",50.1],["2026-04-08",51.75],["2026-04-09",51.67],["2026-04-10",51.97],["2026-04-13",52.19],["2026-04-14",52.02],["2026-04-15",51.37],["2026-04-16",51.76],["2026-04-17",51.87],["2026-04-20",52.25],["2026-04-21",51.77],["2026-04-22",51.84],["2026-04-23",51.8],["2026-04-24",51.92],["2026-04-27",51.78],["2026-04-28",51.41],["2026-04-29",50.96],["2026-04-30",51.44],["2026-05-01",51.34],["2026-05-04",50.64],["2026-05-05",51.51],["2026-05-06",52.4],["2026-05-07",51.42],["2026-05-08",51.59],["2026-05-11",52.25],["2026-05-12",52.16],["2026-05-13",52.05],["2026-05-14",51.66],["2026-05-15",50.3],["2026-05-18",50.2],["2026-05-19",49.04],["2026-05-20",49.73],["2026-05-21",50.03],["2026-05-22",50.29],["2026-05-26",51.0],["2026-05-27",51.15],["2026-05-28",51.36],["2026-05-29",51.17],["2026-06-01",50.91],["2026-06-02",51.51],["2026-06-03",51.62],["2026-06-04",51.62],["2026-06-05",50.64],["2026-06-08",49.95],["2026-06-09",50.78],["2026-06-10",49.59],["2026-06-11",51.21],["2026-06-12",52.2],["2026-06-15",52.52],["2026-06-16",52.73],["2026-06-17",52.03],["2026-06-18",51.8],["2026-06-22",51.61],["2026-06-23",50.85],["2026-06-24",51.16],["2026-06-25",51.85],["2026-06-26",51.6],["2026-06-29",50.66],["2026-06-30",50.84],["2026-07-01",51.0],["2026-07-02",51.99],["2026-07-06",51.96],["2026-07-07",51.51],["2026-07-08",50.18],["2026-07-09",50.28],["2026-07-10",50.89],["2026-07-13",50.58],["2026-07-14",50.65],["2026-07-15",50.5],["2026-07-16",50.87],["2026-07-17",50.52],["2026-07-20",50.01],["2026-07-21",50.1],["2026-07-22",50.8],["2026-07-23",50.32],["2026-07-24",51.26],["2026-07-27",51.41],["2026-07-28",52.33],["2026-07-29",51.74],["2026-07-30",51.65],["2026-07-31",50.41],["2026-08-03",51.02],["2026-08-04",52.01],["2026-08-05",52.62],["2026-08-06",52.17],["2026-08-07",52.85],["2026-08-10",53.19],["2026-08-11",53.22],["2026-08-12",52.59],["2026-08-13",52.3],["2026-08-14",52.55],["2026-08-17",52.22],["2026-08-18",51.76],["2026-08-19",52.52],["2026-08-20",52.42],["2026-08-21",53.52],["2026-08-24",53.57],["2026-08-25",53.58],["2026-08-26",53.65],["2026-08-27",53.24],["2026-08-28",53.17],["2026-08-31",52.7],["2026-09-01",52.09],["2026-09-02",52.96],["2026-09-03",52.64],["2026-09-04",52.45],["2026-09-08",51.95],["2026-09-09",51.38],["2026-09-10",50.76],["2026-09-11",50.95],["2026-09-14",50.47],["2026-09-15",50.74],["2026-09-16",50.38],["2026-09-17",50.73],["2026-09-18",49.99],["2026-09-21",49.73],["2026-09-22",50.53],["2026-09-23",50.27],["2026-09-24",49.69],["2026-09-25",49.79],["2026-09-28",49.46],["2026-09-29",49.08],["2026-09-30",48.69],["2026-10-01",48.54],["2026-10-02",48.86],["2026-10-05",49.5],["2026-10-06",49.73],["2026-10-07",48.98],["2026-10-08",49.27],["2026-10-09",49.43],["2026-10-12",49.44],["2026-10-13",49.72],["2026-10-14",49.67],["2026-10-15",50.56],["2026-10-16",50.92],["2026-10-19",50.95],["2026-10-20",51.23],["2026-10-21",51.32],["2026-10-22",51.69],["2026-10-23",51.31],["2026-10-26",51.38],["2026-10-27",51.78],["2026-10-28",51.86],["2026-10-29",52.53],["2026-10-30",52.74],["2026-11-02",53.67],["2026-11-03",52.59],["2026-11-04",53.9],["2026-11-05",52.33],["2026-11-06",51.95],["2026-11-09",52.94],["2026-11-10",52.85],["2026-11-11",53.02],["2026-11-12",52.34],["2026-11-13",52.23],["2026-11-16",51.47],["2026-11-17",50.84],["2026-11-18",50.46],["2026-11-19",49.42],["2026-11-20",48.34],["2026-11-23",49.9],["2026-11-24",50.17],["2026-11-25",51.21],["2026-11-27",52.15],["2026-11-30",51.84]],"XLC":[["2025-01-02",97.27],["2025-01-03",97.85],["2025-01-06",98.95],["2025-01-07",97.83],["2025-01-08",97.26],["2025-01-10",95.79],["2025-01-13",95.84],["2025-01-14",95.52],["2025-01-15",97.1],["2025-01-16",96.53],["2025-01-17",97.4],["2025-01-21",98.27],["2025-01-22",99.24],["2025-01-23",99.49],["2025-01-24",100.41],["2025-01-27",100.93],["2025-01-28",101.39],["2025-01-29",101.85],["2025-01-30",102.0],["2025-01-31",102.36],["2025-02-03",102.6],["2025-02-04",103.5],["2025-02-05",102.49],["2025-02-06",102.98],["2025-02-07",102.72],["2025-02-10",103.23],["2025-02-11",103.35],["2025-02-12",103.46],["2025-02-13",104.66],["2025-02-14",105.32],["2025-02-18",104.82],["2025-02-19",104.95],["2025-02-20",104.42],["2025-02-21",103.03],["2025-02-24",103.21],["2025-02-25",101.7],["2025-02-26",101.53],["2025-02-27",100.56],["2025-02-28",102.02],["2025-03-03",101.0],["2025-03-04",100.19],["2025-03-05",101.47],["2025-03-06",99.65],["2025-03-07",100.29],["2025-03-10",97.81],["2025-03-11",96.36],["2025-03-12",96.82],["2025-03-13",94.87],["2025-03-14",96.56],["2025-03-17",97.26],["2025-03-18",95.94],["2025-03-19",97.04],["2025-03-20",96.86],["2025-03-21",97.61],["2025-03-24",98.68],["2025-03-25",99.94],["2025-03-26",99.09],["2025-03-27",98.65],["2025-03-28",95.73],["2025-03-31",96.44],["2025-04-01",96.52],["2025-04-02",96.86],["2025-04-03",92.54],["2025-04-04",87.22],["2025-04-07",87.4],["2025-04-08",86.16],["2025-04-09",93.68],["2025-04-10",90.52],["2025-04-11",91.27],["2025-04-14",91.89],["2025-04-15",92.12],["2025-04-16",89.62],["2025-04-17",90.22],["2025-04-21",88.18],["2025-04-22",90.47],["2025-04-23",91.9],["2025-04-24",93.76],["2025-04-25",94.35],["2025-04-28",94.71],["2025-04-29",95.38],["2025-04-30",95.42],["2025-05-01",95.93],["2025-05-02",97.4],["2025-05-05",97.64],["2025-05-06",97.62],["2025-05-07",97.42],["2025-05-08",97.67],["2025-05-09",97.19],["2025-05-12",99.19],["2025-05-13",100.16],["2025-05-14",100.71],["2025-05-15",101.1],["2025-05-16",101.75],["2025-05-19",101.88],["2025-05-20",101.63],["2025-05-21",100.84],["2025-05-22",100.64],["2025-05-23",100.18],["2025-05-27",101.82],["2025-05-28",101.82],["2025-05-29",100.98],["2025-05-30",101.37],["2025-06-02",101.88],["2025-06-03",101.61],["2025-06-04",102.25],["2025-06-05",102.43],["2025-06-06",103.7],["2025-06-09",103.38],["2025-06-10",104.7],["2025-06-11",104.47],["2025-06-12",103.66],["2025-06-13",102.6],["2025-06-16",104.37],["2025-06-17",103.42],["2025-06-18",103.46],["2025-06-20",102.87],["2025-06-23",103.88],["2025-06-24",105.21],["2025-06-25",105.18],["2025-06-26",106.43],["2025-06-27",107.69],["2025-06-30",108.52],["2025-07-01",107.74],["2025-07-02",107.48],["2025-07-03",108.02],["2025-07-07",107.03],["2025-07-08",106.76],["2025-07-09",107.06],["2025-07-10",106.68],["2025-07-11",106.0],["2025-07-14",106.99],["2025-07-15",106.0],["2025-07-16",106.3],["2025-07-17",106.67],["2025-07-18",106.17],["2025-07-21",107.63],["2025-07-22",107.85],["2025-07-23",108.46],["2025-07-24",108.64],["2025-07-25",107.53],["2025-07-28",107.09],["2025-07-29",106.11],["2025-07-30",106.44],["2025-07-31",107.42],["2025-08-01",106.13],["2025-08-04",108.15],["2025-08-05",107.33],["2025-08-06",107.75],["2025-08-07",107.29],["2025-08-08",107.65],["2025-08-11",108.2],["2025-08-12",110.23],["2025-08-13",111.09],["2025-08-14",111.21],["2025-08-15",111.5],["2025-08-18",110.82],["2025-08-19",110.18],["2025-08-20",109.81],["2025-08-21",109.74],["2025-08-22",111.3],["2025-08-25",111.49],["2025-08-26",111.02],["2025-08-27",111.17],["2025-08-28",111.62],["2025-08-29",111.39],["2025-09-02",111.15],["2025-09-03",113.07],["2025-09-04",114.07],["2025-09-05",114.72],["2025-09-08",114.86],["2025-09-09",115.49],["2025-09-10",114.61],["2025-09-11",116.38],["2025-09-12",117.37],["2025-09-15",118.99],["2025-09-16",118.51],["2025-09-17",118.88],["2025-09-18",118.89],["2025-09-19",119.38],["2025-09-22",118.59],["2025-09-23",118.41],["2025-09-24",117.43],["2025-09-25",117.05],["2025-09-26",118.14],["2025-09-29",118.54],["2025-09-30",118.34],["2025-10-01",116.71],["2025-10-02",116.49],["2025-10-03",116.37],["2025-10-06",116.52],["2025-10-07",116.05],["2025-10-08",115.58],["2025-10-09",114.92],["2025-10-10",112.81],["2025-10-13",113.82],["2025-10-14",114.58],["2025-10-15",115.4],["2025-10-16",114.19],["2025-10-17",114.93],["2025-10-20",116.22],["2025-10-21",116.65],["2025-10-22",115.65],["2025-10-23",115.25],["2025-10-24",115.55],["2025-10-27",117.11],["2025-10-28",116.58],["2025-10-29",116.33],["2025-10-30",114.33],["2025-10-31",114.8],["2025-11-03",113.63],["2025-11-04",112.81],["2025-11-05",113.42],["2025-11-06",112.44],["2025-11-07",112.09],["2025-11-10",113.27],["2025-11-11",114.2],["2025-11-12",113.53],["2025-11-13",111.93],["2025-11-14",111.34],["2025-11-17",111.19],["2025-11-18",111.8],["2025-11-19",111.2],["2025-11-20",110.02],["2025-11-21",111.91],["2025-11-24",112.98],["2025-11-25",114.27],["2025-11-26",114.48],["2025-11-28",115.31],["2025-12-01",114.87],["2025-12-02",115.21],["2025-12-03",115.11],["2025-12-04",115.82],["2025-12-05",117.12],["2025-12-08",116.28],["2025-12-09",116.41],["2025-12-10",117.07],["2025-12-11",116.8],["2025-12-12",116.53],["2025-12-15",116.56],["2025-12-16",116.65],["2025-12-17",115.79],["2025-12-18",116.45],["2025-12-19",116.49],["2025-12-22",116.65],["2025-12-23",117.39],["2025-12-24",118.07],["2025-12-26",117.97],["2025-12-29",117.87],["2025-12-30",118.27],["2025-12-31",117.71],["2026-01-02",116.9],["2026-01-05",117.76],["2026-01-06",117.32],["2026-01-07",117.09],["2026-01-08",117.44],["2026-01-09",117.89],["2026-01-12",117.53],["2026-01-13",116.88],["2026-01-14",116.64],["2026-01-15",116.21],["2026-01-16",115.16],["2026-01-20",113.47],["2026-01-21",114.62],["2026-01-22",116.27],["2026-01-23",116.95],["2026-01-26",117.76],["2026-01-27",116.91],["2026-01-28",116.68],["2026-01-29",119.79],["2026-01-30",120.13],["2026-02-02",119.65],["2026-02-03",117.73],["2026-02-04",116.81],["2026-02-05",116.21],["2026-02-06",115.76],["2026-02-09",116.88],["2026-02-10",117.56],["2026-02-11",116.72],["2026-02-12",114.62],["2026-02-13",114.58],["2026-02-17",114.4],["2026-02-18",114.61],["2026-02-19",115.1],["2026-02-20",116.78],["2026-02-23",115.38],["2026-02-24",116.16],["2026-02-25",116.5],["2026-02-26",116.72],["2026-02-27",118.05],["2026-03-02",117.86],["2026-03-03",117.98],["2026-03-04",118.79],["2026-03-05",118.46],["2026-03-06",117.49],["2026-03-09",117.57],["2026-03-10",117.39],["2026-03-11",117.0],["2026-03-12",115.28],["2026-03-13",114.45],["2026-03-16",115.33],["2026-03-17",115.4],["2026-03-18",113.66],["2026-03-19",113.15],["2026-03-20",112.26],["2026-03-23",112.68],["2026-03-24",111.14],["2026-03-25",111.45],["2026-03-26",108.81],["2026-03-27",107.04],["2026-03-30",107.97],["2026-03-31",110.85],["2026-04-01",111.2],["2026-04-02",111.68],["2026-04-06",111.76],["2026-04-07",111.85],["2026-04-08",113.81],["2026-04-09",114.24],["2026-04-10",113.94],["2026-04-13",114.78],["2026-04-14",116.54],["2026-04-15",117.39],["2026-04-16",118.84],["2026-04-17",119.07],["2026-04-20",118.75],["2026-04-21",117.18],["2026-04-22",117.88],["2026-04-23",117.38],["2026-04-24",115.55],["2026-04-27",115.81],["2026-04-28",115.73],["2026-04-29",115.32],["2026-04-30",116.44],["2026-05-01",116.74],["2026-05-04",116.11],["2026-05-05",115.6],["2026-05-06",117.33],["2026-05-07",117.38],["2026-05-08",116.93],["2026-05-11",115.57],["2026-05-12",115.89],["2026-05-13",116.78],["2026-05-14",117.11],["2026-05-15",116.11],["2026-05-18",116.96],["2026-05-19",115.83],["2026-05-20",116.1],["2026-05-21",116.1],["2026-05-22",115.46],["2026-05-26",115.53],["2026-05-27",116.28],["2026-05-28",116.64],["2026-05-29",115.72],["2026-06-01",115.63],["2026-06-02",113.58],["2026-06-03",112.11],["2026-06-04",113.09],["2026-06-05",111.67],["2026-06-08",111.08],["2026-06-09",111.52],["2026-06-10",111.01],["2026-06-11",112.09],["2026-06-12",111.66],["2026-06-15",112.18],["2026-06-16",112.33],["2026-06-17",109.22],["2026-06-18",109.46],["2026-06-22",106.86],["2026-06-23",107.25],["2026-06-24",106.53],["2026-06-25",105.61],["2026-06-26",106.1],["2026-06-29",107.86],["2026-06-30",107.16],["2026-07-01",109.74],["2026-07-02",109.6],["2026-07-06",110.26],["2026-07-07",111.04],["2026-07-08",109.46],["2026-07-09",110.54],["2026-07-10",111.64],["2026-07-13",111.59],["2026-07-14",111.45],["2026-07-15",113.38],["2026-07-16",112.65],["2026-07-17",110.67],["2026-07-20",110.8],["2026-07-21",110.02],["2026-07-22",109.18],["2026-07-23",105.39],["2026-07-24",106.29],["2026-07-27",107.65],["2026-07-28",109.68],["2026-07-29",109.53],["2026-07-30",106.58],["2026-07-31",108.22],["2026-08-03",111.3],["2026-08-04",112.04],["2026-08-05",110.86],["2026-08-06",111.2],["2026-08-07",111.25],["2026-08-10",111.83],["2026-08-11",111.26],["2026-08-12",110.3],["2026-08-13",112.57],["2026-08-14",112.94],["2026-08-17",110.83],["2026-08-18",110.51],["2026-08-19",111.34],["2026-08-20",110.7],["2026-08-21",111.41],["2026-08-24",112.34],["2026-08-25",113.18],["2026-08-26",112.63],["2026-08-27",111.45],["2026-08-28",112.98],["2026-08-31",111.5],["2026-09-01",110.88],["2026-09-02",112.42],["2026-09-03",113.4],["2026-09-04",112.06],["2026-09-08",111.54],["2026-09-09",110.82],["2026-09-10",111.48],["2026-09-11",112.59],["2026-09-14",115.05],["2026-09-15",114.0],["2026-09-16",113.0],["2026-09-17",112.36],["2026-09-18",110.83],["2026-09-21",114.76],["2026-09-22",113.52],["2026-09-23",112.56],["2026-09-24",113.99],["2026-09-25",112.93],["2026-09-28",111.19],["2026-09-29",111.44],["2026-09-30",110.98],["2026-10-01",109.94],["2026-10-02",110.32],["2026-10-05",111.61],["2026-10-06",111.65],["2026-10-07",111.26],["2026-10-08",112.07],["2026-10-09",110.38],["2026-10-12",111.45],["2026-10-13",112.28],["2026-10-14",110.82],["2026-10-15",112.44],["2026-10-16",110.32],["2026-10-19",110.09],["2026-10-20",110.19],["2026-10-21",108.97],["2026-10-22",107.42],["2026-10-23",105.51],["2026-10-26",103.85],["2026-10-27",103.58],["2026-10-28",103.14],["2026-10-29",101.21],["2026-10-30",99.9],["2026-11-02",100.26],["2026-11-03",101.44],["2026-11-04",104.96],["2026-11-05",104.34],["2026-11-06",104.79],["2026-11-09",107.36],["2026-11-10",107.76],["2026-11-11",108.6],["2026-11-12",107.56],["2026-11-13",108.69],["2026-11-16",106.82],["2026-11-17",105.26],["2026-11-18",105.58],["2026-11-19",102.76],["2026-11-20",100.03],["2026-11-23",103.6],["2026-11-24",104.45],["2026-11-25",105.38],["2026-11-27",107.48],["2026-11-30",109.26]],"XLE":[["2025-01-02",43.335],["2025-01-03",43.735],["2025-01-06",43.55],["2025-01-07",44.005],["2025-01-08",44.02],["2025-01-10",44.19],["2025-01-13",45.18],["2025-01-14",45.625],["2025-01-15",46.275],["2025-01-16",46.605],["2025-01-17",46.98],["2025-01-21",46.72],["2025-01-22",45.885],["2025-01-23",46.09],["2025-01-24",45.655],["2025-01-27",45.195],["2025-01-28",44.76],["2025-01-29",44.825],["2025-01-30",45.07],["2025-01-31",43.835],["2025-02-03",44.09],["2025-02-04",45.015],["2025-02-05",45.095],["2025-02-06",44.31],["2025-02-07",44.285],["2025-02-10",45.255],["2025-02-11",45.615],["2025-02-12",44.515],["2025-02-13",44.865],["2025-02-14",45.035],["2025-02-18",45.655],["2025-02-19",46.0],["2025-02-20",46.42],["2025-02-21",45.47],["2025-02-24",45.505],["2025-02-25",44.81],["2025-02-26",44.595],["2025-02-27",44.81],["2025-02-28",45.5],["2025-03-03",43.92],["2025-03-04",43.5],["2025-03-05",42.85],["2025-03-06",42.995],["2025-03-07",43.71],["2025-03-10",44.055],["2025-03-11",43.685],["2025-03-12",43.89],["2025-03-13",43.61],["2025-03-14",44.855],["2025-03-17",45.585],["2025-03-18",45.685],["2025-03-19",46.415],["2025-03-20",46.605],["2025-03-21",46.255],["2025-03-24",46.415],["2025-03-25",46.64],["2025-03-26",46.865],["2025-03-27",46.435],["2025-03-28",46.215],["2025-03-31",46.725],["2025-04-01",47.01],["2025-04-02",47.04],["2025-04-03",43.4],["2025-04-04",39.545],["2025-04-07",39.19],["2025-04-08",38.215],["2025-04-09",41.19],["2025-04-10",38.51],["2025-04-11",39.46],["2025-04-14",39.595],["2025-04-15",39.54],["2025-04-16",39.86],["2025-04-17",40.755],["2025-04-21",39.68],["2025-04-22",40.715],["2025-04-23",40.61],["2025-04-24",41.225],["2025-04-25",41.18],["2025-04-28",41.465],["2025-04-29",41.305],["2025-04-30",40.24],["2025-05-01",40.42],["2025-05-02",41.005],["2025-05-05",40.25],["2025-05-06",40.245],["2025-05-07",40.26],["2025-05-08",40.81],["2025-05-09",41.215],["2025-05-12",42.28],["2025-05-13",42.875],["2025-05-14",42.635],["2025-05-15",42.805],["2025-05-16",42.725],["2025-05-19",42.19],["2025-05-20",41.81],["2025-05-21",41.035],["2025-05-22",40.865],["2025-05-23",40.995],["2025-05-27",41.36],["2025-05-28",40.835],["2025-05-29",41.11],["2025-05-30",40.785],["2025-06-02",41.305],["2025-06-03",41.78],["2025-06-04",40.98],["2025-06-05",40.94],["2025-06-06",41.71],["2025-06-09",41.78],["2025-06-10",42.525],["2025-06-11",43.13],["2025-06-12",43.3],["2025-06-13",44.055],["2025-06-16",43.91],["2025-06-17",44.335],["2025-06-18",44.045],["2025-06-20",44.48],["2025-06-23",43.005],["2025-06-24",42.445],["2025-06-25",42.27],["2025-06-26",42.87],["2025-06-27",42.645],["2025-06-30",42.39],["2025-07-01",42.73],["2025-07-02",43.455],["2025-07-03",43.52],["2025-07-07",43.095],["2025-07-08",44.255],["2025-07-09",44.025],["2025-07-10",44.365],["2025-07-11",44.57],["2025-07-14",44.065],["2025-07-15",43.435],["2025-07-16",43.06],["2025-07-17",43.32],["2025-07-18",42.98],["2025-07-21",42.535],["2025-07-22",42.74],["2025-07-23",43.42],["2025-07-24",43.705],["2025-07-25",43.545],["2025-07-28",44.05],["2025-07-29",44.46],["2025-07-30",43.855],["2025-07-31",43.6],["2025-08-01",42.805],["2025-08-04",42.7],["2025-08-05",42.755],["2025-08-06",42.355],["2025-08-07",42.205],["2025-08-08",42.45],["2025-08-11",42.13],["2025-08-12",42.32],["2025-08-13",42.82],["2025-08-14",42.775],["2025-08-15",42.78],["2025-08-18",42.525],["2025-08-19",42.54],["2025-08-20",42.9],["2025-08-21",43.195],["2025-08-22",44.075],["2025-08-25",44.18],["2025-08-26",44.11],["2025-08-27",44.615],["2025-08-28",44.95],["2025-08-29",45.185],["2025-09-02",45.26],["2025-09-03",44.255],["2025-09-04",44.53],["2025-09-05",43.67],["2025-09-08",43.59],["2025-09-09",43.795],["2025-09-10",44.565],["2025-09-11",44.555],["2025-09-12",44.3],["2025-09-15",44.155],["2025-09-16",44.895],["2025-09-17",45.0],["2025-09-18",44.85],["2025-09-19",44.255],["2025-09-22",43.835],["2025-09-23",44.6],["2025-09-24",45.165],["2025-09-25",45.565],["2025-09-26",45.99],["2025-09-29",45.16],["2025-09-30",44.665],["2025-10-01",44.68],["2025-10-02",44.21],["2025-10-03",44.465],["2025-10-06",44.685],["2025-10-07",44.735],["2025-10-08",44.48],["2025-10-09",43.885],["2025-10-10",42.61],["2025-10-13",43.195],["2025-10-14",43.17],["2025-10-15",43.16],["2025-10-16",42.655],["2025-10-17",42.985],["2025-10-20",43.435],["2025-10-21",43.335],["2025-10-22",43.905],["2025-10-23",44.49],["2025-10-24",44.035],["2025-10-27",44.15],["2025-10-28",43.68],["2025-10-29",44.03],["2025-10-30",43.75],["2025-10-31",44.06],["2025-11-03",44.065],["2025-11-04",43.59],["2025-11-05",43.7],["2025-11-06",44.13],["2025-11-07",44.765],["2025-11-10",45.18],["2025-11-11",45.765],["2025-11-12",45.125],["2025-11-13",45.245],["2025-11-14",46.005],["2025-11-17",45.16],["2025-11-18",45.52],["2025-11-19",44.94],["2025-11-20",44.42],["2025-11-21",44.71],["2025-11-24",44.575],["2025-11-25",44.3],["2025-11-26",44.63],["2025-11-28",45.23],["2025-12-01",45.67],["2025-12-02",45.065],["2025-12-03",45.915],["2025-12-04",46.12],["2025-12-05",45.92],["2025-12-08",45.43],["2025-12-09",45.7],["2025-12-10",46.19],["2025-12-11",45.97],["2025-12-12",45.53],["2025-12-15",45.19],["2025-12-16",43.82],["2025-12-17",44.79],["2025-12-18",44.12],["2025-12-19",44.14],["2025-12-22",44.22],["2025-12-23",44.49],["2025-12-24",44.37],["2025-12-26",44.21],["2025-12-29",44.63],["2025-12-30",44.97],["2025-12-31",44.71],["2026-01-02",45.65],["2026-01-05",46.9],["2026-01-06",45.63],["2026-01-07",45.14],["2026-01-08",46.55],["2026-01-09",46.66],["2026-01-12",46.32],["2026-01-13",47.01],["2026-01-14",48.07],["2026-01-15",47.62],["2026-01-16",47.7],["2026-01-20",47.6],["2026-01-21",48.76],["2026-01-22",48.92],["2026-01-23",49.18],["2026-01-26",49.2],["2026-01-27",49.66],["2026-01-28",50.03],["2026-01-29",50.51],["2026-01-30",51.04],["2026-02-02",50.05],["2026-02-03",51.67],["2026-02-04",52.82],["2026-02-05",52.23],["2026-02-06",53.23],["2026-02-09",53.63],["2026-02-10",53.57],["2026-02-11",54.97],["2026-02-12",53.96],["2026-02-13",54.35],["2026-02-17",53.76],["2026-02-18",54.78],["2026-02-19",55.18],["2026-02-20",54.9],["2026-02-23",55.15],["2026-02-24",55.12],["2026-02-25",54.87],["2026-02-26",55.05],["2026-02-27",55.91],["2026-03-02",57.03],["2026-03-03",56.53],["2026-03-04",56.18],["2026-03-05",56.5],["2026-03-06",56.56],["2026-03-09",56.33],["2026-03-10",55.61],["2026-03-11",57.01],["2026-03-12",57.52],["2026-03-13",57.7],["2026-03-16",57.9],["2026-03-17",58.5],["2026-03-18",58.43],["2026-03-19",59.38],["2026-03-20",59.33],["2026-03-23",59.61],["2026-03-24",60.83],["2026-03-25",60.59],["2026-03-26",61.52],["2026-03-27",62.56],["2026-03-30",61.96],["2026-03-31",61.23],["2026-04-01",58.97],["2026-04-02",59.26],["2026-04-06",59.67],["2026-04-07",60.16],["2026-04-08",58.07],["2026-04-09",57.34],["2026-04-10",56.94],["2026-04-13",57.13],["2026-04-14",55.92],["2026-04-15",55.77],["2026-04-16",56.6],["2026-04-17",54.99],["2026-04-20",55.08],["2026-04-21",55.85],["2026-04-22",56.54],["2026-04-23",56.96],["2026-04-24",56.89],["2026-04-27",56.8],["2026-04-28",57.73],["2026-04-29",59.05],["2026-04-30",59.64],["2026-05-01",58.84],["2026-05-04",59.42],["2026-05-05",59.45],["2026-05-06",56.98],["2026-05-07",55.96],["2026-05-08",55.69],["2026-05-11",57.18],["2026-05-12",57.57],["2026-05-13",57.64],["2026-05-14",58.08],["2026-05-15",59.46],["2026-05-18",60.56],["2026-05-19",61.26],["2026-05-20",59.79],["2026-05-21",59.14],["2026-05-22",59.46],["2026-05-26",57.86],["2026-05-27",56.98],["2026-05-28",56.93],["2026-05-29",56.31],["2026-06-01",57.31],["2026-06-02",57.95],["2026-06-03",58.73],["2026-06-04",58.75],["2026-06-05",57.68],["2026-06-08",58.32],["2026-06-09",57.38],["2026-06-10",58.26],["2026-06-11",57.11],["2026-06-12",57.56],["2026-06-15",55.57],["2026-06-16",55.37],["2026-06-17",54.69],["2026-06-18",53.75],["2026-06-22",54.07],["2026-06-23",54.44],["2026-06-24",53.54],["2026-06-25",54.11],["2026-06-26",53.85],["2026-06-29",53.57],["2026-06-30",53.14],["2026-07-01",52.81],["2026-07-02",53.23],["2026-07-06",53.15],["2026-07-07",54.66],["2026-07-08",55.59],["2026-07-09",54.81],["2026-07-10",55.08],["2026-07-13",56.75],["2026-07-14",56.95],["2026-07-15",56.48],["2026-07-16",57.01],["2026-07-17",57.69],["2026-07-20",57.95],["2026-07-21",58.51],["2026-07-22",59.18],["2026-07-23",59.4],["2026-07-24",59.61],["2026-07-27",58.38],["2026-07-28",57.54],["2026-07-29",58.63],["2026-07-30",58.96],["2026-07-31",59.55],["2026-08-03",58.79],["2026-08-04",58.52],["2026-08-05",57.3],["2026-08-06",58.18],["2026-08-07",57.49],["2026-08-10",60.2],["2026-08-11",60.92],["2026-08-12",61.01],["2026-08-13",61.05],["2026-08-14",61.92],["2026-08-17",62.59],["2026-08-18",63.67],["2026-08-19",63.56],["2026-08-20",63.76],["2026-08-21",63.62],["2026-08-24",63.14],["2026-08-25",62.07],["2026-08-26",62.44],["2026-08-27",62.27],["2026-08-28",62.66],["2026-08-31",63.94],["2026-09-01",64.79],["2026-09-02",65.08],["2026-09-03",64.65],["2026-09-04",64.07],["2026-09-08",64.77],["2026-09-09",65.31],["2026-09-10",64.93],["2026-09-11",65.12],["2026-09-14",64.55],["2026-09-15",65.94],["2026-09-16",64.06],["2026-09-17",64.46],["2026-09-18",64.32],["2026-09-21",62.45],["2026-09-22",61.76],["2026-09-23",62.39],["2026-09-24",62.61],["2026-09-25",62.04],["2026-09-28",62.11],["2026-09-29",61.55],["2026-09-30",61.49],["2026-10-01",62.7],["2026-10-02",62.82],["2026-10-05",63.45],["2026-10-06",63.75],["2026-10-07",63.36],["2026-10-08",65.24],["2026-10-09",65.08],["2026-10-12",66.01],["2026-10-13",67.2],["2026-10-14",67.63],["2026-10-15",66.56],["2026-10-16",68.24],["2026-10-19",67.8],["2026-10-20",67.97],["2026-10-21",68.16],["2026-10-22",67.57],["2026-10-23",69.33],["2026-10-26",69.64],["2026-10-27",68.21],["2026-10-28",68.45],["2026-10-29",68.71],["2026-10-30",70.02],["2026-11-02",67.25],["2026-11-03",66.68],["2026-11-04",63.52],["2026-11-05",61.63],["2026-11-06",61.62],["2026-11-09",61.94],["2026-11-10",62.21],["2026-11-11",63.37],["2026-11-12",64.33],["2026-11-13",64.96],["2026-11-16",63.69],["2026-11-17",63.36],["2026-11-18",61.29],["2026-11-19",60.89],["2026-11-20",60.51],["2026-11-23",59.87],["2026-11-24",60.45],["2026-11-25",60.9],["2026-11-27",61.67],["2026-11-30",62.22]],"XLF":[["2025-01-02",48.22],["2025-01-03",48.6],["2025-01-06",48.43],["2025-01-07",48.35],["2025-01-08",48.47],["2025-01-10",47.31],["2025-01-13",47.64],["2025-01-14",48.26],["2025-01-15",49.5],["2025-01-16",49.79],["2025-01-17",50.22],["2025-01-21",50.63],["2025-01-22",50.41],["2025-01-23",50.72],["2025-01-24",50.82],["2025-01-27",51.42],["2025-01-28",51.3],["2025-01-29",51.29],["2025-01-30",51.78],["2025-01-31",51.47],["2025-02-03",51.28],["2025-02-04",51.12],["2025-02-05",51.66],["2025-02-06",52.09],["2025-02-07",51.81],["2025-02-10",51.42],["2025-02-11",51.55],["2025-02-12",51.33],["2025-02-13",51.7],["2025-02-14",51.78],["2025-02-18",52.2],["2025-02-19",52.19],["2025-02-20",51.38],["2025-02-21",50.77],["2025-02-24",51.01],["2025-02-25",50.95],["2025-02-26",50.85],["2025-02-27",51.14],["2025-02-28",52.19],["2025-03-03",51.77],["2025-03-04",49.92],["2025-03-05",50.23],["2025-03-06",49.4],["2025-03-07",49.12],["2025-03-10",48.03],["2025-03-11",47.59],["2025-03-12",47.69],["2025-03-13",47.44],["2025-03-14",48.52],["2025-03-17",49.11],["2025-03-18",49.05],["2025-03-19",49.57],["2025-03-20",49.64],["2025-03-21",49.44],["2025-03-24",50.13],["2025-03-25",50.42],["2025-03-26",50.27],["2025-03-27",50.17],["2025-03-28",49.19],["2025-03-31",49.83],["2025-04-01",49.73],["2025-04-02",50.16],["2025-04-03",47.67],["2025-04-04",44.17],["2025-04-07",44.14],["2025-04-08",43.94],["2025-04-09",47.27],["2025-04-10",45.88],["2025-04-11",46.65],["2025-04-14",47.17],["2025-04-15",47.27],["2025-04-16",46.52],["2025-04-17",46.66],["2025-04-21",45.64],["2025-04-22",47.15],["2025-04-23",47.7],["2025-04-24",48.24],["2025-04-25",48.03],["2025-04-28",48.19],["2025-04-29",48.66],["2025-04-30",48.73],["2025-05-01",48.74],["2025-05-02",49.78],["2025-05-05",49.44],["2025-05-06",49.15],["2025-05-07",49.46],["2025-05-08",49.86],["2025-05-09",49.86],["2025-05-12",50.88],["2025-05-13",51.06],["2025-05-14",50.93],["2025-05-15",51.29],["2025-05-16",51.62],["2025-05-19",51.61],["2025-05-20",51.34],["2025-05-21",50.27],["2025-05-22",50.22],["2025-05-23",50.04],["2025-05-27",50.94],["2025-05-28",50.59],["2025-05-29",50.83],["2025-05-30",50.9],["2025-06-02",51.0],["2025-06-03",51.09],["2025-06-04",50.78],["2025-06-05",50.66],["2025-06-06",51.28],["2025-06-09",51.0],["2025-06-10",51.06],["2025-06-11",50.98],["2025-06-12",51.01],["2025-06-13",49.97],["2025-06-16",50.55],["2025-06-17",50.23],["2025-06-18",50.23],["2025-06-20",50.36],["2025-06-23",50.8],["2025-06-24",51.57],["2025-06-25",51.4],["2025-06-26",51.77],["2025-06-27",51.92],["2025-06-30",52.34],["2025-07-01",52.67],["2025-07-02",52.61],["2025-07-03",53.17],["2025-07-07",52.7],["2025-07-08",52.23],["2025-07-09",52.38],["2025-07-10",52.72],["2025-07-11",52.18],["2025-07-14",52.54],["2025-07-15",51.68],["2025-07-16",52.02],["2025-07-17",52.53],["2025-07-18",52.53],["2025-07-21",52.41],["2025-07-22",52.66],["2025-07-23",53.07],["2025-07-24",53.06],["2025-07-25",53.44],["2025-07-28",53.07],["2025-07-29",52.79],["2025-07-30",52.69],["2025-07-31",52.35],["2025-08-01",51.41],["2025-08-04",51.89],["2025-08-05",51.7],["2025-08-06",51.95],["2025-08-07",51.38],["2025-08-08",51.85],["2025-08-11",51.84],["2025-08-12",52.45],["2025-08-13",52.75],["2025-08-14",53.01],["2025-08-15",52.46],["2025-08-18",52.51],["2025-08-19",52.61],["2025-08-20",52.86],["2025-08-21",52.7],["2025-08-22",53.58],["2025-08-25",53.25],["2025-08-26",53.65],["2025-08-27",53.76],["2025-08-28",53.86],["2025-08-29",54.0],["2025-09-02",53.59],["2025-09-03",53.52],["2025-09-04",54.04],["2025-09-05",53.09],["2025-09-08",53.11],["2025-09-09",53.33],["2025-09-10",53.16],["2025-09-11",54.04],["2025-09-12",53.79],["2025-09-15",53.69],["2025-09-16",53.57],["2025-09-17",54.08],["2025-09-18",54.12],["2025-09-19",54.23],["2025-09-22",53.98],["2025-09-23",53.75],["2025-09-24",53.61],["2025-09-25",53.48],["2025-09-26",53.85],["2025-09-29",54.12],["2025-09-30",53.86],["2025-10-01",53.37],["2025-10-02",53.35],["2025-10-03",53.74],["2025-10-06",53.69],["2025-10-07",53.78],["2025-10-08",53.51],["2025-10-09",53.32],["2025-10-10",52.18],["2025-10-13",52.65],["2025-10-14",53.25],["2025-10-15",53.23],["2025-10-16",51.75],["2025-10-17",52.19],["2025-10-20",52.78],["2025-10-21",52.71],["2025-10-22",52.42],["2025-10-23",52.54],["2025-10-24",53.13],["2025-10-27",53.31],["2025-10-28",52.98],["2025-10-29",52.11],["2025-10-30",52.23],["2025-10-31",52.35],["2025-11-03",52.15],["2025-11-04",52.42],["2025-11-05",52.59],["2025-11-06",52.42],["2025-11-07",52.79],["2025-11-10",52.95],["2025-11-11",53.19],["2025-11-12",53.67],["2025-11-13",52.97],["2025-11-14",52.46],["2025-11-17",51.46],["2025-11-18",51.36],["2025-11-19",51.57],["2025-11-20",51.12],["2025-11-21",51.69],["2025-11-24",51.9],["2025-11-25",52.53],["2025-11-26",52.94],["2025-11-28",53.31],["2025-12-01",52.89],["2025-12-02",52.85],["2025-12-03",53.54],["2025-12-04",53.66],["2025-12-05",53.68],["2025-12-08",53.48],["2025-12-09",53.28],["2025-12-10",53.88],["2025-12-11",54.88],["2025-12-12",54.94],["2025-12-15",55.01],["2025-12-16",54.63],["2025-12-17",54.63],["2025-12-18",54.54],["2025-12-19",54.84],["2025-12-22",55.32],["2025-12-23",55.43],["2025-12-24",55.71],["2025-12-26",55.61],["2025-12-29",55.34],["2025-12-30",55.19],["2025-12-31",54.76],["2026-01-02",54.94],["2026-01-05",56.13],["2026-01-06",56.4],["2026-01-07",55.6],["2026-01-08",55.91],["2026-01-09",55.73],["2026-01-12",55.27],["2026-01-13",54.24],["2026-01-14",54.16],["2026-01-15",54.38],["2026-01-16",54.43],["2026-01-20",53.22],["2026-01-21",53.46],["2026-01-22",53.8],["2026-01-23",53.06],["2026-01-26",53.41],["2026-01-27",53.01],["2026-01-28",52.98],["2026-01-29",53.55],["2026-01-30",53.45],["2026-02-02",54.01],["2026-02-03",53.52],["2026-02-04",53.95],["2026-02-05",53.28],["2026-02-06",54.26],["2026-02-09",53.92],["2026-02-10",53.53],["2026-02-11",52.73],["2026-02-12",51.69],["2026-02-13",51.66],["2026-02-17",52.21],["2026-02-18",52.58],["2026-02-19",52.14],["2026-02-20",52.49],["2026-02-23",50.74],["2026-02-24",50.97],["2026-02-25",51.84],["2026-02-26",52.49],["2026-02-27",51.44],["2026-03-02",51.3],["2026-03-03",51.23],["2026-03-04",51.51],["2026-03-05",51.25],["2026-03-06",50.57],["2026-03-09",50.32],["2026-03-10",50.06],["2026-03-11",49.65],["2026-03-12",48.84],["2026-03-13",48.89],["2026-03-16",49.3],["2026-03-17",49.56],["2026-03-18",48.97],["2026-03-19",48.98],["2026-03-20",49.1],["2026-03-23",49.25],["2026-03-24",49.28],["2026-03-25",49.34],["2026-03-26",49.05],["2026-03-27",47.8],["2026-03-30",48.36],["2026-03-31",49.38],["2026-04-01",49.4],["2026-04-02",49.55],["2026-04-06",49.89],["2026-04-07",49.89],["2026-04-08",51.19],["2026-04-09",51.32],["2026-04-10",50.79],["2026-04-13",51.64],["2026-04-14",51.78],["2026-04-15",52.16],["2026-04-16",52.04],["2026-04-17",52.43],["2026-04-20",52.62],["2026-04-21",52.29],["2026-04-22",52.19],["2026-04-23",51.79],["2026-04-24",51.45],["2026-04-27",51.8],["2026-04-28",51.87],["2026-04-29",51.91],["2026-04-30",52.14],["2026-05-01",51.93],["2026-05-04",51.59],["2026-05-05",51.59],["2026-05-06",51.82],["2026-05-07",51.54],["2026-05-08",51.25],["2026-05-11",51.17],["2026-05-12",51.57],["2026-05-13",51.0],["2026-05-14",51.28],["2026-05-15",51.12],["2026-05-18",51.73],["2026-05-19",51.11],["2026-05-20",51.64],["2026-05-21",51.74],["2026-05-22",51.93],["2026-05-26",51.87],["2026-05-27",51.44],["2026-05-28",51.27],["2026-05-29",51.57],["2026-06-01",51.44],["2026-06-02",51.46],["2026-06-03",50.86],["2026-06-04",52.2],["2026-06-05",52.29],["2026-06-08",51.98],["2026-06-09",52.47],["2026-06-10",52.22],["2026-06-11",52.61],["2026-06-12",53.35],["2026-06-15",53.57],["2026-06-16",54.36],["2026-06-17",54.06],["2026-06-18",53.56],["2026-06-22",53.67],["2026-06-23",53.87],["2026-06-24",53.71],["2026-06-25",53.46],["2026-06-26",53.55],["2026-06-29",53.7],["2026-06-30",53.61],["2026-07-01",54.79],["2026-07-02",55.61],["2026-07-06",56.16],["2026-07-07",56.06],["2026-07-08",54.97],["2026-07-09",55.54],["2026-07-10",55.71],["2026-07-13",56.05],["2026-07-14",56.18],["2026-07-15",56.54],["2026-07-16",56.75],["2026-07-17",56.24],["2026-07-20",56.05],["2026-07-21",56.11],["2026-07-22",56.03],["2026-07-23",55.84],["2026-07-24",56.32],["2026-07-27",56.9],["2026-07-28",57.59],["2026-07-29",56.67],["2026-07-30",57.01],["2026-07-31",56.93],["2026-08-03",57.37],["2026-08-04",57.86],["2026-08-05",58.01],["2026-08-06",57.81],["2026-08-07",57.61],["2026-08-10",57.81],["2026-08-11",57.81],["2026-08-12",57.9],["2026-08-13",58.24],["2026-08-14",58.16],["2026-08-17",57.58],["2026-08-18",57.84],["2026-08-19",57.5],["2026-08-20",56.94],["2026-08-21",57.48],["2026-08-24",58.2],["2026-08-25",58.3],["2026-08-26",58.25],["2026-08-27",57.89],["2026-08-28",58.09],["2026-08-31",57.7],["2026-09-01",57.21],["2026-09-02",57.65],["2026-09-03",58.55],["2026-09-04",58.1],["2026-09-08",57.3],["2026-09-09",57.06],["2026-09-10",56.88],["2026-09-11",57.22],["2026-09-14",57.03],["2026-09-15",56.86],["2026-09-16",55.94],["2026-09-17",55.88],["2026-09-18",55.87],["2026-09-21",55.88],["2026-09-22",54.78],["2026-09-23",54.54],["2026-09-24",54.53],["2026-09-25",54.83],["2026-09-28",54.2],["2026-09-29",54.01],["2026-09-30",53.37],["2026-10-01",53.46],["2026-10-02",53.49],["2026-10-05",53.88],["2026-10-06",54.01],["2026-10-07",53.75],["2026-10-08",54.23],["2026-10-09",54.73],["2026-10-12",55.05],["2026-10-13",54.82],["2026-10-14",54.52],["2026-10-15",55.27],["2026-10-16",55.52],["2026-10-19",55.06],["2026-10-20",55.72],["2026-10-21",56.04],["2026-10-22",56.65],["2026-10-23",55.9],["2026-10-26",56.02],["2026-10-27",55.88],["2026-10-28",56.13],["2026-10-29",56.94],["2026-10-30",56.51],["2026-11-02",57.56],["2026-11-03",57.19],["2026-11-04",59.2],["2026-11-05",57.5],["2026-11-06",57.16],["2026-11-09",57.99],["2026-11-10",58.29],["2026-11-11",58.63],["2026-11-12",58.21],["2026-11-13",58.68],["2026-11-16",58.18],["2026-11-17",57.07],["2026-11-18",56.42],["2026-11-19",55.58],["2026-11-20",54.57],["2026-11-23",55.65],["2026-11-24",56.11],["2026-11-25",56.51],["2026-11-27",57.16],["2026-11-30",56.87]],"XLI":[["2025-01-02",131.3],["2025-01-03",132.7],["2025-01-06",132.44],["2025-01-07",132.32],["2025-01-08",132.84],["2025-01-10",131.37],["2025-01-13",132.89],["2025-01-14",134.44],["2025-01-15",135.31],["2025-01-16",136.93],["2025-01-17",137.73],["2025-01-21",140.56],["2025-01-22",140.27],["2025-01-23",141.65],["2025-01-24",141.05],["2025-01-27",139.21],["2025-01-28",138.28],["2025-01-29",137.78],["2025-01-30",139.35],["2025-01-31",138.33],["2025-02-03",136.97],["2025-02-04",137.02],["2025-02-05",137.14],["2025-02-06",137.73],["2025-02-07",137.31],["2025-02-10",138.57],["2025-02-11",138.61],["2025-02-12",137.75],["2025-02-13",137.9],["2025-02-14",137.54],["2025-02-18",138.64],["2025-02-19",138.78],["2025-02-20",137.85],["2025-02-21",134.8],["2025-02-24",134.24],["2025-02-25",134.93],["2025-02-26",135.04],["2025-02-27",134.53],["2025-02-28",136.37],["2025-03-03",134.44],["2025-03-04",131.83],["2025-03-05",133.87],["2025-03-06",132.66],["2025-03-07",134.23],["2025-03-10",132.17],["2025-03-11",130.09],["2025-03-12",130.1],["2025-03-13",128.77],["2025-03-14",131.13],["2025-03-17",132.94],["2025-03-18",131.92],["2025-03-19",133.64],["2025-03-20",133.0],["2025-03-21",132.26],["2025-03-24",134.29],["2025-03-25",134.5],["2025-03-26",133.58],["2025-03-27",132.91],["2025-03-28",130.2],["2025-03-31",131.1],["2025-04-01",131.82],["2025-04-02",133.03],["2025-04-03",125.91],["2025-04-04",117.97],["2025-04-07",117.39],["2025-04-08",116.42],["2025-04-09",126.77],["2025-04-10",123.52],["2025-04-11",125.67],["2025-04-14",127.04],["2025-04-15",126.32],["2025-04-16",124.57],["2025-04-17",125.28],["2025-04-21",122.47],["2025-04-22",124.62],["2025-04-23",126.12],["2025-04-24",128.99],["2025-04-25",129.01],["2025-04-28",129.4],["2025-04-29",130.24],["2025-04-30",131.22],["2025-05-01",132.23],["2025-05-02",134.62],["2025-05-05",134.64],["2025-05-06",133.42],["2025-05-07",134.11],["2025-05-08",135.97],["2025-05-09",136.06],["2025-05-12",140.29],["2025-05-13",141.27],["2025-05-14",140.57],["2025-05-15",142.21],["2025-05-16",143.66],["2025-05-19",144.28],["2025-05-20",143.75],["2025-05-21",141.3],["2025-05-22",141.34],["2025-05-23",140.81],["2025-05-27",143.35],["2025-05-28",142.59],["2025-05-29",142.75],["2025-05-30",142.82],["2025-06-02",142.61],["2025-06-03",143.72],["2025-06-04",143.81],["2025-06-05",143.72],["2025-06-06",144.91],["2025-06-09",144.78],["2025-06-10",144.19],["2025-06-11",144.21],["2025-06-12",143.85],["2025-06-13",142.64],["2025-06-16",143.69],["2025-06-17",142.58],["2025-06-18",142.23],["2025-06-20",142.38],["2025-06-23",143.84],["2025-06-24",145.07],["2025-06-25",143.76],["2025-06-26",145.35],["2025-06-27",146.76],["2025-06-30",147.52],["2025-07-01",148.02],["2025-07-02",148.13],["2025-07-03",149.37],["2025-07-07",148.86],["2025-07-08",148.89],["2025-07-09",149.91],["2025-07-10",150.69],["2025-07-11",150.19],["2025-07-14",151.03],["2025-07-15",149.89],["2025-07-16",150.41],["2025-07-17",151.78],["2025-07-18",151.45],["2025-07-21",150.64],["2025-07-22",151.0],["2025-07-23",153.7],["2025-07-24",153.45],["2025-07-25",154.97],["2025-07-28",154.47],["2025-07-29",152.74],["2025-07-30",151.98],["2025-07-31",151.97],["2025-08-01",149.73],["2025-08-04",151.12],["2025-08-05",150.8],["2025-08-06",150.92],["2025-08-07",150.75],["2025-08-08",150.74],["2025-08-11",150.33],["2025-08-12",151.89],["2025-08-13",152.51],["2025-08-14",151.14],["2025-08-15",150.45],["2025-08-18",151.07],["2025-08-19",151.35],["2025-08-20",151.2],["2025-08-21",150.7],["2025-08-22",153.14],["2025-08-25",151.59],["2025-08-26",153.14],["2025-08-27",153.14],["2025-08-28",153.42],["2025-08-29",152.02],["2025-09-02",150.56],["2025-09-03",149.85],["2025-09-04",151.5],["2025-09-05",150.93],["2025-09-08",151.27],["2025-09-09",150.24],["2025-09-10",151.35],["2025-09-11",152.76],["2025-09-12",151.57],["2025-09-15",152.26],["2025-09-16",151.84],["2025-09-17",151.15],["2025-09-18",152.74],["2025-09-19",153.03],["2025-09-22",153.0],["2025-09-23",153.04],["2025-09-24",152.22],["2025-09-25",151.24],["2025-09-26",152.54],["2025-09-29",153.06],["2025-09-30",154.25],["2025-10-01",153.8],["2025-10-02",154.18],["2025-10-03",154.4],["2025-10-06",155.12],["2025-10-07",154.25],["2025-10-08",155.57],["2025-10-09",153.32],["2025-10-10",149.96],["2025-10-13",151.46],["2025-10-14",153.24],["2025-10-15",152.57],["2025-10-16",151.63],["2025-10-17",151.72],["2025-10-20",153.54],["2025-10-21",154.86],["2025-10-22",152.85],["2025-10-23",154.76],["2025-10-24",154.89],["2025-10-27",155.77],["2025-10-28",154.69],["2025-10-29",155.1],["2025-10-30",154.68],["2025-10-31",155.06],["2025-11-03",154.39],["2025-11-04",152.61],["2025-11-05",153.19],["2025-11-06",152.6],["2025-11-07",153.32],["2025-11-10",154.22],["2025-11-11",154.25],["2025-11-12",154.4],["2025-11-13",152.04],["2025-11-14",152.07],["2025-11-17",150.55],["2025-11-18",149.83],["2025-11-19",150.35],["2025-11-20",147.79],["2025-11-21",149.65],["2025-11-24",149.99],["2025-11-25",151.92],["2025-11-26",152.79],["2025-11-28",153.68],["2025-12-01",151.49],["2025-12-02",152.73],["2025-12-03",154.21],["2025-12-04",155.0],["2025-12-05",154.55],["2025-12-08",154.4],["2025-12-09",153.26],["2025-12-10",156.06],["2025-12-11",157.73],["2025-12-12",156.75],["2025-12-15",156.98],["2025-12-16",156.05],["2025-12-17",153.52],["2025-12-18",154.49],["2025-12-19",155.86],["2025-12-22",157.05],["2025-12-23",156.98],["2025-12-24",157.47],["2025-12-26",157.22],["2025-12-29",156.87],["2025-12-30",156.44],["2025-12-31",155.09],["2026-01-02",157.99],["2026-01-05",159.84],["2026-01-06",162.0],["2026-01-07",158.97],["2026-01-08",160.15],["2026-01-09",161.95],["2026-01-12",163.17],["2026-01-13",163.99],["2026-01-14",164.3],["2026-01-15",165.81],["2026-01-16",166.89],["2026-01-20",163.58],["2026-01-21",166.37],["2026-01-22",165.49],["2026-01-23",164.2],["2026-01-26",164.37],["2026-01-27",165.07],["2026-01-28",164.19],["2026-01-29",165.77],["2026-01-30",165.45],["2026-02-02",167.52],["2026-02-03",168.96],["2026-02-04",169.41],["2026-02-05",168.34],["2026-02-06",173.14],["2026-02-09",173.71],["2026-02-10",173.95],["2026-02-11",174.84],["2026-02-12",172.76],["2026-02-13",174.18],["2026-02-17",175.07],["2026-02-18",175.02],["2026-02-19",176.38],["2026-02-20",177.27],["2026-02-23",174.87],["2026-02-24",176.99],["2026-02-25",175.59],["2026-02-26",176.68],["2026-02-27",177.13],["2026-03-02",178.89],["2026-03-03",175.43],["2026-03-04",175.97],["2026-03-05",172.08],["2026-03-06",169.93],["2026-03-09",170.93],["2026-03-10",170.01],["2026-03-11",169.52],["2026-03-12",165.2],["2026-03-13",164.65],["2026-03-16",166.06],["2026-03-17",166.48],["2026-03-18",165.18],["2026-03-19",164.07],["2026-03-20",161.67],["2026-03-23",163.04],["2026-03-24",164.01],["2026-03-25",165.11],["2026-03-26",161.28],["2026-03-27",159.17],["2026-03-30",156.67],["2026-03-31",161.72],["2026-04-01",164.43],["2026-04-02",163.77],["2026-04-06",164.62],["2026-04-07",164.27],["2026-04-08",170.45],["2026-04-09",172.19],["2026-04-10",171.48],["2026-04-13",172.74],["2026-04-14",173.37],["2026-04-15",171.22],["2026-04-16",170.33],["2026-04-17",173.45],["2026-04-20",173.88],["2026-04-21",171.44],["2026-04-22",171.05],["2026-04-23",174.05],["2026-04-24",172.48],["2026-04-27",172.47],["2026-04-28",170.98],["2026-04-29",169.92],["2026-04-30",174.59],["2026-05-01",172.96],["2026-05-04",171.0],["2026-05-05",172.41],["2026-05-06",176.85],["2026-05-07",174.02],["2026-05-08",173.2],["2026-05-11",175.05],["2026-05-12",174.4],["2026-05-13",173.61],["2026-05-14",174.51],["2026-05-15",171.39],["2026-05-18",170.73],["2026-05-19",168.72],["2026-05-20",170.7],["2026-05-21",170.52],["2026-05-22",171.74],["2026-05-26",174.35],["2026-05-27",174.35],["2026-05-28",173.83],["2026-05-29",173.17],["2026-06-01",172.4],["2026-06-02",174.18],["2026-06-03",174.03],["2026-06-04",176.15],["2026-06-05",174.21],["2026-06-08",173.63],["2026-06-09",175.58],["2026-06-10",169.65],["2026-06-11",175.1],["2026-06-12",176.19],["2026-06-15",178.7],["2026-06-16",179.88],["2026-06-17",179.61],["2026-06-18",180.88],["2026-06-22",181.81],["2026-06-23",178.14],["2026-06-24",180.25],["2026-06-25",184.18],["2026-06-26",181.15],["2026-06-29",182.77],["2026-06-30",185.22],["2026-07-01",183.41],["2026-07-02",183.91],["2026-07-06",185.56],["2026-07-07",182.4],["2026-07-08",180.4],["2026-07-09",181.12],["2026-07-10",181.96],["2026-07-13",180.36],["2026-07-14",180.43],["2026-07-15",180.07],["2026-07-16",180.17],["2026-07-17",179.44],["2026-07-20",178.12],["2026-07-21",178.7],["2026-07-22",178.83],["2026-07-23",181.94],["2026-07-24",182.63],["2026-07-27",183.22],["2026-07-28",182.48],["2026-07-29",176.63],["2026-07-30",178.35],["2026-07-31",179.79],["2026-08-03",183.12],["2026-08-04",186.31],["2026-08-05",186.33],["2026-08-06",184.79],["2026-08-07",185.14],["2026-08-10",184.63],["2026-08-11",185.72],["2026-08-12",185.87],["2026-08-13",185.8],["2026-08-14",186.5],["2026-08-17",186.27],["2026-08-18",183.58],["2026-08-19",181.94],["2026-08-20",179.75],["2026-08-21",180.24],["2026-08-24",179.0],["2026-08-25",178.41],["2026-08-26",180.39],["2026-08-27",178.83],["2026-08-28",177.13],["2026-08-31",175.12],["2026-09-01",172.73],["2026-09-02",172.78],["2026-09-03",174.54],["2026-09-04",175.25],["2026-09-08",174.42],["2026-09-09",171.8],["2026-09-10",170.54],["2026-09-11",172.37],["2026-09-14",169.95],["2026-09-15",168.86],["2026-09-16",168.67],["2026-09-17",169.01],["2026-09-18",169.71],["2026-09-21",169.95],["2026-09-22",170.29],["2026-09-23",170.08],["2026-09-24",168.87],["2026-09-25",170.44],["2026-09-28",168.76],["2026-09-29",169.13],["2026-09-30",166.94],["2026-10-01",168.64],["2026-10-02",169.95],["2026-10-05",170.1],["2026-10-06",171.58],["2026-10-07",167.84],["2026-10-08",168.4],["2026-10-09",169.25],["2026-10-12",169.15],["2026-10-13",168.67],["2026-10-14",167.04],["2026-10-15",167.89],["2026-10-16",167.76],["2026-10-19",166.68],["2026-10-20",166.8],["2026-10-21",168.31],["2026-10-22",166.73],["2026-10-23",164.62],["2026-10-26",166.96],["2026-10-27",167.92],["2026-10-28",168.49],["2026-10-29",170.13],["2026-10-30",167.4],["2026-11-02",169.71],["2026-11-03",171.32],["2026-11-04",169.46],["2026-11-05",162.47],["2026-11-06",162.67],["2026-11-09",168.89],["2026-11-10",168.73],["2026-11-11",170.97],["2026-11-12",169.44],["2026-11-13",168.78],["2026-11-16",165.66],["2026-11-17",164.75],["2026-11-18",164.66],["2026-11-19",161.36],["2026-11-20",156.37],["2026-11-23",162.47],["2026-11-24",161.61],["2026-11-25",162.95],["2026-11-27",165.56],["2026-11-30",166.95]],"XLK":[["2025-01-02",116.0],["2025-01-03",117.87],["2025-01-06",119.355],["2025-01-07",116.985],["2025-01-08",116.955],["2025-01-10",114.395],["2025-01-13",113.575],["2025-01-14",113.9],["2025-01-15",116.14],["2025-01-16",115.255],["2025-01-17",117.06],["2025-01-21",118.05],["2025-01-22",120.685],["2025-01-23",120.935],["2025-01-24",119.665],["2025-01-27",113.785],["2025-01-28",116.82],["2025-01-29",115.845],["2025-01-30",116.07],["2025-01-31",115.385],["2025-02-03",113.825],["2025-02-04",115.48],["2025-02-05",117.105],["2025-02-06",117.44],["2025-02-07",116.395],["2025-02-10",118.135],["2025-02-11",118.16],["2025-02-12",117.93],["2025-02-13",119.575],["2025-02-14",119.97],["2025-02-18",121.095],["2025-02-19",121.08],["2025-02-20",120.71],["2025-02-21",117.445],["2025-02-24",115.755],["2025-02-25",114.24],["2025-02-26",115.495],["2025-02-27",111.305],["2025-02-28",112.805],["2025-03-03",109.36],["2025-03-04",109.255],["2025-03-05",110.77],["2025-03-06",107.7],["2025-03-07",109.25],["2025-03-10",104.675],["2025-03-11",104.155],["2025-03-12",105.845],["2025-03-13",103.9],["2025-03-14",106.9],["2025-03-17",107.7],["2025-03-18",106.085],["2025-03-19",107.485],["2025-03-20",106.72],["2025-03-21",106.975],["2025-03-24",108.795],["2025-03-25",109.185],["2025-03-26",106.725],["2025-03-27",105.765],["2025-03-28",103.17],["2025-03-31",103.25],["2025-04-01",104.015],["2025-04-02",104.725],["2025-04-03",97.655],["2025-04-04",91.24],["2025-04-07",91.76],["2025-04-08",89.905],["2025-04-09",101.92],["2025-04-10",97.22],["2025-04-11",99.155],["2025-04-14",100.07],["2025-04-15",100.455],["2025-04-16",96.96],["2025-04-17",96.42],["2025-04-21",93.905],["2025-04-22",96.15],["2025-04-23",98.955],["2025-04-24",102.715],["2025-04-25",104.2],["2025-04-28",104.06],["2025-04-29",104.565],["2025-04-30",104.91],["2025-05-01",106.525],["2025-05-02",108.265],["2025-05-05",107.715],["2025-05-06",106.78],["2025-05-07",107.875],["2025-05-08",108.905],["2025-05-09",108.835],["2025-05-12",113.865],["2025-05-13",116.28],["2025-05-14",117.085],["2025-05-15",117.26],["2025-05-16",117.445],["2025-05-19",117.265],["2025-05-20",116.835],["2025-05-21",114.645],["2025-05-22",114.68],["2025-05-23",113.37],["2025-05-27",116.105],["2025-05-28",115.595],["2025-05-29",115.815],["2025-05-30",115.405],["2025-06-02",116.49],["2025-06-03",118.23],["2025-06-04",118.375],["2025-06-05",118.05],["2025-06-06",119.19],["2025-06-09",119.76],["2025-06-10",120.435],["2025-06-11",120.14],["2025-06-12",121.29],["2025-06-13",119.555],["2025-06-16",121.565],["2025-06-17",120.65],["2025-06-18",120.81],["2025-06-20",120.275],["2025-06-23",121.43],["2025-06-24",123.63],["2025-06-25",124.675],["2025-06-26",125.55],["2025-06-27",125.33],["2025-06-30",126.58],["2025-07-01",125.47],["2025-07-02",126.845],["2025-07-03",128.495],["2025-07-07",127.485],["2025-07-08",128.135],["2025-07-09",128.91],["2025-07-10",128.5],["2025-07-11",127.895],["2025-07-14",127.805],["2025-07-15",128.925],["2025-07-16",129.34],["2025-07-17",130.55],["2025-07-18",130.445],["2025-07-21",130.66],["2025-07-22",129.38],["2025-07-23",130.185],["2025-07-24",130.68],["2025-07-25",131.01],["2025-07-28",132.04],["2025-07-29",132.06],["2025-07-30",132.35],["2025-07-31",131.23],["2025-08-01",128.53],["2025-08-04",131.125],["2025-08-05",130.065],["2025-08-06",131.55],["2025-08-07",131.665],["2025-08-08",132.955],["2025-08-11",132.13],["2025-08-12",134.105],["2025-08-13",134.165],["2025-08-14",133.865],["2025-08-15",132.85],["2025-08-18",133.135],["2025-08-19",130.82],["2025-08-20",129.94],["2025-08-21",129.435],["2025-08-22",131.23],["2025-08-25",130.925],["2025-08-26",131.51],["2025-08-27",132.18],["2025-08-28",133.25],["2025-08-29",131.235],["2025-09-02",129.94],["2025-09-03",130.68],["2025-09-04",131.315],["2025-09-05",131.45],["2025-09-08",132.415],["2025-09-09",132.665],["2025-09-10",135.08],["2025-09-11",135.46],["2025-09-12",135.435],["2025-09-15",136.675],["2025-09-16",136.18],["2025-09-17",135.72],["2025-09-18",138.06],["2025-09-19",139.41],["2025-09-22",141.335],["2025-09-23",140.09],["2025-09-24",139.24],["2025-09-25",138.995],["2025-09-26",139.39],["2025-09-29",140.11],["2025-09-30",140.985],["2025-10-01",142.29],["2025-10-02",143.115],["2025-10-03",142.365],["2025-10-06",143.79],["2025-10-07",142.845],["2025-10-08",145.34],["2025-10-09",145.12],["2025-10-10",139.22],["2025-10-13",142.58],["2025-10-14",140.72],["2025-10-15",142.16],["2025-10-16",142.27],["2025-10-17",142.46],["2025-10-20",144.105],["2025-10-21",144.155],["2025-10-22",142.77],["2025-10-23",144.53],["2025-10-24",146.82],["2025-10-27",149.54],["2025-10-28",150.97],["2025-10-29",152.15],["2025-10-30",150.215],["2025-10-31",150.3],["2025-11-03",151.0],["2025-11-04",146.95],["2025-11-05",147.525],["2025-11-06",144.57],["2025-11-07",144.08],["2025-11-10",147.8],["2025-11-11",146.495],["2025-11-12",146.995],["2025-11-13",143.28],["2025-11-14",144.1],["2025-11-17",141.84],["2025-11-18",139.455],["2025-11-19",140.495],["2025-11-20",136.09],["2025-11-21",136.635],["2025-11-24",139.905],["2025-11-25",140.23],["2025-11-26",141.85],["2025-11-28",143.12],["2025-12-01",143.245],["2025-12-02",144.635],["2025-12-03",144.99],["2025-12-04",145.53],["2025-12-05",146.58],["2025-12-08",147.66],["2025-12-09",148.03],["2025-12-10",148.73],["2025-12-11",148.0],["2025-12-12",143.67],["2025-12-15",142.31],["2025-12-16",142.52],["2025-12-17",139.38],["2025-12-18",141.53],["2025-12-19",144.61],["2025-12-22",145.16],["2025-12-23",145.94],["2025-12-24",146.31],["2025-12-26",146.51],["2025-12-29",145.89],["2025-12-30",145.43],["2025-12-31",143.98],["2026-01-02",144.28],["2026-01-05",144.65],["2026-01-06",146.63],["2026-01-07",146.52],["2026-01-08",144.23],["2026-01-09",146.14],["2026-01-12",146.79],["2026-01-13",146.5],["2026-01-14",144.69],["2026-01-15",145.46],["2026-01-16",145.61],["2026-01-20",141.86],["2026-01-21",143.84],["2026-01-22",144.91],["2026-01-23",145.07],["2026-01-26",146.1],["2026-01-27",148.1],["2026-01-28",149.19],["2026-01-29",146.84],["2026-01-30",143.9],["2026-02-02",145.28],["2026-02-03",142.04],["2026-02-04",138.1],["2026-02-05",135.59],["2026-02-06",141.06],["2026-02-09",143.32],["2026-02-10",142.55],["2026-02-11",142.94],["2026-02-12",139.18],["2026-02-13",139.59],["2026-02-17",139.49],["2026-02-18",140.92],["2026-02-19",140.19],["2026-02-20",140.9],["2026-02-23",138.56],["2026-02-24",140.31],["2026-02-25",143.0],["2026-02-26",141.01],["2026-02-27",138.75],["2026-03-02",139.51],["2026-03-03",137.5],["2026-03-04",139.84],["2026-03-05",140.16],["2026-03-06",137.3],["2026-03-09",139.77],["2026-03-10",139.79],["2026-03-11",140.44],["2026-03-12",137.81],["2026-03-13",136.8],["2026-03-16",138.78],["2026-03-17",139.53],["2026-03-18",137.97],["2026-03-19",138.42],["2026-03-20",135.34],["2026-03-23",136.97],["2026-03-24",136.18],["2026-03-25",136.78],["2026-03-26",132.47],["2026-03-27",129.89],["2026-03-30",127.5],["2026-03-31",132.9],["2026-04-01",134.94],["2026-04-02",136.02],["2026-04-06",136.78],["2026-04-07",137.41],["2026-04-08",141.73],["2026-04-09",142.05],["2026-04-10",142.61],["2026-04-13",145.61],["2026-04-14",147.9],["2026-04-15",150.25],["2026-04-16",152.02],["2026-04-17",154.32],["2026-04-20",154.55],["2026-04-21",154.69],["2026-04-22",158.14],["2026-04-23",155.82],["2026-04-24",160.25],["2026-04-27",160.57],["2026-04-28",157.86],["2026-04-29",159.11],["2026-04-30",159.42],["2026-05-01",161.89],["2026-05-04",162.05],["2026-05-05",165.6],["2026-05-06",169.99],["2026-05-07",169.69],["2026-05-08",175.56],["2026-05-11",177.89],["2026-05-12",175.26],["2026-05-13",176.9],["2026-05-14",179.48],["2026-05-15",176.29],["2026-05-18",174.38],["2026-05-19",173.23],["2026-05-20",177.12],["2026-05-21",178.54],["2026-05-22",180.34],["2026-05-26",185.19],["2026-05-27",184.42],["2026-05-28",186.86],["2026-05-29",191.07],["2026-06-01",195.74],["2026-06-02",198.2],["2026-06-03",196.25],["2026-06-04",193.14],["2026-06-05",180.26],["2026-06-08",184.22],["2026-06-09",180.79],["2026-06-10",176.5],["2026-06-11",183.17],["2026-06-12",184.79],["2026-06-15",191.82],["2026-06-16",186.44],["2026-06-17",185.74],["2026-06-18",191.31],["2026-06-22",192.09],["2026-06-23",184.23],["2026-06-24",183.05],["2026-06-25",184.57],["2026-06-26",180.88],["2026-06-29",185.44],["2026-06-30",190.42],["2026-07-01",185.54],["2026-07-02",180.52],["2026-07-06",183.61],["2026-07-07",179.22],["2026-07-08",181.4],["2026-07-09",185.34],["2026-07-10",185.78],["2026-07-13",181.26],["2026-07-14",183.57],["2026-07-15",181.63],["2026-07-16",177.48],["2026-07-17",175.56],["2026-07-20",175.72],["2026-07-21",180.71],["2026-07-22",180.26],["2026-07-23",178.42],["2026-07-24",175.88],["2026-07-27",174.31],["2026-07-28",170.99],["2026-07-29",166.53],["2026-07-30",175.73],["2026-07-31",175.29],["2026-08-03",178.1],["2026-08-04",186.93],["2026-08-05",185.88],["2026-08-06",185.34],["2026-08-07",187.96],["2026-08-10",186.34],["2026-08-11",186.16],["2026-08-12",188.86],["2026-08-13",190.78],["2026-08-14",190.02],["2026-08-17",190.28],["2026-08-18",185.65],["2026-08-19",183.66],["2026-08-20",183.11],["2026-08-21",183.32],["2026-08-24",180.04],["2026-08-25",181.75],["2026-08-26",182.88],["2026-08-27",188.64],["2026-08-28",185.68],["2026-08-31",186.44],["2026-09-01",183.66],["2026-09-02",183.62],["2026-09-03",185.99],["2026-09-04",187.29],["2026-09-08",187.87],["2026-09-09",187.91],["2026-09-10",185.21],["2026-09-11",187.69],["2026-09-14",184.25],["2026-09-15",183.75],["2026-09-16",183.96],["2026-09-17",188.08],["2026-09-18",189.63],["2026-09-21",194.84],["2026-09-22",196.27],["2026-09-23",195.34],["2026-09-24",194.7],["2026-09-25",196.28],["2026-09-28",194.51],["2026-09-29",194.5],["2026-09-30",195.72],["2026-10-01",197.81],["2026-10-02",199.81],["2026-10-05",200.93],["2026-10-06",202.0],["2026-10-07",201.39],["2026-10-08",197.78],["2026-10-09",198.78],["2026-10-12",196.36],["2026-10-13",196.28],["2026-10-14",190.43],["2026-10-15",189.19],["2026-10-16",183.47],["2026-10-19",185.96],["2026-10-20",185.44],["2026-10-21",188.54],["2026-10-22",182.34],["2026-10-23",183.23],["2026-10-26",186.32],["2026-10-27",189.49],["2026-10-28",191.0],["2026-10-29",188.74],["2026-10-30",179.51],["2026-11-02",174.22],["2026-11-03",176.51],["2026-11-04",176.5],["2026-11-05",162.38],["2026-11-06",164.74],["2026-11-09",170.88],["2026-11-10",168.91],["2026-11-11",174.36],["2026-11-12",173.77],["2026-11-13",170.28],["2026-11-16",164.76],["2026-11-17",163.26],["2026-11-18",163.81],["2026-11-19",160.69],["2026-11-20",149.01],["2026-11-23",162.38],["2026-11-24",157.09],["2026-11-25",155.79],["2026-11-27",160.15],["2026-11-30",161.85]],"XLP":[["2025-01-02",78.36],["2025-01-03",78.34],["2025-01-06",77.53],["2025-01-07",77.24],["2025-01-08",77.39],["2025-01-10",76.35],["2025-01-13",76.47],["2025-01-14",76.5],["2025-01-15",76.24],["2025-01-16",76.79],["2025-01-17",77.25],["2025-01-21",77.6],["2025-01-22",77.2],["2025-01-23",77.49],["2025-01-24",77.89],["2025-01-27",80.04],["2025-01-28",78.74],["2025-01-29",78.93],["2025-01-30",79.72],["2025-01-31",78.99],["2025-02-03",79.26],["2025-02-04",78.59],["2025-02-05",79.1],["2025-02-06",79.49],["2025-02-07",79.36],["2025-02-10",79.83],["2025-02-11",80.6],["2025-02-12",80.56],["2025-02-13",81.4],["2025-02-14",80.6],["2025-02-18",80.89],["2025-02-19",81.56],["2025-02-20",81.17],["2025-02-21",82.19],["2025-02-24",82.42],["2025-02-25",83.63],["2025-02-26",81.99],["2025-02-27",82.02],["2025-02-28",83.01],["2025-03-03",83.54],["2025-03-04",82.14],["2025-03-05",82.42],["2025-03-06",82.62],["2025-03-07",82.87],["2025-03-10",82.72],["2025-03-11",81.48],["2025-03-12",79.68],["2025-03-13",79.34],["2025-03-14",79.49],["2025-03-17",80.67],["2025-03-18",79.78],["2025-03-19",79.75],["2025-03-20",79.37],["2025-03-21",79.34],["2025-03-24",79.38],["2025-03-25",78.71],["2025-03-26",79.92],["2025-03-27",80.8],["2025-03-28",80.42],["2025-03-31",81.66],["2025-04-01",81.8],["2025-04-02",81.57],["2025-04-03",82.03],["2025-04-04",78.55],["2025-04-07",77.55],["2025-04-08",76.36],["2025-04-09",79.27],["2025-04-10",79.39],["2025-04-11",80.37],["2025-04-14",81.7],["2025-04-15",81.03],["2025-04-16",80.15],["2025-04-17",81.88],["2025-04-21",81.09],["2025-04-22",82.26],["2025-04-23",81.78],["2025-04-24",81.04],["2025-04-25",80.83],["2025-04-28",80.58],["2025-04-29",81.21],["2025-04-30",81.82],["2025-05-01",81.12],["2025-05-02",81.55],["2025-05-05",81.51],["2025-05-06",81.36],["2025-05-07",81.47],["2025-05-08",81.36],["2025-05-09",80.89],["2025-05-12",81.01],["2025-05-13",79.92],["2025-05-14",79.52],["2025-05-15",81.17],["2025-05-16",82.03],["2025-05-19",82.3],["2025-05-20",82.62],["2025-05-21",81.64],["2025-05-22",81.32],["2025-05-23",81.59],["2025-05-27",82.36],["2025-05-28",81.79],["2025-05-29",82.11],["2025-05-30",82.84],["2025-06-02",82.88],["2025-06-03",82.78],["2025-06-04",82.21],["2025-06-05",81.46],["2025-06-06",81.68],["2025-06-09",81.57],["2025-06-10",81.74],["2025-06-11",81.49],["2025-06-12",81.96],["2025-06-13",80.97],["2025-06-16",81.23],["2025-06-17",80.54],["2025-06-18",80.45],["2025-06-20",81.02],["2025-06-23",81.41],["2025-06-24",81.33],["2025-06-25",80.24],["2025-06-26",80.16],["2025-06-27",80.54],["2025-06-30",80.97],["2025-07-01",81.94],["2025-07-02",82.16],["2025-07-03",82.13],["2025-07-07",82.09],["2025-07-08",81.34],["2025-07-09",80.8],["2025-07-10",81.1],["2025-07-11",80.8],["2025-07-14",80.89],["2025-07-15",80.08],["2025-07-16",80.36],["2025-07-17",81.09],["2025-07-18",80.88],["2025-07-21",80.87],["2025-07-22",81.59],["2025-07-23",81.64],["2025-07-24",81.35],["2025-07-25",81.49],["2025-07-28",80.67],["2025-07-29",81.2],["2025-07-30",80.47],["2025-07-31",79.78],["2025-08-01",80.16],["2025-08-04",80.55],["2025-08-05",80.48],["2025-08-06",81.61],["2025-08-07",82.25],["2025-08-08",82.48],["2025-08-11",82.42],["2025-08-12",82.62],["2025-08-13",82.62],["2025-08-14",81.89],["2025-08-15",82.01],["2025-08-18",81.92],["2025-08-19",82.74],["2025-08-20",83.19],["2025-08-21",82.48],["2025-08-22",82.47],["2025-08-25",81.06],["2025-08-26",80.53],["2025-08-27",80.76],["2025-08-28",80.26],["2025-08-29",80.79],["2025-09-02",80.65],["2025-09-03",80.61],["2025-09-04",80.63],["2025-09-05",80.87],["2025-09-08",80.57],["2025-09-09",80.73],["2025-09-10",79.93],["2025-09-11",80.58],["2025-09-12",80.3],["2025-09-15",79.4],["2025-09-16",79.75],["2025-09-17",80.25],["2025-09-18",79.56],["2025-09-19",79.36],["2025-09-22",77.96],["2025-09-23",78.34],["2025-09-24",78.52],["2025-09-25",77.8],["2025-09-26",77.95],["2025-09-29",78.12],["2025-09-30",78.37],["2025-10-01",78.24],["2025-10-02",77.94],["2025-10-03",78.04],["2025-10-06",77.46],["2025-10-07",78.17],["2025-10-08",77.8],["2025-10-09",78.05],["2025-10-10",78.13],["2025-10-13",77.83],["2025-10-14",79.07],["2025-10-15",79.23],["2025-10-16",78.69],["2025-10-17",79.72],["2025-10-20",79.65],["2025-10-21",79.3],["2025-10-22",79.75],["2025-10-23",79.36],["2025-10-24",79.11],["2025-10-27",79.2],["2025-10-28",78.42],["2025-10-29",76.63],["2025-10-30",76.54],["2025-10-31",76.29],["2025-11-03",75.71],["2025-11-04",76.0],["2025-11-05",75.94],["2025-11-06",75.61],["2025-11-07",76.7],["2025-11-10",76.42],["2025-11-11",77.42],["2025-11-12",77.31],["2025-11-13",77.34],["2025-11-14",77.27],["2025-11-17",76.78],["2025-11-18",77.09],["2025-11-19",76.52],["2025-11-20",77.06],["2025-11-21",77.92],["2025-11-24",77.0],["2025-11-25",78.06],["2025-11-26",78.89],["2025-11-28",79.33],["2025-12-01",79.27],["2025-12-02",78.77],["2025-12-03",78.83],["2025-12-04",78.46],["2025-12-05",78.45],["2025-12-08",77.82],["2025-12-09",77.98],["2025-12-10",78.22],["2025-12-11",78.8],["2025-12-12",79.43],["2025-12-15",79.63],["2025-12-16",79.29],["2025-12-17",79.66],["2025-12-18",79.19],["2025-12-19",78.76],["2025-12-22",77.87],["2025-12-23",77.5],["2025-12-24",78.11],["2025-12-26",78.23],["2025-12-29",78.28],["2025-12-30",78.16],["2025-12-31",77.69],["2026-01-02",77.7],["2026-01-05",77.35],["2026-01-06",77.47],["2026-01-07",76.63],["2026-01-08",78.43],["2026-01-09",79.24],["2026-01-12",80.19],["2026-01-13",81.11],["2026-01-14",82.22],["2026-01-15",82.36],["2026-01-16",82.14],["2026-01-20",82.38],["2026-01-21",82.43],["2026-01-22",82.28],["2026-01-23",82.89],["2026-01-26",82.77],["2026-01-27",83.16],["2026-01-28",82.34],["2026-01-29",82.12],["2026-01-30",83.5],["2026-02-02",84.49],["2026-02-03",85.87],["2026-02-04",86.99],["2026-02-05",86.9],["2026-02-06",87.93],["2026-02-09",87.44],["2026-02-10",87.14],["2026-02-11",88.39],["2026-02-12",89.23],["2026-02-13",89.49],["2026-02-17",88.21],["2026-02-18",88.04],["2026-02-19",87.67],["2026-02-20",87.88],["2026-02-23",88.99],["2026-02-24",89.73],["2026-02-25",88.99],["2026-02-26",88.86],["2026-02-27",90.0],["2026-03-02",88.71],["2026-03-03",87.76],["2026-03-04",87.17],["2026-03-05",85.41],["2026-03-06",85.76],["2026-03-09",85.97],["2026-03-10",85.74],["2026-03-11",84.6],["2026-03-12",84.26],["2026-03-13",84.75],["2026-03-16",84.96],["2026-03-17",84.69],["2026-03-18",82.64],["2026-03-19",81.99],["2026-03-20",81.32],["2026-03-23",81.18],["2026-03-24",81.11],["2026-03-25",81.53],["2026-03-26",81.14],["2026-03-27",81.79],["2026-03-30",81.88],["2026-03-31",81.96],["2026-04-01",81.5],["2026-04-02",81.91],["2026-04-06",82.67],["2026-04-07",81.28],["2026-04-08",82.8],["2026-04-09",83.43],["2026-04-10",82.37],["2026-04-13",81.53],["2026-04-14",81.45],["2026-04-15",81.04],["2026-04-16",81.42],["2026-04-17",82.45],["2026-04-20",82.37],["2026-04-21",81.85],["2026-04-22",82.09],["2026-04-23",83.47],["2026-04-24",83.22],["2026-04-27",82.33],["2026-04-28",83.09],["2026-04-29",82.93],["2026-04-30",84.28],["2026-05-01",84.14],["2026-05-04",83.52],["2026-05-05",84.05],["2026-05-06",84.23],["2026-05-07",84.0],["2026-05-08",84.19],["2026-05-11",83.37],["2026-05-12",84.44],["2026-05-13",84.7],["2026-05-14",84.98],["2026-05-15",84.66],["2026-05-18",85.92],["2026-05-19",86.08],["2026-05-20",85.5],["2026-05-21",84.65],["2026-05-22",84.79],["2026-05-26",83.63],["2026-05-27",84.56],["2026-05-28",84.41],["2026-05-29",82.93],["2026-06-01",82.02],["2026-06-02",81.84],["2026-06-03",82.16],["2026-06-04",82.03],["2026-06-05",83.47],["2026-06-08",83.08],["2026-06-09",84.09],["2026-06-10",85.46],["2026-06-11",85.25],["2026-06-12",85.84],["2026-06-15",85.5],["2026-06-16",85.6],["2026-06-17",83.7],["2026-06-18",83.26],["2026-06-22",82.17],["2026-06-23",83.69],["2026-06-24",84.44],["2026-06-25",83.96],["2026-06-26",84.69],["2026-06-29",84.37],["2026-06-30",83.08],["2026-07-01",83.33],["2026-07-02",85.0],["2026-07-06",84.08],["2026-07-07",84.85],["2026-07-08",84.41],["2026-07-09",83.22],["2026-07-10",84.13],["2026-07-13",84.58],["2026-07-14",83.41],["2026-07-15",83.47],["2026-07-16",85.81],["2026-07-17",85.2],["2026-07-20",84.84],["2026-07-21",84.03],["2026-07-22",84.37],["2026-07-23",83.22],["2026-07-24",84.12],["2026-07-27",85.38],["2026-07-28",87.04],["2026-07-29",87.32],["2026-07-30",85.46],["2026-07-31",85.06],["2026-08-03",84.85],["2026-08-04",85.35],["2026-08-05",85.32],["2026-08-06",85.12],["2026-08-07",85.12],["2026-08-10",84.95],["2026-08-11",84.69],["2026-08-12",85.08],["2026-08-13",86.0],["2026-08-14",86.08],["2026-08-17",84.69],["2026-08-18",85.56],["2026-08-19",86.52],["2026-08-20",85.33],["2026-08-21",85.99],["2026-08-24",87.44],["2026-08-25",86.51],["2026-08-26",86.28],["2026-08-27",85.11],["2026-08-28",85.42],["2026-08-31",84.98],["2026-09-01",85.27],["2026-09-02",85.52],["2026-09-03",85.25],["2026-09-04",84.59],["2026-09-08",84.02],["2026-09-09",83.05],["2026-09-10",83.11],["2026-09-11",83.39],["2026-09-14",84.42],["2026-09-15",83.72],["2026-09-16",83.35],["2026-09-17",83.49],["2026-09-18",82.82],["2026-09-21",81.91],["2026-09-22",82.71],["2026-09-23",82.45],["2026-09-24",81.71],["2026-09-25",82.07],["2026-09-28",82.29],["2026-09-29",81.84],["2026-09-30",80.59],["2026-10-01",80.33],["2026-10-02",80.53],["2026-10-05",81.04],["2026-10-06",81.8],["2026-10-07",81.7],["2026-10-08",83.42],["2026-10-09",83.43],["2026-10-12",84.41],["2026-10-13",84.19],["2026-10-14",86.06],["2026-10-15",86.68],["2026-10-16",87.62],["2026-10-19",87.21],["2026-10-20",87.75],["2026-10-21",87.11],["2026-10-22",89.99],["2026-10-23",88.26],["2026-10-26",87.96],["2026-10-27",87.15],["2026-10-28",86.84],["2026-10-29",88.18],["2026-10-30",89.42],["2026-11-02",90.83],["2026-11-03",88.95],["2026-11-04",91.94],["2026-11-05",91.25],["2026-11-06",90.08],["2026-11-09",90.89],["2026-11-10",91.03],["2026-11-11",91.45],["2026-11-12",91.06],["2026-11-13",92.35],["2026-11-16",92.6],["2026-11-17",91.46],["2026-11-18",91.18],["2026-11-19",89.86],["2026-11-20",90.46],["2026-11-23",90.38],["2026-11-24",91.88],["2026-11-25",92.3],["2026-11-27",92.68],["2026-11-30",91.21]],"XLRE":[["2025-01-02",40.31],["2025-01-03",40.83],["2025-01-06",40.27],["2025-01-07",39.99],["2025-01-08",40.14],["2025-01-10",39.17],["2025-01-13",39.66],["2025-01-14",40.01],["2025-01-15",40.19],["2025-01-16",41.09],["2025-01-17",41.07],["2025-01-21",41.84],["2025-01-22",41.1],["2025-01-23",41.43],["2025-01-24",41.55],["2025-01-27",41.97],["2025-01-28",41.45],["2025-01-29",40.96],["2025-01-30",41.51],["2025-01-31",41.41],["2025-02-03",41.34],["2025-02-04",41.35],["2025-02-05",42.01],["2025-02-06",42.12],["2025-02-07",41.96],["2025-02-10",42.03],["2025-02-11",42.27],["2025-02-12",41.89],["2025-02-13",42.23],["2025-02-14",42.05],["2025-02-18",42.22],["2025-02-19",42.3],["2025-02-20",42.58],["2025-02-21",42.23],["2025-02-24",42.39],["2025-02-25",42.89],["2025-02-26",42.66],["2025-02-27",42.84],["2025-02-28",43.16],["2025-03-03",43.52],["2025-03-04",42.99],["2025-03-05",43.41],["2025-03-06",42.22],["2025-03-07",42.47],["2025-03-10",42.08],["2025-03-11",41.62],["2025-03-12",41.47],["2025-03-13",40.67],["2025-03-14",41.45],["2025-03-17",42.16],["2025-03-18",41.92],["2025-03-19",41.96],["2025-03-20",41.93],["2025-03-21",41.5],["2025-03-24",41.81],["2025-03-25",41.33],["2025-03-26",41.53],["2025-03-27",41.44],["2025-03-28",41.43],["2025-03-31",41.86],["2025-04-01",41.9],["2025-04-02",42.09],["2025-04-03",40.84],["2025-04-04",38.96],["2025-04-07",38.03],["2025-04-08",37.1],["2025-04-09",39.2],["2025-04-10",38.4],["2025-04-11",38.91],["2025-04-14",39.77],["2025-04-15",39.87],["2025-04-16",39.81],["2025-04-17",40.46],["2025-04-21",39.6],["2025-04-22",40.43],["2025-04-23",40.46],["2025-04-24",40.59],["2025-04-25",40.54],["2025-04-28",40.8],["2025-04-29",41.11],["2025-04-30",41.3],["2025-05-01",41.41],["2025-05-02",41.92],["2025-05-05",41.88],["2025-05-06",41.58],["2025-05-07",41.57],["2025-05-08",41.35],["2025-05-09",41.62],["2025-05-12",41.64],["2025-05-13",41.08],["2025-05-14",40.74],["2025-05-15",41.5],["2025-05-16",42.01],["2025-05-19",42.11],["2025-05-20",41.87],["2025-05-21",40.78],["2025-05-22",40.63],["2025-05-23",40.64],["2025-05-27",41.32],["2025-05-28",41.3],["2025-05-29",41.7],["2025-05-30",41.74],["2025-06-02",41.8],["2025-06-03",41.64],["2025-06-04",41.77],["2025-06-05",41.76],["2025-06-06",41.88],["2025-06-09",41.86],["2025-06-10",42.22],["2025-06-11",41.99],["2025-06-12",42.24],["2025-06-13",41.88],["2025-06-16",41.93],["2025-06-17",41.76],["2025-06-18",41.85],["2025-06-20",41.82],["2025-06-23",42.07],["2025-06-24",42.26],["2025-06-25",41.23],["2025-06-26",40.96],["2025-06-27",41.12],["2025-06-30",41.44],["2025-07-01",41.71],["2025-07-02",41.77],["2025-07-03",41.8],["2025-07-07",41.48],["2025-07-08",41.41],["2025-07-09",41.41],["2025-07-10",41.61],["2025-07-11",41.57],["2025-07-14",41.86],["2025-07-15",41.3],["2025-07-16",41.75],["2025-07-17",41.72],["2025-07-18",41.84],["2025-07-21",42.01],["2025-07-22",42.73],["2025-07-23",42.84],["2025-07-24",42.79],["2025-07-25",42.79],["2025-07-28",42.05],["2025-07-29",42.76],["2025-07-30",42.16],["2025-07-31",41.42],["2025-08-01",41.3],["2025-08-04",41.65],["2025-08-05",41.75],["2025-08-06",41.43],["2025-08-07",41.59],["2025-08-08",41.25],["2025-08-11",41.01],["2025-08-12",41.07],["2025-08-13",41.36],["2025-08-14",41.05],["2025-08-15",41.33],["2025-08-18",40.93],["2025-08-19",41.68],["2025-08-20",41.84],["2025-08-21",41.68],["2025-08-22",42.35],["2025-08-25",42.12],["2025-08-26",42.0],["2025-08-27",42.18],["2025-08-28",42.07],["2025-08-29",42.31],["2025-09-02",41.58],["2025-09-03",41.5],["2025-09-04",41.76],["2025-09-05",42.18],["2025-09-08",41.89],["2025-09-09",41.88],["2025-09-10",41.86],["2025-09-11",42.53],["2025-09-12",42.35],["2025-09-15",42.29],["2025-09-16",42.05],["2025-09-17",42.03],["2025-09-18",42.05],["2025-09-19",41.86],["2025-09-22",41.67],["2025-09-23",42.0],["2025-09-24",41.56],["2025-09-25",41.46],["2025-09-26",41.9],["2025-09-29",41.96],["2025-09-30",42.14],["2025-10-01",42.14],["2025-10-02",41.91],["2025-10-03",42.07],["2025-10-06",41.64],["2025-10-07",41.53],["2025-10-08",41.31],["2025-10-09",41.14],["2025-10-10",40.69],["2025-10-13",40.88],["2025-10-14",41.3],["2025-10-15",41.91],["2025-10-16",41.77],["2025-10-17",42.04],["2025-10-20",42.48],["2025-10-21",42.34],["2025-10-22",42.54],["2025-10-23",42.5],["2025-10-24",42.65],["2025-10-27",42.74],["2025-10-28",41.79],["2025-10-29",40.65],["2025-10-30",40.88],["2025-10-31",40.89],["2025-11-03",40.83],["2025-11-04",40.95],["2025-11-05",40.92],["2025-11-06",40.72],["2025-11-07",41.27],["2025-11-10",41.23],["2025-11-11",41.7],["2025-11-12",41.38],["2025-11-13",40.84],["2025-11-14",40.95],["2025-11-17",40.68],["2025-11-18",40.82],["2025-11-19",40.52],["2025-11-20",40.37],["2025-11-21",40.91],["2025-11-24",40.95],["2025-11-25",41.28],["2025-11-26",41.47],["2025-11-28",41.65],["2025-12-01",41.1],["2025-12-02",41.0],["2025-12-03",41.09],["2025-12-04",41.01],["2025-12-05",40.99],["2025-12-08",40.74],["2025-12-09",40.5],["2025-12-10",40.58],["2025-12-11",40.79],["2025-12-12",40.75],["2025-12-15",40.91],["2025-12-16",40.55],["2025-12-17",40.73],["2025-12-18",40.49],["2025-12-19",40.32],["2025-12-22",40.19],["2025-12-23",40.18],["2025-12-24",40.45],["2025-12-26",40.52],["2025-12-29",40.64],["2025-12-30",40.72],["2025-12-31",40.36],["2026-01-02",40.38],["2026-01-05",40.43],["2026-01-06",40.71],["2026-01-07",40.13],["2026-01-08",40.45],["2026-01-09",40.51],["2026-01-12",40.62],["2026-01-13",40.93],["2026-01-14",41.39],["2026-01-15",41.71],["2026-01-16",42.22],["2026-01-20",41.4],["2026-01-21",41.56],["2026-01-22",41.14],["2026-01-23",41.26],["2026-01-26",41.23],["2026-01-27",41.26],["2026-01-28",40.84],["2026-01-29",41.37],["2026-01-30",41.42],["2026-02-02",40.97],["2026-02-03",40.81],["2026-02-04",41.47],["2026-02-05",41.24],["2026-02-06",41.98],["2026-02-09",42.25],["2026-02-10",42.84],["2026-02-11",42.8],["2026-02-12",42.88],["2026-02-13",43.49],["2026-02-17",43.95],["2026-02-18",43.34],["2026-02-19",43.2],["2026-02-20",43.55],["2026-02-23",43.62],["2026-02-24",43.73],["2026-02-25",43.44],["2026-02-26",43.64],["2026-02-27",43.84],["2026-03-02",43.93],["2026-03-03",43.69],["2026-03-04",43.77],["2026-03-05",43.34],["2026-03-06",42.89],["2026-03-09",42.99],["2026-03-10",42.91],["2026-03-11",42.41],["2026-03-12",42.14],["2026-03-13",42.26],["2026-03-16",42.58],["2026-03-17",42.71],["2026-03-18",42.01],["2026-03-19",41.91],["2026-03-20",40.62],["2026-03-23",40.62],["2026-03-24",40.3],["2026-03-25",40.28],["2026-03-26",40.29],["2026-03-27",40.01],["2026-03-30",40.21],["2026-03-31",40.85],["2026-04-01",40.96],["2026-04-02",41.63],["2026-04-06",41.75],["2026-04-07",41.72],["2026-04-08",42.44],["2026-04-09",42.74],["2026-04-10",42.81],["2026-04-13",43.03],["2026-04-14",43.44],["2026-04-15",43.41],["2026-04-16",43.81],["2026-04-17",44.5],["2026-04-20",44.65],["2026-04-21",43.77],["2026-04-22",43.46],["2026-04-23",43.97],["2026-04-24",43.82],["2026-04-27",43.48],["2026-04-28",43.92],["2026-04-29",43.65],["2026-04-30",44.41],["2026-05-01",44.31],["2026-05-04",44.08],["2026-05-05",44.17],["2026-05-06",44.75],["2026-05-07",44.39],["2026-05-08",44.43],["2026-05-11",44.59],["2026-05-12",44.6],["2026-05-13",44.21],["2026-05-14",43.91],["2026-05-15",43.22],["2026-05-18",43.74],["2026-05-19",43.94],["2026-05-20",44.43],["2026-05-21",44.5],["2026-05-22",44.56],["2026-05-26",44.73],["2026-05-27",44.61],["2026-05-28",44.41],["2026-05-29",43.99],["2026-06-01",43.29],["2026-06-02",43.47],["2026-06-03",43.5],["2026-06-04",44.41],["2026-06-05",44.72],["2026-06-08",44.03],["2026-06-09",44.98],["2026-06-10",44.99],["2026-06-11",44.91],["2026-06-12",45.34],["2026-06-15",44.99],["2026-06-16",45.09],["2026-06-17",43.97],["2026-06-18",43.84],["2026-06-22",44.02],["2026-06-23",44.63],["2026-06-24",44.5],["2026-06-25",44.59],["2026-06-26",45.21],["2026-06-29",44.92],["2026-06-30",44.02],["2026-07-01",44.18],["2026-07-02",44.69],["2026-07-06",44.28],["2026-07-07",44.9],["2026-07-08",44.15],["2026-07-09",44.22],["2026-07-10",44.45],["2026-07-13",44.69],["2026-07-14",44.48],["2026-07-15",44.55],["2026-07-16",45.46],["2026-07-17",45.43],["2026-07-20",45.23],["2026-07-21",45.2],["2026-07-22",45.0],["2026-07-23",44.94],["2026-07-24",45.94],["2026-07-27",45.77],["2026-07-28",46.0],["2026-07-29",45.95],["2026-07-30",45.29],["2026-07-31",45.05],["2026-08-03",45.17],["2026-08-04",45.15],["2026-08-05",45.2],["2026-08-06",44.8],["2026-08-07",44.98],["2026-08-10",44.41],["2026-08-11",44.06],["2026-08-12",44.48],["2026-08-13",45.12],["2026-08-14",45.25],["2026-08-17",44.82],["2026-08-18",44.63],["2026-08-19",45.0],["2026-08-20",45.09],["2026-08-21",45.06],["2026-08-24",45.35],["2026-08-25",45.35],["2026-08-26",45.09],["2026-08-27",44.65],["2026-08-28",44.46],["2026-08-31",44.11],["2026-09-01",44.05],["2026-09-02",43.74],["2026-09-03",44.25],["2026-09-04",43.92],["2026-09-08",43.89],["2026-09-09",43.42],["2026-09-10",43.03],["2026-09-11",43.41],["2026-09-14",43.13],["2026-09-15",43.07],["2026-09-16",42.8],["2026-09-17",42.94],["2026-09-18",42.51],["2026-09-21",42.58],["2026-09-22",42.5],["2026-09-23",41.86],["2026-09-24",41.66],["2026-09-25",41.55],["2026-09-28",41.35],["2026-09-29",41.36],["2026-09-30",40.91],["2026-10-01",40.68],["2026-10-02",40.81],["2026-10-05",40.67],["2026-10-06",41.1],["2026-10-07",40.57],["2026-10-08",40.85],["2026-10-09",41.61],["2026-10-12",41.92],["2026-10-13",41.83],["2026-10-14",41.49],["2026-10-15",41.99],["2026-10-16",42.16],["2026-10-19",41.67],["2026-10-20",42.38],["2026-10-21",42.06],["2026-10-22",42.52],["2026-10-23",42.57],["2026-10-26",42.8],["2026-10-27",42.44],["2026-10-28",42.13],["2026-10-29",43.06],["2026-10-30",43.17],["2026-11-02",43.64],["2026-11-03",43.67],["2026-11-04",45.12],["2026-11-05",44.3],["2026-11-06",44.0],["2026-11-09",44.64],["2026-11-10",44.58],["2026-11-11",44.59],["2026-11-12",44.36],["2026-11-13",44.37],["2026-11-16",44.25],["2026-11-17",43.59],["2026-11-18",43.62],["2026-11-19",42.88],["2026-11-20",42.46],["2026-11-23",42.9],["2026-11-24",43.46],["2026-11-25",43.86],["2026-11-27",44.14],["2026-11-30",43.69]],"XLU":[["2025-01-02",38.125],["2025-01-03",38.54],["2025-01-06",38.13],["2025-01-07",38.025],["2025-01-08",38.01],["2025-01-10",37.805],["2025-01-13",37.35],["2025-01-14",37.84],["2025-01-15",38.385],["2025-01-16",39.38],["2025-01-17",39.41],["2025-01-21",40.03],["2025-01-22",39.145],["2025-01-23",39.34],["2025-01-24",39.75],["2025-01-27",38.83],["2025-01-28",38.28],["2025-01-29",38.36],["2025-01-30",39.185],["2025-01-31",38.94],["2025-02-03",39.15],["2025-02-04",38.785],["2025-02-05",39.19],["2025-02-06",39.16],["2025-02-07",39.07],["2025-02-10",39.505],["2025-02-11",39.705],["2025-02-12",39.635],["2025-02-13",39.705],["2025-02-14",39.535],["2025-02-18",39.935],["2025-02-19",40.125],["2025-02-20",40.135],["2025-02-21",40.13],["2025-02-24",39.945],["2025-02-25",39.73],["2025-02-26",39.885],["2025-02-27",39.01],["2025-02-28",39.595],["2025-03-03",39.68],["2025-03-04",39.02],["2025-03-05",38.735],["2025-03-06",37.955],["2025-03-07",38.645],["2025-03-10",39.075],["2025-03-11",38.71],["2025-03-12",38.575],["2025-03-13",38.695],["2025-03-14",39.42],["2025-03-17",39.595],["2025-03-18",39.335],["2025-03-19",39.455],["2025-03-20",39.625],["2025-03-21",39.355],["2025-03-24",39.075],["2025-03-25",38.45],["2025-03-26",38.72],["2025-03-27",38.7],["2025-03-28",39.005],["2025-03-31",39.43],["2025-04-01",39.535],["2025-04-02",39.7],["2025-04-03",39.47],["2025-04-04",37.265],["2025-04-07",36.73],["2025-04-08",36.545],["2025-04-09",37.94],["2025-04-10",37.725],["2025-04-11",38.165],["2025-04-14",38.845],["2025-04-15",38.85],["2025-04-16",38.49],["2025-04-17",38.885],["2025-04-21",37.955],["2025-04-22",38.995],["2025-04-23",39.14],["2025-04-24",39.225],["2025-04-25",39.085],["2025-04-28",39.35],["2025-04-29",39.635],["2025-04-30",39.435],["2025-05-01",39.575],["2025-05-02",39.87],["2025-05-05",39.77],["2025-05-06",40.24],["2025-05-07",40.355],["2025-05-08",40.03],["2025-05-09",40.11],["2025-05-12",39.865],["2025-05-13",39.82],["2025-05-14",39.65],["2025-05-15",40.515],["2025-05-16",41.095],["2025-05-19",41.27],["2025-05-20",41.395],["2025-05-21",40.615],["2025-05-22",40.055],["2025-05-23",40.51],["2025-05-27",40.85],["2025-05-28",40.26],["2025-05-29",40.55],["2025-05-30",40.97],["2025-06-02",41.105],["2025-06-03",41.195],["2025-06-04",40.49],["2025-06-05",40.43],["2025-06-06",40.585],["2025-06-09",40.335],["2025-06-10",40.435],["2025-06-11",40.455],["2025-06-12",40.95],["2025-06-13",40.715],["2025-06-16",40.515],["2025-06-17",40.19],["2025-06-18",40.29],["2025-06-20",40.385],["2025-06-23",40.615],["2025-06-24",40.775],["2025-06-25",40.235],["2025-06-26",40.585],["2025-06-27",40.66],["2025-06-30",40.815],["2025-07-01",40.975],["2025-07-02",40.615],["2025-07-03",40.915],["2025-07-07",40.995],["2025-07-08",40.565],["2025-07-09",40.95],["2025-07-10",41.28],["2025-07-11",41.22],["2025-07-14",41.38],["2025-07-15",40.995],["2025-07-16",41.02],["2025-07-17",41.18],["2025-07-18",41.87],["2025-07-21",42.005],["2025-07-22",42.52],["2025-07-23",42.21],["2025-07-24",42.145],["2025-07-25",42.255],["2025-07-28",41.81],["2025-07-29",42.3],["2025-07-30",42.6],["2025-07-31",42.845],["2025-08-01",42.905],["2025-08-04",43.655],["2025-08-05",43.19],["2025-08-06",42.81],["2025-08-07",43.275],["2025-08-08",43.085],["2025-08-11",42.955],["2025-08-12",43.13],["2025-08-13",43.23],["2025-08-14",42.925],["2025-08-15",42.805],["2025-08-18",42.62],["2025-08-19",43.05],["2025-08-20",43.085],["2025-08-21",42.795],["2025-08-22",43.03],["2025-08-25",42.53],["2025-08-26",42.615],["2025-08-27",42.645],["2025-08-28",42.32],["2025-08-29",42.175],["2025-09-02",42.01],["2025-09-03",41.925],["2025-09-04",41.86],["2025-09-05",41.74],["2025-09-08",41.3],["2025-09-09",41.6],["2025-09-10",42.315],["2025-09-11",42.51],["2025-09-12",42.755],["2025-09-15",42.85],["2025-09-16",42.07],["2025-09-17",42.185],["2025-09-18",42.205],["2025-09-19",42.475],["2025-09-22",42.595],["2025-09-23",42.825],["2025-09-24",43.125],["2025-09-25",42.72],["2025-09-26",43.4],["2025-09-29",43.53],["2025-09-30",43.61],["2025-10-01",44.03],["2025-10-02",43.95],["2025-10-03",44.455],["2025-10-06",44.885],["2025-10-07",45.085],["2025-10-08",45.395],["2025-10-09",45.29],["2025-10-10",45.105],["2025-10-13",45.43],["2025-10-14",45.845],["2025-10-15",46.44],["2025-10-16",45.965],["2025-10-17",45.785],["2025-10-20",45.765],["2025-10-21",45.3],["2025-10-22",45.195],["2025-10-23",45.155],["2025-10-24",45.695],["2025-10-27",45.815],["2025-10-28",45.06],["2025-10-29",45.065],["2025-10-30",44.865],["2025-10-31",44.54],["2025-11-03",44.58],["2025-11-04",44.41],["2025-11-05",44.42],["2025-11-06",44.24],["2025-11-07",44.855],["2025-11-10",44.825],["2025-11-11",44.855],["2025-11-12",44.96],["2025-11-13",44.345],["2025-11-14",44.39],["2025-11-17",44.785],["2025-11-18",44.605],["2025-11-19",44.24],["2025-11-20",44.02],["2025-11-21",44.075],["2025-11-24",44.56],["2025-11-25",44.405],["2025-11-26",44.99],["2025-11-28",45.305],["2025-12-01",44.27],["2025-12-02",43.945],["2025-12-03",43.805],["2025-12-04",43.71],["2025-12-05",43.28],["2025-12-08",42.73],["2025-12-09",42.75],["2025-12-10",42.72],["2025-12-11",43.05],["2025-12-12",42.84],["2025-12-15",43.22],["2025-12-16",43.05],["2025-12-17",42.75],["2025-12-18",43.2],["2025-12-19",42.62],["2025-12-22",42.47],["2025-12-23",42.59],["2025-12-24",42.82],["2025-12-26",42.79],["2025-12-29",42.87],["2025-12-30",42.96],["2025-12-31",42.7],["2026-01-02",43.2],["2026-01-05",42.69],["2026-01-06",42.89],["2026-01-07",41.85],["2026-01-08",41.99],["2026-01-09",42.5],["2026-01-12",42.59],["2026-01-13",42.85],["2026-01-14",43.18],["2026-01-15",43.62],["2026-01-16",43.4],["2026-01-20",42.94],["2026-01-21",43.03],["2026-01-22",42.73],["2026-01-23",42.55],["2026-01-26",42.89],["2026-01-27",43.41],["2026-01-28",43.32],["2026-01-29",43.33],["2026-01-30",43.26],["2026-02-02",42.61],["2026-02-03",43.26],["2026-02-04",43.08],["2026-02-05",43.11],["2026-02-06",43.35],["2026-02-09",43.48],["2026-02-10",44.21],["2026-02-11",44.59],["2026-02-12",45.26],["2026-02-13",46.51],["2026-02-17",46.4],["2026-02-18",45.6],["2026-02-19",46.12],["2026-02-20",46.34],["2026-02-23",46.69],["2026-02-24",47.19],["2026-02-25",47.35],["2026-02-26",47.16],["2026-02-27",47.73],["2026-03-02",47.37],["2026-03-03",47.08],["2026-03-04",47.27],["2026-03-05",46.91],["2026-03-06",46.73],["2026-03-09",46.84],["2026-03-10",46.57],["2026-03-11",46.19],["2026-03-12",46.51],["2026-03-13",46.96],["2026-03-16",47.25],["2026-03-17",47.13],["2026-03-18",46.74],["2026-03-19",46.54],["2026-03-20",44.65],["2026-03-23",44.77],["2026-03-24",45.11],["2026-03-25",45.25],["2026-03-26",45.33],["2026-03-27",45.61],["2026-03-30",45.92],["2026-03-31",45.88],["2026-04-01",46.1],["2026-04-02",46.34],["2026-04-06",46.16],["2026-04-07",46.29],["2026-04-08",46.77],["2026-04-09",47.14],["2026-04-10",46.96],["2026-04-13",46.38],["2026-04-14",46.47],["2026-04-15",46.02],["2026-04-16",46.34],["2026-04-17",46.15],["2026-04-20",45.73],["2026-04-21",44.94],["2026-04-22",44.85],["2026-04-23",46.11],["2026-04-24",46.18],["2026-04-27",46.18],["2026-04-28",46.25],["2026-04-29",45.68],["2026-04-30",46.84],["2026-05-01",46.53],["2026-05-04",46.39],["2026-05-05",46.39],["2026-05-06",45.7],["2026-05-07",45.11],["2026-05-08",44.72],["2026-05-11",45.16],["2026-05-12",45.22],["2026-05-13",44.66],["2026-05-14",44.91],["2026-05-15",43.88],["2026-05-18",43.92],["2026-05-19",44.36],["2026-05-20",44.53],["2026-05-21",44.98],["2026-05-22",45.35],["2026-05-26",45.35],["2026-05-27",45.14],["2026-05-28",44.62],["2026-05-29",44.42],["2026-06-01",43.08],["2026-06-02",43.9],["2026-06-03",43.7],["2026-06-04",43.96],["2026-06-05",44.36],["2026-06-08",43.5],["2026-06-09",43.99],["2026-06-10",44.01],["2026-06-11",44.03],["2026-06-12",44.53],["2026-06-15",44.76],["2026-06-16",45.07],["2026-06-17",44.48],["2026-06-18",44.76],["2026-06-22",44.71],["2026-06-23",45.09],["2026-06-24",45.56],["2026-06-25",45.87],["2026-06-26",46.17],["2026-06-29",46.02],["2026-06-30",45.34],["2026-07-01",44.76],["2026-07-02",45.76],["2026-07-06",45.29],["2026-07-07",45.69],["2026-07-08",45.36],["2026-07-09",45.12],["2026-07-10",45.39],["2026-07-13",45.7],["2026-07-14",45.68],["2026-07-15",45.23],["2026-07-16",45.48],["2026-07-17",45.15],["2026-07-20",44.93],["2026-07-21",44.92],["2026-07-22",45.94],["2026-07-23",46.18],["2026-07-24",46.28],["2026-07-27",45.66],["2026-07-28",45.52],["2026-07-29",44.9],["2026-07-30",44.65],["2026-07-31",44.34],["2026-08-03",44.38],["2026-08-04",44.09],["2026-08-05",43.65],["2026-08-06",43.39],["2026-08-07",43.61],["2026-08-10",43.14],["2026-08-11",43.62],["2026-08-12",43.85],["2026-08-13",44.02],["2026-08-14",44.3],["2026-08-17",44.18],["2026-08-18",44.02],["2026-08-19",44.03],["2026-08-20",43.77],["2026-08-21",42.76],["2026-08-24",43.21],["2026-08-25",43.3],["2026-08-26",43.5],["2026-08-27",43.16],["2026-08-28",42.71],["2026-08-31",42.21],["2026-09-01",42.57],["2026-09-02",42.67],["2026-09-03",43.02],["2026-09-04",43.05],["2026-09-08",43.45],["2026-09-09",42.95],["2026-09-10",42.54],["2026-09-11",42.38],["2026-09-14",41.81],["2026-09-15",41.32],["2026-09-16",41.33],["2026-09-17",41.68],["2026-09-18",41.09],["2026-09-21",40.64],["2026-09-22",40.52],["2026-09-23",39.77],["2026-09-24",39.37],["2026-09-25",39.53],["2026-09-28",39.26],["2026-09-29",39.72],["2026-09-30",39.43],["2026-10-01",39.68],["2026-10-02",39.83],["2026-10-05",39.97],["2026-10-06",41.16],["2026-10-07",41.15],["2026-10-08",41.07],["2026-10-09",41.41],["2026-10-12",41.63],["2026-10-13",41.87],["2026-10-14",41.72],["2026-10-15",41.65],["2026-10-16",42.21],["2026-10-19",41.36],["2026-10-20",41.88],["2026-10-21",42.0],["2026-10-22",42.87],["2026-10-23",42.56],["2026-10-26",42.55],["2026-10-27",42.85],["2026-10-28",42.49],["2026-10-29",43.14],["2026-10-30",43.43],["2026-11-02",43.67],["2026-11-03",43.42],["2026-11-04",43.61],["2026-11-05",43.3],["2026-11-06",43.13],["2026-11-09",43.79],["2026-11-10",43.73],["2026-11-11",43.82],["2026-11-12",43.81],["2026-11-13",44.04],["2026-11-16",44.12],["2026-11-17",43.42],["2026-11-18",43.55],["2026-11-19",43.01],["2026-11-20",42.69],["2026-11-23",43.32],["2026-11-24",43.4],["2026-11-25",43.61],["2026-11-27",43.73],["2026-11-30",43.56]],"XLV":[["2025-01-02",137.58],["2025-01-03",138.95],["2025-01-06",138.97],["2025-01-07",139.77],["2025-01-08",140.43],["2025-01-10",139.64],["2025-01-13",141.46],["2025-01-14",140.11],["2025-01-15",140.52],["2025-01-16",141.16],["2025-01-17",140.21],["2025-01-21",142.51],["2025-01-22",142.15],["2025-01-23",144.06],["2025-01-24",144.33],["2025-01-27",147.55],["2025-01-28",146.51],["2025-01-29",145.69],["2025-01-30",147.37],["2025-01-31",146.83],["2025-02-03",147.49],["2025-02-04",147.0],["2025-02-05",148.53],["2025-02-06",147.14],["2025-02-07",146.43],["2025-02-10",146.32],["2025-02-11",146.03],["2025-02-12",145.82],["2025-02-13",146.4],["2025-02-14",144.81],["2025-02-18",144.54],["2025-02-19",146.37],["2025-02-20",147.2],["2025-02-21",146.47],["2025-02-24",147.63],["2025-02-25",148.86],["2025-02-26",147.86],["2025-02-27",147.27],["2025-02-28",149.01],["2025-03-03",149.59],["2025-03-04",148.23],["2025-03-05",149.65],["2025-03-06",149.27],["2025-03-07",149.24],["2025-03-10",147.79],["2025-03-11",146.03],["2025-03-12",144.54],["2025-03-13",143.83],["2025-03-14",144.96],["2025-03-17",146.71],["2025-03-18",146.89],["2025-03-19",146.91],["2025-03-20",147.05],["2025-03-21",146.54],["2025-03-24",147.09],["2025-03-25",145.27],["2025-03-26",144.68],["2025-03-27",144.98],["2025-03-28",144.58],["2025-03-31",145.94],["2025-04-01",143.36],["2025-04-02",144.23],["2025-04-03",143.21],["2025-04-04",135.33],["2025-04-07",134.58],["2025-04-08",133.11],["2025-04-09",138.71],["2025-04-10",134.96],["2025-04-11",136.9],["2025-04-14",138.57],["2025-04-15",137.69],["2025-04-16",136.33],["2025-04-17",135.45],["2025-04-21",132.56],["2025-04-22",134.96],["2025-04-23",135.63],["2025-04-24",137.38],["2025-04-25",138.06],["2025-04-28",138.58],["2025-04-29",139.27],["2025-04-30",140.41],["2025-05-01",136.55],["2025-05-02",138.48],["2025-05-05",138.09],["2025-05-06",134.23],["2025-05-07",135.31],["2025-05-08",134.14],["2025-05-09",132.68],["2025-05-12",135.96],["2025-05-13",131.84],["2025-05-14",128.83],["2025-05-15",130.53],["2025-05-16",133.11],["2025-05-19",134.39],["2025-05-20",134.77],["2025-05-21",131.52],["2025-05-22",130.55],["2025-05-23",130.31],["2025-05-27",132.2],["2025-05-28",131.42],["2025-05-29",132.38],["2025-05-30",132.66],["2025-06-02",132.76],["2025-06-03",133.03],["2025-06-04",133.29],["2025-06-05",133.18],["2025-06-06",134.38],["2025-06-09",134.17],["2025-06-10",135.69],["2025-06-11",135.74],["2025-06-12",136.84],["2025-06-13",136.12],["2025-06-16",135.73],["2025-06-17",133.48],["2025-06-18",133.25],["2025-06-20",132.62],["2025-06-23",132.14],["2025-06-24",133.74],["2025-06-25",133.89],["2025-06-26",134.19],["2025-06-27",133.95],["2025-06-30",134.77],["2025-07-01",136.7],["2025-07-02",135.37],["2025-07-03",135.51],["2025-07-07",134.37],["2025-07-08",134.96],["2025-07-09",135.49],["2025-07-10",136.36],["2025-07-11",135.13],["2025-07-14",135.03],["2025-07-15",132.57],["2025-07-16",134.21],["2025-07-17",132.7],["2025-07-18",131.85],["2025-07-21",131.09],["2025-07-22",133.52],["2025-07-23",136.3],["2025-07-24",135.7],["2025-07-25",136.47],["2025-07-28",135.28],["2025-07-29",134.41],["2025-07-30",134.19],["2025-07-31",130.4],["2025-08-01",131.15],["2025-08-04",133.01],["2025-08-05",132.52],["2025-08-06",130.51],["2025-08-07",129.01],["2025-08-08",130.17],["2025-08-11",130.3],["2025-08-12",131.17],["2025-08-13",133.28],["2025-08-14",133.92],["2025-08-15",136.21],["2025-08-18",135.89],["2025-08-19",136.74],["2025-08-20",137.5],["2025-08-21",137.06],["2025-08-22",138.18],["2025-08-25",136.19],["2025-08-26",137.04],["2025-08-27",136.96],["2025-08-28",136.43],["2025-08-29",137.44],["2025-09-02",137.5],["2025-09-03",136.93],["2025-09-04",137.44],["2025-09-05",137.91],["2025-09-08",137.81],["2025-09-09",138.59],["2025-09-10",137.34],["2025-09-11",139.66],["2025-09-12",138.12],["2025-09-15",136.92],["2025-09-16",136.92],["2025-09-17",137.24],["2025-09-18",137.48],["2025-09-19",137.24],["2025-09-22",136.61],["2025-09-23",136.95],["2025-09-24",136.41],["2025-09-25",134.16],["2025-09-26",135.51],["2025-09-29",135.9],["2025-09-30",139.19],["2025-10-01",143.39],["2025-10-02",143.16],["2025-10-03",144.81],["2025-10-06",144.1],["2025-10-07",144.24],["2025-10-08",144.48],["2025-10-09",144.23],["2025-10-10",142.11],["2025-10-13",141.94],["2025-10-14",142.33],["2025-10-15",142.56],["2025-10-16",142.33],["2025-10-17",143.24],["2025-10-20",144.76],["2025-10-21",145.08],["2025-10-22",145.98],["2025-10-23",146.04],["2025-10-24",146.04],["2025-10-27",146.37],["2025-10-28",145.42],["2025-10-29",144.03],["2025-10-30",144.33],["2025-10-31",144.24],["2025-11-03",144.43],["2025-11-04",145.02],["2025-11-05",145.65],["2025-11-06",145.93],["2025-11-07",146.13],["2025-11-10",147.28],["2025-11-11",150.72],["2025-11-12",152.79],["2025-11-13",152.77],["2025-11-14",151.87],["2025-11-17",151.74],["2025-11-18",152.57],["2025-11-19",152.32],["2025-11-20",151.39],["2025-11-21",154.67],["2025-11-24",155.23],["2025-11-25",158.76],["2025-11-26",158.38],["2025-11-28",157.54],["2025-12-01",155.35],["2025-12-02",154.34],["2025-12-03",155.08],["2025-12-04",153.92],["2025-12-05",153.26],["2025-12-08",151.47],["2025-12-09",149.97],["2025-12-10",152.13],["2025-12-11",153.58],["2025-12-12",154.07],["2025-12-15",156.11],["2025-12-16",154.07],["2025-12-17",153.78],["2025-12-18",153.89],["2025-12-19",154.94],["2025-12-22",155.3],["2025-12-23",155.0],["2025-12-24",155.76],["2025-12-26",156.04],["2025-12-29",155.81],["2025-12-30",155.7],["2025-12-31",154.81],["2026-01-02",155.52],["2026-01-05",155.04],["2026-01-06",158.07],["2026-01-07",159.65],["2026-01-08",158.14],["2026-01-09",157.28],["2026-01-12",157.37],["2026-01-13",156.73],["2026-01-14",157.86],["2026-01-15",157.0],["2026-01-16",155.76],["2026-01-20",155.41],["2026-01-21",158.25],["2026-01-22",158.32],["2026-01-23",157.47],["2026-01-26",158.1],["2026-01-27",155.47],["2026-01-28",154.28],["2026-01-29",153.82],["2026-01-30",154.78],["2026-02-02",155.68],["2026-02-03",154.07],["2026-02-04",156.02],["2026-02-05",154.85],["2026-02-06",157.65],["2026-02-09",156.31],["2026-02-10",155.32],["2026-02-11",156.23],["2026-02-12",156.02],["2026-02-13",157.67],["2026-02-17",157.41],["2026-02-18",157.65],["2026-02-19",157.26],["2026-02-20",156.82],["2026-02-23",158.57],["2026-02-24",157.85],["2026-02-25",157.81],["2026-02-26",157.43],["2026-02-27",160.2],["2026-03-02",158.55],["2026-03-03",156.78],["2026-03-04",157.04],["2026-03-05",153.93],["2026-03-06",152.71],["2026-03-09",154.27],["2026-03-10",153.21],["2026-03-11",152.87],["2026-03-12",150.16],["2026-03-13",149.83],["2026-03-16",150.97],["2026-03-17",149.64],["2026-03-18",147.17],["2026-03-19",146.62],["2026-03-20",145.39],["2026-03-23",144.76],["2026-03-24",144.81],["2026-03-25",146.27],["2026-03-26",145.74],["2026-03-27",143.24],["2026-03-30",143.83],["2026-03-31",146.58],["2026-04-01",147.81],["2026-04-02",146.83],["2026-04-06",146.27],["2026-04-07",146.6],["2026-04-08",149.63],["2026-04-09",149.31],["2026-04-10",147.35],["2026-04-13",147.97],["2026-04-14",148.79],["2026-04-15",147.78],["2026-04-16",146.61],["2026-04-17",148.76],["2026-04-20",147.43],["2026-04-21",145.92],["2026-04-22",146.35],["2026-04-23",146.21],["2026-04-24",144.18],["2026-04-27",143.45],["2026-04-28",143.82],["2026-04-29",142.83],["2026-04-30",145.91],["2026-05-01",145.2],["2026-05-04",144.77],["2026-05-05",145.31],["2026-05-06",145.38],["2026-05-07",144.75],["2026-05-08",143.52],["2026-05-11",143.03],["2026-05-12",145.81],["2026-05-13",146.72],["2026-05-14",146.63],["2026-05-15",145.11],["2026-05-18",145.72],["2026-05-19",147.32],["2026-05-20",147.14],["2026-05-21",148.12],["2026-05-22",149.89],["2026-05-26",148.54],["2026-05-27",148.8],["2026-05-28",150.87],["2026-05-29",149.54],["2026-06-01",147.83],["2026-06-02",146.37],["2026-06-03",147.52],["2026-06-04",152.03],["2026-06-05",153.0],["2026-06-08",152.64],["2026-06-09",154.56],["2026-06-10",152.87],["2026-06-11",154.06],["2026-06-12",153.81],["2026-06-15",152.94],["2026-06-16",152.93],["2026-06-17",150.68],["2026-06-18",149.4],["2026-06-22",150.08],["2026-06-23",152.14],["2026-06-24",153.36],["2026-06-25",155.72],["2026-06-26",160.32],["2026-06-29",160.74],["2026-06-30",158.67],["2026-07-01",159.57],["2026-07-02",163.77],["2026-07-06",162.07],["2026-07-07",164.5],["2026-07-08",162.3],["2026-07-09",162.16],["2026-07-10",160.88],["2026-07-13",161.38],["2026-07-14",158.28],["2026-07-15",158.33],["2026-07-16",161.81],["2026-07-17",161.1],["2026-07-20",159.3],["2026-07-21",160.26],["2026-07-22",159.38],["2026-07-23",161.41],["2026-07-24",162.56],["2026-07-27",163.43],["2026-07-28",167.27],["2026-07-29",166.27],["2026-07-30",163.49],["2026-07-31",162.55],["2026-08-03",162.25],["2026-08-04",162.09],["2026-08-05",164.15],["2026-08-06",164.42],["2026-08-07",165.67],["2026-08-10",168.44],["2026-08-11",168.0],["2026-08-12",168.43],["2026-08-13",168.37],["2026-08-14",167.36],["2026-08-17",167.07],["2026-08-18",169.7],["2026-08-19",175.7],["2026-08-20",172.43],["2026-08-21",174.62],["2026-08-24",174.68],["2026-08-25",175.3],["2026-08-26",173.58],["2026-08-27",171.59],["2026-08-28",171.16],["2026-08-31",170.54],["2026-09-01",171.66],["2026-09-02",172.99],["2026-09-03",173.29],["2026-09-04",171.45],["2026-09-08",167.17],["2026-09-09",166.58],["2026-09-10",165.67],["2026-09-11",165.37],["2026-09-14",167.73],["2026-09-15",167.67],["2026-09-16",167.78],["2026-09-17",168.81],["2026-09-18",168.39],["2026-09-21",168.97],["2026-09-22",169.91],["2026-09-23",168.8],["2026-09-24",169.88],["2026-09-25",170.72],["2026-09-28",171.24],["2026-09-29",170.73],["2026-09-30",168.44],["2026-10-01",166.2],["2026-10-02",166.18],["2026-10-05",167.37],["2026-10-06",167.09],["2026-10-07",168.81],["2026-10-08",168.16],["2026-10-09",170.81],["2026-10-12",171.99],["2026-10-13",169.66],["2026-10-14",173.96],["2026-10-15",177.19],["2026-10-16",176.71],["2026-10-19",175.65],["2026-10-20",179.82],["2026-10-21",178.94],["2026-10-22",181.3],["2026-10-23",179.28],["2026-10-26",179.28],["2026-10-27",179.18],["2026-10-28",179.72],["2026-10-29",184.04],["2026-10-30",184.87],["2026-11-02",184.6],["2026-11-03",184.02],["2026-11-04",189.66],["2026-11-05",184.91],["2026-11-06",184.8],["2026-11-09",188.33],["2026-11-10",188.88],["2026-11-11",188.95],["2026-11-12",187.83],["2026-11-13",188.85],["2026-11-16",187.88],["2026-11-17",185.24],["2026-11-18",181.17],["2026-11-19",177.46],["2026-11-20",177.24],["2026-11-23",179.42],["2026-11-24",184.72],["2026-11-25",183.68],["2026-11-27",184.2],["2026-11-30",183.3]],"XLY":[["2025-01-02",110.68],["2025-01-03",112.94],["2025-01-06",113.4],["2025-01-07",111.185],["2025-01-08",111.535],["2025-01-10",110.43],["2025-01-13",111.05],["2025-01-14",110.835],["2025-01-15",113.605],["2025-01-16",113.02],["2025-01-17",114.605],["2025-01-21",115.48],["2025-01-22",115.015],["2025-01-23",115.685],["2025-01-24",115.02],["2025-01-27",115.68],["2025-01-28",115.79],["2025-01-29",115.46],["2025-01-30",116.6],["2025-01-31",116.065],["2025-02-03",114.535],["2025-02-04",115.89],["2025-02-05",114.585],["2025-02-06",115.015],["2025-02-07",112.805],["2025-02-10",113.16],["2025-02-11",111.885],["2025-02-12",111.86],["2025-02-13",113.61],["2025-02-14",113.495],["2025-02-18",113.17],["2025-02-19",113.11],["2025-02-20",112.14],["2025-02-21",109.22],["2025-02-24",108.79],["2025-02-25",108.205],["2025-02-26",107.8],["2025-02-27",106.23],["2025-02-28",107.925],["2025-03-03",106.005],["2025-03-04",104.11],["2025-03-05",105.655],["2025-03-06",102.99],["2025-03-07",102.845],["2025-03-10",99.21],["2025-03-11",98.235],["2025-03-12",98.76],["2025-03-13",96.39],["2025-03-14",98.36],["2025-03-17",98.535],["2025-03-18",96.775],["2025-03-19",98.59],["2025-03-20",98.33],["2025-03-21",98.655],["2025-03-24",102.135],["2025-03-25",103.0],["2025-03-26",101.6],["2025-03-27",101.67],["2025-03-28",98.575],["2025-03-31",98.725],["2025-04-01",99.78],["2025-04-02",101.645],["2025-04-03",95.58],["2025-04-04",91.46],["2025-04-07",90.415],["2025-04-08",88.205],["2025-04-09",97.725],["2025-04-10",94.04],["2025-04-11",94.875],["2025-04-14",95.155],["2025-04-15",94.47],["2025-04-16",92.11],["2025-04-17",92.695],["2025-04-21",90.21],["2025-04-22",93.015],["2025-04-23",95.15],["2025-04-24",97.045],["2025-04-25",98.78],["2025-04-28",98.83],["2025-04-29",99.52],["2025-04-30",98.565],["2025-05-01",99.155],["2025-05-02",100.675],["2025-05-05",99.61],["2025-05-06",98.705],["2025-05-07",99.53],["2025-05-08",100.725],["2025-05-09",101.16],["2025-05-12",106.29],["2025-05-13",107.615],["2025-05-14",108.06],["2025-05-15",107.865],["2025-05-16",108.885],["2025-05-19",108.57],["2025-05-20",108.015],["2025-05-21",105.795],["2025-05-22",106.27],["2025-05-23",105.305],["2025-05-27",108.43],["2025-05-28",107.4],["2025-05-29",107.51],["2025-05-30",106.915],["2025-06-02",107.145],["2025-06-03",107.695],["2025-06-04",107.395],["2025-06-05",104.725],["2025-06-06",106.055],["2025-06-09",106.88],["2025-06-10",108.215],["2025-06-11",107.36],["2025-06-12",106.89],["2025-06-13",105.87],["2025-06-16",107.03],["2025-06-17",105.21],["2025-06-18",105.175],["2025-06-20",105.275],["2025-06-23",107.18],["2025-06-24",107.775],["2025-06-25",106.515],["2025-06-26",107.515],["2025-06-27",109.28],["2025-06-30",108.665],["2025-07-01",109.135],["2025-07-02",110.055],["2025-07-03",110.645],["2025-07-07",109.26],["2025-07-08",108.805],["2025-07-09",109.46],["2025-07-10",110.68],["2025-07-11",110.68],["2025-07-14",111.1],["2025-07-15",109.515],["2025-07-16",109.73],["2025-07-17",110.18],["2025-07-18",111.11],["2025-07-21",111.595],["2025-07-22",112.75],["2025-07-23",113.315],["2025-07-24",111.385],["2025-07-25",112.455],["2025-07-28",113.1],["2025-07-29",112.305],["2025-07-30",111.635],["2025-07-31",110.72],["2025-08-01",108.04],["2025-08-04",109.33],["2025-08-05",109.47],["2025-08-06",111.71],["2025-08-07",111.71],["2025-08-08",111.9],["2025-08-11",112.165],["2025-08-12",113.37],["2025-08-13",114.915],["2025-08-14",114.795],["2025-08-15",114.515],["2025-08-18",114.975],["2025-08-19",114.925],["2025-08-20",113.805],["2025-08-21",113.115],["2025-08-22",116.545],["2025-08-25",116.335],["2025-08-26",116.8],["2025-08-27",116.875],["2025-08-28",117.06],["2025-08-29",115.895],["2025-09-02",115.02],["2025-09-03",115.465],["2025-09-04",117.6],["2025-09-05",117.585],["2025-09-08",118.045],["2025-09-09",117.84],["2025-09-10",116.435],["2025-09-11",118.665],["2025-09-12",119.295],["2025-09-15",120.355],["2025-09-16",121.085],["2025-09-17",120.835],["2025-09-18",120.245],["2025-09-19",120.59],["2025-09-22",120.095],["2025-09-23",118.965],["2025-09-24",119.775],["2025-09-25",118.13],["2025-09-26",119.865],["2025-09-29",120.39],["2025-09-30",119.795],["2025-10-01",120.565],["2025-10-02",119.7],["2025-10-03",118.915],["2025-10-06",119.97],["2025-10-07",117.89],["2025-10-08",118.2],["2025-10-09",117.61],["2025-10-10",114.355],["2025-10-13",116.945],["2025-10-14",117.165],["2025-10-15",117.37],["2025-10-16",116.215],["2025-10-17",117.215],["2025-10-20",118.145],["2025-10-21",119.58],["2025-10-22",118.63],["2025-10-23",119.18],["2025-10-24",118.855],["2025-10-27",120.54],["2025-10-28",120.555],["2025-10-29",119.6],["2025-10-30",116.87],["2025-10-31",119.965],["2025-11-03",121.095],["2025-11-04",119.075],["2025-11-05",120.525],["2025-11-06",117.74],["2025-11-07",117.915],["2025-11-10",119.49],["2025-11-11",119.76],["2025-11-12",118.97],["2025-11-13",116.02],["2025-11-14",115.465],["2025-11-17",114.36],["2025-11-18",112.25],["2025-11-19",112.25],["2025-11-20",110.545],["2025-11-21",112.77],["2025-11-24",114.235],["2025-11-25",116.695],["2025-11-26",117.465],["2025-11-28",118.255],["2025-12-01",118.305],["2025-12-02",118.2],["2025-12-03",119.505],["2025-12-04",119.085],["2025-12-05",119.72],["2025-12-08",117.99],["2025-12-09",117.99],["2025-12-10",119.73],["2025-12-11",120.18],["2025-12-12",120.7],["2025-12-15",121.71],["2025-12-16",121.93],["2025-12-17",120.52],["2025-12-18",122.34],["2025-12-19",121.84],["2025-12-22",122.33],["2025-12-23",122.17],["2025-12-24",122.57],["2025-12-26",122.04],["2025-12-29",120.85],["2025-12-30",120.36],["2025-12-31",119.4],["2026-01-02",118.35],["2026-01-05",120.33],["2026-01-06",121.09],["2026-01-07",120.93],["2026-01-08",122.91],["2026-01-09",124.41],["2026-01-12",124.51],["2026-01-13",124.21],["2026-01-14",122.27],["2026-01-15",122.7],["2026-01-16",122.28],["2026-01-20",119.15],["2026-01-21",121.42],["2026-01-22",122.63],["2026-01-23",123.14],["2026-01-26",122.3],["2026-01-27",122.68],["2026-01-28",121.74],["2026-01-29",121.17],["2026-01-30",121.18],["2026-02-02",121.97],["2026-02-03",120.96],["2026-02-04",120.12],["2026-02-05",117.51],["2026-02-06",117.95],["2026-02-09",117.52],["2026-02-10",118.33],["2026-02-11",117.76],["2026-02-12",116.12],["2026-02-13",116.17],["2026-02-17",116.03],["2026-02-18",117.01],["2026-02-19",116.24],["2026-02-20",117.43],["2026-02-23",114.97],["2026-02-24",116.74],["2026-02-25",117.08],["2026-02-26",117.05],["2026-02-27",116.86],["2026-03-02",115.41],["2026-03-03",114.35],["2026-03-04",116.34],["2026-03-05",116.53],["2026-03-06",114.45],["2026-03-09",114.59],["2026-03-10",114.46],["2026-03-11",114.13],["2026-03-12",111.52],["2026-03-13",110.88],["2026-03-16",112.22],["2026-03-17",113.18],["2026-03-18",110.59],["2026-03-19",109.71],["2026-03-20",107.75],["2026-03-23",110.12],["2026-03-24",109.68],["2026-03-25",110.74],["2026-03-26",108.81],["2026-03-27",105.65],["2026-03-30",105.64],["2026-03-31",108.95],["2026-04-01",109.83],["2026-04-02",108.15],["2026-04-06",109.07],["2026-04-07",107.77],["2026-04-08",110.84],["2026-04-09",112.73],["2026-04-10",112.9],["2026-04-13",113.91],["2026-04-14",116.44],["2026-04-15",118.17],["2026-04-16",117.64],["2026-04-17",120.42],["2026-04-20",119.86],["2026-04-21",118.99],["2026-04-22",118.94],["2026-04-23",117.74],["2026-04-24",118.7],["2026-04-27",117.85],["2026-04-28",117.01],["2026-04-29",116.85],["2026-04-30",118.31],["2026-05-01",118.61],["2026-05-04",117.74],["2026-05-05",118.07],["2026-05-06",119.89],["2026-05-07",119.88],["2026-05-08",120.21],["2026-05-11",119.38],["2026-05-12",118.28],["2026-05-13",118.72],["2026-05-14",118.67],["2026-05-15",116.54],["2026-05-18",116.32],["2026-05-19",115.03],["2026-05-20",117.95],["2026-05-21",118.69],["2026-05-22",119.18],["2026-05-26",119.45],["2026-05-27",121.53],["2026-05-28",122.08],["2026-05-29",120.9],["2026-06-01",118.22],["2026-06-02",117.58],["2026-06-03",116.72],["2026-06-04",117.24],["2026-06-05",114.85],["2026-06-08",115.41],["2026-06-09",115.84],["2026-06-10",113.47],["2026-06-11",116.32],["2026-06-12",116.61],["2026-06-15",118.59],["2026-06-16",118.49],["2026-06-17",115.48],["2026-06-18",117.2],["2026-06-22",114.91],["2026-06-23",113.76],["2026-06-24",115.05],["2026-06-25",113.38],["2026-06-26",114.38],["2026-06-29",117.1],["2026-06-30",117.27],["2026-07-01",118.07],["2026-07-02",117.1],["2026-07-06",117.99],["2026-07-07",117.35],["2026-07-08",115.28],["2026-07-09",116.87],["2026-07-10",117.2],["2026-07-13",116.03],["2026-07-14",115.9],["2026-07-15",116.97],["2026-07-16",117.35],["2026-07-17",115.41],["2026-07-20",114.64],["2026-07-21",114.87],["2026-07-22",114.04],["2026-07-23",108.75],["2026-07-24",109.41],["2026-07-27",110.86],["2026-07-28",112.5],["2026-07-29",111.56],["2026-07-30",112.43],["2026-07-31",116.06],["2026-08-03",118.21],["2026-08-04",118.3],["2026-08-05",118.62],["2026-08-06",118.11],["2026-08-07",119.83],["2026-08-10",119.7],["2026-08-11",119.28],["2026-08-12",117.87],["2026-08-13",118.46],["2026-08-14",118.21],["2026-08-17",116.73],["2026-08-18",116.4],["2026-08-19",118.59],["2026-08-20",116.68],["2026-08-21",118.01],["2026-08-24",118.29],["2026-08-25",117.94],["2026-08-26",117.16],["2026-08-27",115.88],["2026-08-28",117.21],["2026-08-31",116.61],["2026-09-01",114.59],["2026-09-02",114.88],["2026-09-03",116.45],["2026-09-04",114.89],["2026-09-08",114.02],["2026-09-09",112.48],["2026-09-10",111.94],["2026-09-11",112.95],["2026-09-14",112.82],["2026-09-15",110.86],["2026-09-16",110.15],["2026-09-17",111.39],["2026-09-18",111.02],["2026-09-21",112.21],["2026-09-22",112.32],["2026-09-23",110.65],["2026-09-24",110.33],["2026-09-25",110.56],["2026-09-28",108.99],["2026-09-29",109.13],["2026-09-30",108.86],["2026-10-01",108.81],["2026-10-02",110.04],["2026-10-05",110.42],["2026-10-06",111.72],["2026-10-07",111.36],["2026-10-08",111.71],["2026-10-09",112.85],["2026-10-12",112.27],["2026-10-13",112.36],["2026-10-14",111.5],["2026-10-15",113.41],["2026-10-16",112.46],["2026-10-19",114.46],["2026-10-20",115.5],["2026-10-21",115.53],["2026-10-22",115.01],["2026-10-23",113.1],["2026-10-26",114.26],["2026-10-27",115.45],["2026-10-28",115.33],["2026-10-29",116.2],["2026-10-30",115.38],["2026-11-02",118.16],["2026-11-03",117.33],["2026-11-04",122.33],["2026-11-05",117.64],["2026-11-06",117.58],["2026-11-09",121.01],["2026-11-10",121.05],["2026-11-11",120.99],["2026-11-12",120.46],["2026-11-13",119.98],["2026-11-16",118.15],["2026-11-17",117.1],["2026-11-18",119.2],["2026-11-19",115.88],["2026-11-20",112.46],["2026-11-23",116.93],["2026-11-24",117.72],["2026-11-25",117.49],["2026-11-27",119.97],["2026-11-30",120.29]]},"closed":[{"ticker":"XLK","entry":"2026-07-17","exit":"2026-08-13","soldAt":"2026-08-13T13:36:00+00:00","buy":170.165,"sell":189.72,"days":27,"gain":0.11265868263473054,"buys":[{"date":"2026-07-17","at":"2026-07-17T13:35:00+00:00","price":172.82},{"date":"2026-07-29","at":"2026-07-29T16:05:00+00:00","price":167.51}]},{"ticker":"XLE","entry":"2026-06-15","exit":"2026-07-22","soldAt":"2026-07-22T13:31:00+00:00","buy":54.03545454545454,"sell":59.32,"days":37,"gain":0.10057212277456495,"buys":[{"date":"2026-06-15","at":"2026-06-15T13:31:00+00:00","price":55.39},{"date":"2026-06-18","at":"2026-06-18T13:31:00+00:00","price":53.91},{"date":"2026-07-01","at":"2026-07-01T14:06:00+00:00","price":52.96}]},{"ticker":"XLE","entry":"2026-04-14","exit":"2026-05-19","soldAt":"2026-05-19T13:31:00+00:00","buy":55.260000000000005,"sell":60.62,"days":35,"gain":0.09416649351822577,"buys":[{"date":"2026-04-14","at":"2026-04-14T13:32:00+00:00","price":56.07},{"date":"2026-04-17","at":"2026-04-17T13:31:00+00:00","price":54.45}]},{"ticker":"XLRE","entry":"2026-06-02","exit":"2026-07-17","soldAt":"2026-07-17T13:31:00+00:00","buy":43.09,"sell":45.67,"days":45,"gain":0.06692487440794948,"buys":[{"date":"2026-06-02","at":"2026-06-02T14:07:00+00:00","price":43.09}]},{"ticker":"XLB","entry":"2026-05-18","exit":"2026-06-15","soldAt":"2026-06-15T13:31:00+00:00","buy":49.595000000000006,"sell":52.95,"days":28,"gain":0.06532726906552083,"buys":[{"date":"2026-05-18","at":"2026-05-18T13:40:00+00:00","price":50.1},{"date":"2026-05-19","at":"2026-05-19T14:00:00+00:00","price":49.09}]},{"ticker":"XLY","entry":"2026-05-19","exit":"2026-08-03","soldAt":"2026-08-03T13:43:00+00:00","buy":111.58666666666666,"sell":118.97,"days":76,"gain":0.06456509950463074,"buys":[{"date":"2026-05-19","at":"2026-05-19T13:33:00+00:00","price":114.54},{"date":"2026-07-23","at":"2026-07-23T13:31:00+00:00","price":110.11}]},{"ticker":"XLP","entry":"2026-06-01","exit":"2026-07-17","soldAt":"2026-07-17T13:31:00+00:00","buy":82.28,"sell":86.66,"days":46,"gain":0.05840368297187974,"buys":[{"date":"2026-06-01","at":"2026-06-01T13:39:00+00:00","price":82.28}]},{"ticker":"XLU","entry":"2026-04-22","exit":"2026-06-25","soldAt":"2026-06-25T13:31:00+00:00","buy":43.85666666666667,"sell":45.91,"days":64,"gain":0.05118861259687829,"buys":[{"date":"2026-04-22","at":"2026-04-22T17:50:00+00:00","price":44.91},{"date":"2026-05-15","at":"2026-05-15T17:52:00+00:00","price":43.91},{"date":"2026-06-01","at":"2026-06-01T19:43:00+00:00","price":43.23}]},{"ticker":"XLRE","entry":"2026-03-12","exit":"2026-04-16","soldAt":"2026-04-16T13:37:00+00:00","buy":42.05,"sell":43.8,"days":35,"gain":0.04431398052815599,"buys":[{"date":"2026-03-12","at":"2026-03-12T13:31:00+00:00","price":42.05}]},{"ticker":"XLC","entry":"2026-01-16","exit":"2026-04-17","soldAt":"2026-04-17T14:15:00+00:00","buy":114.455,"sell":119.16,"days":91,"gain":0.03969847329678209,"buys":[{"date":"2026-01-16","at":"2026-01-16T17:31:00+00:00","price":115.32},{"date":"2026-01-20","at":"2026-01-20T14:31:00+00:00","price":113.59}]},{"ticker":"XLC","entry":"2026-06-02","exit":"2026-09-14","soldAt":"2026-09-14T15:44:00+00:00","buy":110.31785714285714,"sell":114.58,"days":104,"gain":0.038193068983451116,"buys":[{"date":"2026-06-02","at":"2026-06-02T13:36:00+00:00","price":114.1},{"date":"2026-06-03","at":"2026-06-03T15:48:00+00:00","price":111.95},{"date":"2026-06-17","at":"2026-06-17T17:09:00+00:00","price":110.17},{"date":"2026-06-22","at":"2026-06-22T13:31:00+00:00","price":108.07},{"date":"2026-06-25","at":"2026-06-25T13:31:00+00:00","price":105.79}]},{"ticker":"XLF","entry":"2026-06-03","exit":"2026-06-09","soldAt":"2026-06-09T13:58:00+00:00","buy":50.6,"sell":52.6,"days":6,"gain":0.037448717290614546,"buys":[{"date":"2026-06-03","at":"2026-06-03T14:19:00+00:00","price":50.6}]},{"ticker":"XLB","entry":"2026-09-10","exit":"2026-10-16","soldAt":"2026-10-16T14:00:00+00:00","buy":49.524,"sell":51.4,"days":36,"gain":0.03730481498936823,"buys":[{"date":"2026-09-10","at":"2026-09-10T13:31:00+00:00","price":50.65},{"date":"2026-09-21","at":"2026-09-21T13:43:00+00:00","price":49.88},{"date":"2026-10-01","at":"2026-10-01T13:31:00+00:00","price":48.27}]},{"ticker":"XLB","entry":"2026-03-06","exit":"2026-04-08","soldAt":"2026-04-08T17:50:00+00:00","buy":49.725,"sell":51.47,"days":33,"gain":0.03602330040923498,"buys":[{"date":"2026-03-06","at":"2026-03-06T14:31:00+00:00","price":50.21},{"date":"2026-03-09","at":"2026-03-09T13:31:00+00:00","price":49.24}]},{"ticker":"XLK","entry":"2026-02-03","exit":"2026-04-08","soldAt":"2026-04-08T13:31:00+00:00","buy":138.0633333333333,"sell":143.16,"days":64,"gain":0.03452403555934532,"buys":[{"date":"2026-02-03","at":"2026-02-03T18:28:00+00:00","price":140.78},{"date":"2026-02-04","at":"2026-02-04T16:55:00+00:00","price":137.75},{"date":"2026-02-05","at":"2026-02-05T20:41:00+00:00","price":135.66}]},{"ticker":"XLP","entry":"2026-09-09","exit":"2026-10-14","soldAt":"2026-10-14T17:42:00+00:00","buy":83.17,"sell":85.54,"days":35,"gain":0.03322213117048162,"buys":[{"date":"2026-09-09","at":"2026-09-09T13:31:00+00:00","price":83.17}]},{"ticker":"XLF","entry":"2026-09-16","exit":"2026-10-29","soldAt":"2026-10-29T13:31:00+00:00","buy":55.103157894736846,"sell":56.81,"days":43,"gain":0.030586841509823222,"buys":[{"date":"2026-09-16","at":"2026-09-16T18:36:00+00:00","price":56.28},{"date":"2026-09-22","at":"2026-09-22T13:51:00+00:00","price":55.39},{"date":"2026-10-01","at":"2026-10-01T13:31:00+00:00","price":53.34}]},{"ticker":"XLP","entry":"2026-03-11","exit":"2026-05-01","soldAt":"2026-05-01T13:31:00+00:00","buy":82.27999999999999,"sell":84.77,"days":51,"gain":0.029928305821555992,"buys":[{"date":"2026-03-11","at":"2026-03-11T14:11:00+00:00","price":84.52},{"date":"2026-03-18","at":"2026-03-18T18:49:00+00:00","price":82.99},{"date":"2026-04-15","at":"2026-04-15T13:54:00+00:00","price":80.55}]},{"ticker":"XLI","entry":"2026-03-09","exit":"2026-04-09","soldAt":"2026-04-09T17:14:00+00:00","buy":167.76,"sell":172.93,"days":31,"gain":0.029449180303430165,"buys":[{"date":"2026-03-09","at":"2026-03-09T13:31:00+00:00","price":167.76}]},{"ticker":"XLP","entry":"2026-01-05","exit":"2026-01-12","soldAt":"2026-01-12T14:53:00+00:00","buy":77.2,"sell":79.94,"days":7,"gain":0.02630560928433277,"buys":[{"date":"2026-01-05","at":"2026-01-05T14:58:00+00:00","price":77.2}]},{"ticker":"XLY","entry":"2026-09-09","exit":"2026-10-20","soldAt":"2026-10-20T13:31:00+00:00","buy":111.97999999999999,"sell":114.79,"days":41,"gain":0.02527328239276403,"buys":[{"date":"2026-09-09","at":"2026-09-09T13:31:00+00:00","price":112.91},{"date":"2026-09-15","at":"2026-09-15T17:38:00+00:00","price":111.05}]},{"ticker":"XLU","entry":"2026-01-05","exit":"2026-02-10","soldAt":"2026-02-10T15:52:00+00:00","buy":42.18,"sell":43.9,"days":36,"gain":0.0239830707735715,"buys":[{"date":"2026-01-05","at":"2026-01-05T16:00:00+00:00","price":42.18}]},{"ticker":"XLY","entry":"2026-02-05","exit":"2026-04-15","soldAt":"2026-04-15T14:31:00+00:00","buy":114.565,"sell":117.01,"days":69,"gain":0.019206378065033128,"buys":[{"date":"2026-02-05","at":"2026-02-05T14:31:00+00:00","price":118.38},{"date":"2026-02-06","at":"2026-02-06T14:31:00+00:00","price":115.55},{"date":"2026-03-03","at":"2026-03-03T14:31:00+00:00","price":113.09},{"date":"2026-03-09","at":"2026-03-09T14:16:00+00:00","price":111.24}]},{"ticker":"XLF","entry":"2026-01-20","exit":"2026-04-08","soldAt":"2026-04-08T13:41:00+00:00","buy":50.846923076923076,"sell":51.32,"days":78,"gain":0.010239060057487898,"buys":[{"date":"2026-01-20","at":"2026-01-20T14:34:00+00:00","price":53.65},{"date":"2026-02-12","at":"2026-02-12T15:33:00+00:00","price":52.6},{"date":"2026-02-12","at":"2026-02-12T16:56:00+00:00","price":51.72},{"date":"2026-02-23","at":"2026-02-23T16:22:00+00:00","price":50.86},{"date":"2026-03-06","at":"2026-03-06T14:34:00+00:00","price":50.03},{"date":"2026-03-12","at":"2026-03-12T13:31:00+00:00","price":48.97}]},{"ticker":"XLRE","entry":"2026-08-11","exit":"2026-10-30","soldAt":"2026-10-30T13:31:00+00:00","buy":43.326410256410256,"sell":43.32,"days":80,"gain":0.00617592815962575,"buys":[{"date":"2026-08-11","at":"2026-08-11T14:50:00+00:00","price":44.16},{"date":"2026-09-10","at":"2026-09-10T13:37:00+00:00","price":43.35},{"date":"2026-09-18","at":"2026-09-18T13:31:00+00:00","price":42.59}]},{"ticker":"XLU","entry":"2026-08-03","exit":"2026-10-22","soldAt":"2026-10-22T19:11:00+00:00","buy":42.836949152542374,"sell":42.79,"days":80,"gain":0.004035833806687084,"buys":[{"date":"2026-08-03","at":"2026-08-03T13:33:00+00:00","price":44.3},{"date":"2026-08-05","at":"2026-08-05T14:42:00+00:00","price":43.59},{"date":"2026-08-21","at":"2026-08-21T18:52:00+00:00","price":42.93},{"date":"2026-08-31","at":"2026-08-31T13:31:00+00:00","price":42.01},{"date":"2026-09-16","at":"2026-09-16T18:53:00+00:00","price":41.29},{"date":"2026-09-23","at":"2026-09-23T19:34:00+00:00","price":39.8}]},{"ticker":"XLV","entry":"2026-03-05","exit":"2026-05-22","soldAt":"2026-05-22T13:37:00+00:00","buy":149.35333333333332,"sell":149.73,"days":78,"gain":0.0019171337233616988,"buys":[{"date":"2026-03-05","at":"2026-03-05T16:04:00+00:00","price":153.6},{"date":"2026-03-12","at":"2026-03-12T15:34:00+00:00","price":151.02},{"date":"2026-04-28","at":"2026-04-28T17:02:00+00:00","price":143.44}]}],"latest":[{"ticker":"XLB","side":"Buy","date":"2026-11-20","events":[{"at":"2026-11-20T14:30:00+00:00","price":49.4249}],"at":"2026-11-20T14:30:00+00:00","price":49.4249},{"ticker":"XLB","side":"Buy","date":"2026-11-18","events":[{"at":"2026-11-18T14:30:00+00:00","price":50.185}],"at":"2026-11-18T14:30:00+00:00","price":50.185},{"ticker":"XLI","side":"Buy","date":"2026-11-06","events":[{"at":"2026-11-06T14:34:00+00:00","price":162.0162}],"at":"2026-11-06T14:34:00+00:00","price":162.0162},{"ticker":"XLE","side":"Buy","date":"2026-11-06","events":[{"at":"2026-11-06T14:30:00+00:00","price":61.4461}],"at":"2026-11-06T14:30:00+00:00","price":61.4461},{"ticker":"XLK","side":"Buy","date":"2026-11-05","events":[{"at":"2026-11-05T14:30:00+00:00","price":172.1872}],"at":"2026-11-05T14:30:00+00:00","price":172.1872},{"ticker":"XLE","side":"Buy","date":"2026-11-04","events":[{"at":"2026-11-04T15:55:00+00:00","price":63.8664},{"at":"2026-11-04T17:28:00+00:00","price":62.9063}],"at":"2026-11-04T17:28:00+00:00","price":62.9063},{"ticker":"XLK","side":"Buy","date":"2026-11-02","events":[{"at":"2026-11-02T18:41:00+00:00","price":176.9177}],"at":"2026-11-02T18:41:00+00:00","price":176.9177},{"ticker":"XLK","side":"Buy","date":"2026-10-30","events":[{"at":"2026-10-30T15:48:00+00:00","price":180.118}],"at":"2026-10-30T15:48:00+00:00","price":180.118},{"ticker":"XLRE","side":"Sell","date":"2026-10-30","events":[{"at":"2026-10-30T13:30:00+00:00","price":43.3157}],"at":"2026-10-30T13:30:00+00:00","price":43.3157},{"ticker":"XLC","side":"Buy","date":"2026-10-29","events":[{"at":"2026-10-29T13:30:00+00:00","price":100.9901}],"at":"2026-10-29T13:30:00+00:00","price":100.9901},{"ticker":"XLF","side":"Sell","date":"2026-10-29","events":[{"at":"2026-10-29T13:30:00+00:00","price":56.8143}],"at":"2026-10-29T13:30:00+00:00","price":56.8143},{"ticker":"XLC","side":"Buy","date":"2026-10-28","events":[{"at":"2026-10-28T13:55:00+00:00","price":103.2003}],"at":"2026-10-28T13:55:00+00:00","price":103.2003},{"ticker":"XLC","side":"Buy","date":"2026-10-26","events":[{"at":"2026-10-26T13:30:00+00:00","price":104.9105}],"at":"2026-10-26T13:30:00+00:00","price":104.9105},{"ticker":"XLI","side":"Buy","date":"2026-10-23","events":[{"at":"2026-10-23T13:30:00+00:00","price":164.7565}],"at":"2026-10-23T13:30:00+00:00","price":164.7565},{"ticker":"XLU","side":"Sell","date":"2026-10-22","events":[{"at":"2026-10-22T19:10:00+00:00","price":42.7857}],"at":"2026-10-22T19:10:00+00:00","price":42.7857},{"ticker":"XLC","side":"Buy","date":"2026-10-22","events":[{"at":"2026-10-22T13:30:00+00:00","price":107.6008}],"at":"2026-10-22T13:30:00+00:00","price":107.6008},{"ticker":"XLY","side":"Sell","date":"2026-10-20","events":[{"at":"2026-10-20T13:30:00+00:00","price":114.7885}],"at":"2026-10-20T13:30:00+00:00","price":114.7885},{"ticker":"XLK","side":"Buy","date":"2026-10-16","events":[{"at":"2026-10-16T19:11:00+00:00","price":183.5183}],"at":"2026-10-16T19:11:00+00:00","price":183.5183},{"ticker":"XLB","side":"Sell","date":"2026-10-16","events":[{"at":"2026-10-16T13:59:00+00:00","price":51.4049}],"at":"2026-10-16T13:59:00+00:00","price":51.4049},{"ticker":"XLK","side":"Buy","date":"2026-10-15","events":[{"at":"2026-10-15T13:30:00+00:00","price":186.3586}],"at":"2026-10-15T13:30:00+00:00","price":186.3586},{"ticker":"XLP","side":"Sell","date":"2026-10-14","events":[{"at":"2026-10-14T17:41:00+00:00","price":85.5414}],"at":"2026-10-14T17:41:00+00:00","price":85.5414},{"ticker":"XLB","side":"Buy","date":"2026-10-01","events":[{"at":"2026-10-01T13:30:00+00:00","price":48.2748}],"at":"2026-10-01T13:30:00+00:00","price":48.2748},{"ticker":"XLF","side":"Buy","date":"2026-10-01","events":[{"at":"2026-10-01T13:30:00+00:00","price":53.3353}],"at":"2026-10-01T13:30:00+00:00","price":53.3353},{"ticker":"XLU","side":"Buy","date":"2026-09-23","events":[{"at":"2026-09-23T19:33:00+00:00","price":39.804}],"at":"2026-09-23T19:33:00+00:00","price":39.804},{"ticker":"XLF","side":"Buy","date":"2026-09-22","events":[{"at":"2026-09-22T13:50:00+00:00","price":55.3855}],"at":"2026-09-22T13:50:00+00:00","price":55.3855},{"ticker":"XLB","side":"Buy","date":"2026-09-21","events":[{"at":"2026-09-21T13:42:00+00:00","price":49.885}],"at":"2026-09-21T13:42:00+00:00","price":49.885},{"ticker":"XLRE","side":"Buy","date":"2026-09-18","events":[{"at":"2026-09-18T13:30:00+00:00","price":42.5943}],"at":"2026-09-18T13:30:00+00:00","price":42.5943},{"ticker":"XLU","side":"Buy","date":"2026-09-16","events":[{"at":"2026-09-16T18:52:00+00:00","price":41.2941}],"at":"2026-09-16T18:52:00+00:00","price":41.2941},{"ticker":"XLF","side":"Buy","date":"2026-09-16","events":[{"at":"2026-09-16T18:35:00+00:00","price":56.2756}],"at":"2026-09-16T18:35:00+00:00","price":56.2756},{"ticker":"XLY","side":"Buy","date":"2026-09-15","events":[{"at":"2026-09-15T17:37:00+00:00","price":111.0511}],"at":"2026-09-15T17:37:00+00:00","price":111.0511},{"ticker":"XLC","side":"Sell","date":"2026-09-14","events":[{"at":"2026-09-14T15:43:00+00:00","price":114.5785}],"at":"2026-09-14T15:43:00+00:00","price":114.5785},{"ticker":"XLI","side":"Buy","date":"2026-09-14","events":[{"at":"2026-09-14T13:30:00+00:00","price":168.4768}],"at":"2026-09-14T13:30:00+00:00","price":168.4768},{"ticker":"XLRE","side":"Buy","date":"2026-09-10","events":[{"at":"2026-09-10T13:36:00+00:00","price":43.3543}],"at":"2026-09-10T13:36:00+00:00","price":43.3543},{"ticker":"XLB","side":"Buy","date":"2026-09-10","events":[{"at":"2026-09-10T13:30:00+00:00","price":50.6451}],"at":"2026-09-10T13:30:00+00:00","price":50.6451},{"ticker":"XLP","side":"Buy","date":"2026-09-09","events":[{"at":"2026-09-09T13:30:00+00:00","price":83.1683}],"at":"2026-09-09T13:30:00+00:00","price":83.1683},{"ticker":"XLY","side":"Buy","date":"2026-09-09","events":[{"at":"2026-09-09T13:30:00+00:00","price":112.9113}],"at":"2026-09-09T13:30:00+00:00","price":112.9113},{"ticker":"XLI","side":"Buy","date":"2026-09-02","events":[{"at":"2026-09-02T13:35:00+00:00","price":172.0272}],"at":"2026-09-02T13:35:00+00:00","price":172.0272},{"ticker":"XLI","side":"Buy","date":"2026-09-01","events":[{"at":"2026-09-01T13:30:00+00:00","price":174.7075}],"at":"2026-09-01T13:30:00+00:00","price":174.7075},{"ticker":"XLU","side":"Buy","date":"2026-08-31","events":[{"at":"2026-08-31T13:30:00+00:00","price":42.0142}],"at":"2026-08-31T13:30:00+00:00","price":42.0142},{"ticker":"XLI","side":"Buy","date":"2026-08-28","events":[{"at":"2026-08-28T14:03:00+00:00","price":178.1278}],"at":"2026-08-28T14:03:00+00:00","price":178.1278},{"ticker":"XLU","side":"Buy","date":"2026-08-21","events":[{"at":"2026-08-21T18:51:00+00:00","price":42.9343}],"at":"2026-08-21T18:51:00+00:00","price":42.9343},{"ticker":"XLK","side":"Sell","date":"2026-08-13","events":[{"at":"2026-08-13T13:35:00+00:00","price":189.721}],"at":"2026-08-13T13:35:00+00:00","price":189.721},{"ticker":"XLRE","side":"Buy","date":"2026-08-11","events":[{"at":"2026-08-11T14:30:00+00:00","price":44.1644}],"at":"2026-08-11T14:30:00+00:00","price":44.1644},{"ticker":"XLU","side":"Buy","date":"2026-08-05","events":[{"at":"2026-08-05T14:41:00+00:00","price":43.5944}],"at":"2026-08-05T14:41:00+00:00","price":43.5944},{"ticker":"XLY","side":"Sell","date":"2026-08-03","events":[{"at":"2026-08-03T13:42:00+00:00","price":118.9681}],"at":"2026-08-03T13:42:00+00:00","price":118.9681},{"ticker":"XLU","side":"Buy","date":"2026-08-03","events":[{"at":"2026-08-03T13:32:00+00:00","price":44.3044}],"at":"2026-08-03T13:32:00+00:00","price":44.3044},{"ticker":"XLK","side":"Buy","date":"2026-07-29","events":[{"at":"2026-07-29T16:04:00+00:00","price":167.5067}],"at":"2026-07-29T16:04:00+00:00","price":167.5067},{"ticker":"XLY","side":"Buy","date":"2026-07-23","events":[{"at":"2026-07-23T13:30:00+00:00","price":110.111}],"at":"2026-07-23T13:30:00+00:00","price":110.111},{"ticker":"XLE","side":"Sell","date":"2026-07-22","events":[{"at":"2026-07-22T13:30:00+00:00","price":59.3241}],"at":"2026-07-22T13:30:00+00:00","price":59.3241},{"ticker":"XLK","side":"Buy","date":"2026-07-17","events":[{"at":"2026-07-17T13:34:00+00:00","price":172.8173}],"at":"2026-07-17T13:34:00+00:00","price":172.8173},{"ticker":"XLP","side":"Sell","date":"2026-07-17","events":[{"at":"2026-07-17T13:30:00+00:00","price":86.6613}],"at":"2026-07-17T13:30:00+00:00","price":86.6613},{"ticker":"XLRE","side":"Sell","date":"2026-07-17","events":[{"at":"2026-07-17T13:30:00+00:00","price":45.6654}],"at":"2026-07-17T13:30:00+00:00","price":45.6654},{"ticker":"XLE","side":"Buy","date":"2026-07-01","events":[{"at":"2026-07-01T14:05:00+00:00","price":52.9553}],"at":"2026-07-01T14:05:00+00:00","price":52.9553},{"ticker":"XLC","side":"Buy","date":"2026-06-25","events":[{"at":"2026-06-25T13:30:00+00:00","price":105.7906}],"at":"2026-06-25T13:30:00+00:00","price":105.7906},{"ticker":"XLU","side":"Sell","date":"2026-06-25","events":[{"at":"2026-06-25T13:30:00+00:00","price":45.9054}],"at":"2026-06-25T13:30:00+00:00","price":45.9054},{"ticker":"XLC","side":"Buy","date":"2026-06-22","events":[{"at":"2026-06-22T13:30:00+00:00","price":108.0708}],"at":"2026-06-22T13:30:00+00:00","price":108.0708},{"ticker":"XLE","side":"Buy","date":"2026-06-18","events":[{"at":"2026-06-18T13:30:00+00:00","price":53.9054}],"at":"2026-06-18T13:30:00+00:00","price":53.9054},{"ticker":"XLC","side":"Buy","date":"2026-06-17","events":[{"at":"2026-06-17T17:08:00+00:00","price":110.171}],"at":"2026-06-17T17:08:00+00:00","price":110.171},{"ticker":"XLB","side":"Sell","date":"2026-06-15","events":[{"at":"2026-06-15T13:30:00+00:00","price":52.9547}],"at":"2026-06-15T13:30:00+00:00","price":52.9547},{"ticker":"XLE","side":"Buy","date":"2026-06-15","events":[{"at":"2026-06-15T13:30:00+00:00","price":55.3855}],"at":"2026-06-15T13:30:00+00:00","price":55.3855},{"ticker":"XLF","side":"Sell","date":"2026-06-09","events":[{"at":"2026-06-09T13:57:00+00:00","price":52.6047}],"at":"2026-06-09T13:57:00+00:00","price":52.6047},{"ticker":"XLC","side":"Buy","date":"2026-06-03","events":[{"at":"2026-06-03T15:47:00+00:00","price":111.9512}],"at":"2026-06-03T15:47:00+00:00","price":111.9512},{"ticker":"XLF","side":"Buy","date":"2026-06-03","events":[{"at":"2026-06-03T14:18:00+00:00","price":50.5951}],"at":"2026-06-03T14:18:00+00:00","price":50.5951},{"ticker":"XLRE","side":"Buy","date":"2026-06-02","events":[{"at":"2026-06-02T14:06:00+00:00","price":43.0943}],"at":"2026-06-02T14:06:00+00:00","price":43.0943},{"ticker":"XLC","side":"Buy","date":"2026-06-02","events":[{"at":"2026-06-02T13:35:00+00:00","price":114.1014}],"at":"2026-06-02T13:35:00+00:00","price":114.1014},{"ticker":"XLU","side":"Buy","date":"2026-06-01","events":[{"at":"2026-06-01T19:42:00+00:00","price":43.2343}],"at":"2026-06-01T19:42:00+00:00","price":43.2343},{"ticker":"XLP","side":"Buy","date":"2026-06-01","events":[{"at":"2026-06-01T13:38:00+00:00","price":82.2782}],"at":"2026-06-01T13:38:00+00:00","price":82.2782},{"ticker":"XLV","side":"Sell","date":"2026-05-22","events":[{"at":"2026-05-22T13:36:00+00:00","price":149.725}],"at":"2026-05-22T13:36:00+00:00","price":149.725},{"ticker":"XLB","side":"Buy","date":"2026-05-19","events":[{"at":"2026-05-19T13:53:00+00:00","price":49.0949}],"at":"2026-05-19T13:53:00+00:00","price":49.0949},{"ticker":"XLY","side":"Buy","date":"2026-05-19","events":[{"at":"2026-05-19T13:32:00+00:00","price":114.5415}],"at":"2026-05-19T13:32:00+00:00","price":114.5415},{"ticker":"XLE","side":"Sell","date":"2026-05-19","events":[{"at":"2026-05-19T13:30:00+00:00","price":60.6239}],"at":"2026-05-19T13:30:00+00:00","price":60.6239},{"ticker":"XLB","side":"Buy","date":"2026-05-18","events":[{"at":"2026-05-18T13:39:00+00:00","price":50.095}],"at":"2026-05-18T13:39:00+00:00","price":50.095},{"ticker":"XLU","side":"Buy","date":"2026-05-15","events":[{"at":"2026-05-15T17:51:00+00:00","price":43.9144}],"at":"2026-05-15T17:51:00+00:00","price":43.9144},{"ticker":"XLP","side":"Sell","date":"2026-05-01","events":[{"at":"2026-05-01T13:30:00+00:00","price":84.7715}],"at":"2026-05-01T13:30:00+00:00","price":84.7715},{"ticker":"XLV","side":"Buy","date":"2026-04-28","events":[{"at":"2026-04-28T16:58:00+00:00","price":143.4443}],"at":"2026-04-28T16:58:00+00:00","price":143.4443},{"ticker":"XLU","side":"Buy","date":"2026-04-22","events":[{"at":"2026-04-22T17:49:00+00:00","price":44.9145}],"at":"2026-04-22T17:49:00+00:00","price":44.9145},{"ticker":"XLC","side":"Sell","date":"2026-04-17","events":[{"at":"2026-04-17T14:14:00+00:00","price":119.1581}],"at":"2026-04-17T14:14:00+00:00","price":119.1581},{"ticker":"XLE","side":"Buy","date":"2026-04-17","events":[{"at":"2026-04-17T13:30:00+00:00","price":54.4454}],"at":"2026-04-17T13:30:00+00:00","price":54.4454},{"ticker":"XLRE","side":"Sell","date":"2026-04-16","events":[{"at":"2026-04-16T13:36:00+00:00","price":43.7956}],"at":"2026-04-16T13:36:00+00:00","price":43.7956},{"ticker":"XLY","side":"Sell","date":"2026-04-15","events":[{"at":"2026-04-15T14:30:00+00:00","price":117.0083}],"at":"2026-04-15T14:30:00+00:00","price":117.0083},{"ticker":"XLP","side":"Buy","date":"2026-04-15","events":[{"at":"2026-04-15T13:53:00+00:00","price":80.5481}],"at":"2026-04-15T13:53:00+00:00","price":80.5481},{"ticker":"XLE","side":"Buy","date":"2026-04-14","events":[{"at":"2026-04-14T13:31:00+00:00","price":56.0656}],"at":"2026-04-14T13:31:00+00:00","price":56.0656},{"ticker":"XLI","side":"Sell","date":"2026-04-09","events":[{"at":"2026-04-09T17:13:00+00:00","price":172.9327}],"at":"2026-04-09T17:13:00+00:00","price":172.9327},{"ticker":"XLB","side":"Sell","date":"2026-04-08","events":[{"at":"2026-04-08T17:49:00+00:00","price":51.4749}],"at":"2026-04-08T17:49:00+00:00","price":51.4749},{"ticker":"XLF","side":"Sell","date":"2026-04-08","events":[{"at":"2026-04-08T13:40:00+00:00","price":51.3249}],"at":"2026-04-08T13:40:00+00:00","price":51.3249},{"ticker":"XLK","side":"Sell","date":"2026-04-08","events":[{"at":"2026-04-08T13:30:00+00:00","price":143.1557}],"at":"2026-04-08T13:30:00+00:00","price":143.1557},{"ticker":"XLP","side":"Buy","date":"2026-03-18","events":[{"at":"2026-03-18T18:48:00+00:00","price":82.9883}],"at":"2026-03-18T18:48:00+00:00","price":82.9883},{"ticker":"XLV","side":"Buy","date":"2026-03-12","events":[{"at":"2026-03-12T15:33:00+00:00","price":151.0151}],"at":"2026-03-12T15:33:00+00:00","price":151.0151},{"ticker":"XLF","side":"Buy","date":"2026-03-12","events":[{"at":"2026-03-12T13:30:00+00:00","price":48.9749}],"at":"2026-03-12T13:30:00+00:00","price":48.9749},{"ticker":"XLRE","side":"Buy","date":"2026-03-12","events":[{"at":"2026-03-12T13:30:00+00:00","price":42.0542}],"at":"2026-03-12T13:30:00+00:00","price":42.0542},{"ticker":"XLP","side":"Buy","date":"2026-03-11","events":[{"at":"2026-03-11T14:10:00+00:00","price":84.5185}],"at":"2026-03-11T14:10:00+00:00","price":84.5185},{"ticker":"XLY","side":"Buy","date":"2026-03-09","events":[{"at":"2026-03-09T14:15:00+00:00","price":111.2411}],"at":"2026-03-09T14:15:00+00:00","price":111.2411},{"ticker":"XLB","side":"Buy","date":"2026-03-09","events":[{"at":"2026-03-09T13:30:00+00:00","price":49.2449}],"at":"2026-03-09T13:30:00+00:00","price":49.2449},{"ticker":"XLI","side":"Buy","date":"2026-03-09","events":[{"at":"2026-03-09T13:30:00+00:00","price":167.7568}],"at":"2026-03-09T13:30:00+00:00","price":167.7568},{"ticker":"XLF","side":"Buy","date":"2026-03-06","events":[{"at":"2026-03-06T14:33:00+00:00","price":50.025}],"at":"2026-03-06T14:33:00+00:00","price":50.025},{"ticker":"XLB","side":"Buy","date":"2026-03-06","events":[{"at":"2026-03-06T14:30:00+00:00","price":50.205}],"at":"2026-03-06T14:30:00+00:00","price":50.205},{"ticker":"XLV","side":"Buy","date":"2026-03-05","events":[{"at":"2026-03-05T16:03:00+00:00","price":153.5954}],"at":"2026-03-05T16:03:00+00:00","price":153.5954},{"ticker":"XLY","side":"Buy","date":"2026-03-03","events":[{"at":"2026-03-03T14:30:00+00:00","price":113.0913}],"at":"2026-03-03T14:30:00+00:00","price":113.0913},{"ticker":"XLF","side":"Buy","date":"2026-02-23","events":[{"at":"2026-02-23T16:21:00+00:00","price":50.8551}],"at":"2026-02-23T16:21:00+00:00","price":50.8551},{"ticker":"XLF","side":"Buy","date":"2026-02-12","events":[{"at":"2026-02-12T15:32:00+00:00","price":52.5953},{"at":"2026-02-12T16:55:00+00:00","price":51.7152}],"at":"2026-02-12T16:55:00+00:00","price":51.7152},{"ticker":"XLU","side":"Sell","date":"2026-02-10","events":[{"at":"2026-02-10T15:51:00+00:00","price":43.8956}],"at":"2026-02-10T15:51:00+00:00","price":43.8956},{"ticker":"XLY","side":"Buy","date":"2026-02-06","events":[{"at":"2026-02-06T14:30:00+00:00","price":115.5516}],"at":"2026-02-06T14:30:00+00:00","price":115.5516},{"ticker":"XLK","side":"Buy","date":"2026-02-05","events":[{"at":"2026-02-05T20:40:00+00:00","price":135.6636}],"at":"2026-02-05T20:40:00+00:00","price":135.6636},{"ticker":"XLY","side":"Buy","date":"2026-02-05","events":[{"at":"2026-02-05T14:30:00+00:00","price":118.3818}],"at":"2026-02-05T14:30:00+00:00","price":118.3818},{"ticker":"XLK","side":"Buy","date":"2026-02-04","events":[{"at":"2026-02-04T16:54:00+00:00","price":137.7538}],"at":"2026-02-04T16:54:00+00:00","price":137.7538},{"ticker":"XLK","side":"Buy","date":"2026-02-03","events":[{"at":"2026-02-03T18:27:00+00:00","price":140.7841}],"at":"2026-02-03T18:27:00+00:00","price":140.7841},{"ticker":"XLF","side":"Buy","date":"2026-01-20","events":[{"at":"2026-01-20T14:33:00+00:00","price":53.6454}],"at":"2026-01-20T14:33:00+00:00","price":53.6454},{"ticker":"XLC","side":"Buy","date":"2026-01-20","events":[{"at":"2026-01-20T14:30:00+00:00","price":113.5914}],"at":"2026-01-20T14:30:00+00:00","price":113.5914},{"ticker":"XLC","side":"Buy","date":"2026-01-16","events":[{"at":"2026-01-16T17:30:00+00:00","price":115.3215}],"at":"2026-01-16T17:30:00+00:00","price":115.3215},{"ticker":"XLP","side":"Sell","date":"2026-01-12","events":[{"at":"2026-01-12T14:52:00+00:00","price":79.942}],"at":"2026-01-12T14:52:00+00:00","price":79.942},{"ticker":"XLU","side":"Buy","date":"2026-01-05","events":[{"at":"2026-01-05T15:59:00+00:00","price":42.1842}],"at":"2026-01-05T15:59:00+00:00","price":42.1842},{"ticker":"XLP","side":"Buy","date":"2026-01-05","events":[{"at":"2026-01-05T14:57:00+00:00","price":77.1977}],"at":"2026-01-05T14:57:00+00:00","price":77.1977}],"caption":"Shared portfolio backtest \u00b7 R-62 (1.5%) \u00b7 11 sector ETFs \u00b7 Jan\u2013Nov 2026"};
// Local replay data only. Retain the site's sector names and search metadata.
const meta = new Map(signals.filter(s => s.type==='ETF').map(s=>[s.ticker,s]));
const base = ticker => ({ticker,sector:meta.get(ticker).sector,name:meta.get(ticker).sector+' sector ETF',type:'ETF',country:'US',topics:['Sector ETFs']});
const timeFmt = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
const usd = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});
function convert(event) {
  const {ticker,date,side,at,events}=event;
  const [time,zone]=timeFmt.format(new Date(at)).split(' ');
  const bars=backtest.charts[ticker].filter(([day])=>day<date && Date.parse(day)>=Date.parse(date)-365*dayMs);
  const change=event.price/bars.at(-1)[1]-1;
  return {...base(ticker),date,side,at,time,zone,bars,events,key:ticker+side+date,
    rawPrice:event.price,price:usd.format(event.price),context:events.length>1 ? events.length+' '+side.toLowerCase()+' signals · Latest shown' :
    (change>=0?'Up ':'Down ')+Math.abs(100*change).toFixed(1)+'% vs. prior close.'};
}
signals.splice(0,signals.length,...backtest.latest.map(convert));
examples.splice(0,examples.length,...backtest.closed.map(t=>({...base(t.ticker),...t,bars:backtest.charts[t.ticker]})));
document.querySelector('#signalen').classList.add('sector-replay');
document.querySelector('#trade-empty').textContent='No matching completed trades.';
empty.textContent='No matching signals.';
document.querySelector('.closed-table').setAttribute('aria-label','Backtested trades after commissions');
document.querySelector('#recent-view table').setAttribute('aria-label','Backtested signals, most recent per side and ticker each day');
const dateTime = at => signalTableDate.format(new Date(at))+' · '+timeFmt.format(new Date(at));
function addDetails(node,make) {
  const button=document.createElement('button');
  button.className='replay-detail';
  button.type='button';
  (node===historyPanel ? node : node.parentNode).append(button);
  node.addEventListener('selectionchange',()=>{
    const details=make();
    button.hidden=!details;
    if (!details) return;
    button.textContent=details.text+'  ›';
    button.onclick=()=>{
      stopRotation();
      show(details.title,details.lines.join('\n'));
    };
  });
}
addDetails(historyPanel,()=>{
  const s=selectedSignal;
  if (!s?.events) return;
  return {text:s.events.length===1?'View signal details':'View all '+s.events.length+' signals that day',title:s.ticker+' · '+s.side+' signals',
    lines:[...s.events.map(e=>dateTime(e.at)+' · '+usd.format(e.price)),'',
      'The latest signal for each ticker, side and trading day is shown. Times and prices reflect the strategy decision. Simulated fills can differ.']};
});
render();

})();