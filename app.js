const signals = [
  { sector: 'Technology', type: 'ETF', ticker: 'XLK', country: 'US', name: 'Technology sector ETF', context: 'Pulled back 5% from all-time high.', price: '$100.00', date: '2026-12-11', time: '10:15' },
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
const empty = document.querySelector('#signal-empty');
const dialog = document.querySelector('#details');
const historyPanel = document.querySelector('#signal-chart-panel');
const historyChart = document.querySelector('#signal-history-chart');
let signalHistoryPoints = [];
let selectedSignal = null;
let visibleSignals = [];
let signalsVisible = false;
let rotationPaused = false;
function show(title, content) {
  document.querySelector('#dialog-title').textContent = title;
  const paragraph = document.createElement('p');
  paragraph.textContent = content;
  document.querySelector('#dialog-body').replaceChildren(paragraph);
  dialog.showModal();
}
function render() {
  rows.replaceChildren();
  const query = search.value.trim().toLowerCase();
  const enabledTypes = new Set(typeButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.type));
  const enabledSectors = new Set(sectorButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.sector));
  const selectedTopics = topicButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.topic);
  const enabledCountries = new Set(countryButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.country));
  const matches = signals.filter(({ ticker, name, type, sector, country, topics = [] }) =>
    enabledTypes.has(type) && enabledCountries.has(country) && (enabledSectors.has(sector) || selectedTopics.some(topic => topics.includes(topic))) && (ticker.toLowerCase().includes(query) || name.toLowerCase().includes(query))
  ).slice(0, 3);
  visibleSignals = matches;
  empty.hidden = matches.length > 0;
  if (!matches.includes(selectedSignal)) selectedSignal = matches[0] || null;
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
      rotationPaused = true;
      selectedSignal = signal;
      render();
      if (window.matchMedia('(max-width: 600px)').matches) {
        historyPanel.focus({ preventScroll: true });
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        historyPanel.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      } else {
        if (event.detail === 0) {
          rows.querySelector('.signal-select[aria-pressed="true"]').focus({ preventScroll: true });
        }
        const rect = historyPanel.getBoundingClientRect();
        const stickyHeader = document.querySelector('body > header');
        const topInset = stickyHeader?.getBoundingClientRect().bottom || 0;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (event.target.closest('.signal-chart-button') || rect.bottom > window.innerHeight || rect.top < topInset) {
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
    const contextContent = document.createElement('div');
    contextContent.className = 'signal-context-content';
    const contextText = document.createElement('span');
    contextText.textContent = signal.context || '';
    const chartButton = document.createElement('button');
    chartButton.type = 'button';
    chartButton.className = 'signal-chart-button';
    chartButton.title = 'View chart';
    chartButton.setAttribute('aria-label', 'View chart for ' + signal.ticker);
    chartButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h16M7 15l4-4 3 2 5-6"/></svg>';
    contextContent.append(contextText, chartButton);
    context.append(contextContent);

  }
  if (selectedSignal) drawSignalHistory(selectedSignal);
  updateFilterControls();
}
function updateFilterControls() {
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
function drawSignalHistory(signal) {
  document.querySelector('#signal-chart-title').textContent = signal.ticker + ' · ' + signal.name;
  const side = signal.side || 'Buy';
  const priceLabel = document.querySelector('#signal-chart-price');
  priceLabel.textContent = side + ' signal · ' + signal.price;
  priceLabel.className = side === 'Sell' ? 'sell-key' : 'buy-key';
  document.querySelector('#signal-chart-time').textContent = signalDate.format(new Date(signal.date)) + ' · ' + signal.time + ' CET';
  historyChart.setAttribute('aria-label', 'Illustrative one-year weekly price line for ' + signal.ticker + ', ending at the selected ' + side.toLowerCase() + ' signal at ' + signal.price);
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
  // Group the simulated sessions into weeks, ending on the signal weekday.
  const weekday = new Date(signal.date).getUTCDay();
  const lastWeekDays = weekday === 0 ? 5 : Math.min(weekday, 5);
  const weeklyPrices = [];
  for (let end = values.length; end > 0;) {
    weeklyPrices.unshift(values[end - 1]);
    end -= end === values.length ? lastWeekDays : 5;
  }
  const min = Math.min(...weeklyPrices);
  const range = Math.max(...weeklyPrices) - min;
  const right = width - 58;
  const bottom = height - 23;
  const xAt = i => 8 + i * (right - 8) / (weeklyPrices.length - 1);
  const yAt = price => bottom - (price - min) / range * (bottom - 14);
  ctx.strokeStyle = '#343746';
  ctx.fillStyle = '#a9adc0';
  ctx.lineWidth = 1;
  ctx.font = '11px system-ui';
  for (let i = 0; i <= 3; i++) {
    const y = bottom - i * (bottom - 14) / 3;
    ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(right, y); ctx.stroke();
    ctx.fillText(currency + Math.round(min + range * i / 3).toLocaleString('en-US'), right + 12, y + 4);
  }
  const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', year: '2-digit', timeZone: 'UTC' });
  for (const fraction of [0, .5, 1]) {
    const date = new Date(Date.parse(signal.date) - Math.round(365 * (1 - fraction)) * 86400000);
    ctx.textAlign = fraction === 0 ? 'left' : fraction === 1 ? 'right' : 'center';
    ctx.fillText(monthLabel.format(date), 8 + (right - 8) * fraction, height - 5);
  }
  ctx.strokeStyle = '#e3e5ee';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xAt(0), yAt(weeklyPrices[0]));
  for (let i = 1; i < weeklyPrices.length; i++) {
    ctx.lineTo(xAt(i), yAt(weeklyPrices[i]));
  }
  ctx.stroke();
  const x = xAt(weeklyPrices.length - 1);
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
  signalHistoryPoints = weeklyPrices.map((price, index) => ({
    x: xAt(index), y: yAt(price), price,
    date: new Date(Date.parse(signal.date) - (weeklyPrices.length - 1 - index) * 7 * 86400000),
    currency
  }));
  hideSignalHover();
}
const signalTooltip = document.querySelector('#signal-tooltip');
const signalHoverMarker = document.querySelector('#signal-hover-marker');
function showSignalTooltip(event) {
  if (!signalHistoryPoints.length) return;
  const rect = historyChart.getBoundingClientRect();
  const pointerX = event.clientX - rect.left;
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
window.addEventListener('resize', () => { if (selectedSignal) drawSignalHistory(selectedSignal); });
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
document.querySelector('#alert-example').onclick = () => show('WhatsApp alerts', 'Sign-up is not available in this preview yet. A typical alert would say: ASML · Buy signal · 10:15 CET.');
document.querySelector('#founder-whatsapp').onclick = () => show('WhatsApp community', 'The community invitation link will be available soon.');
document.querySelector('#faq-community').onclick = () => show('WhatsApp community', 'The community invitation link will be available soon.');
render();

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
new IntersectionObserver(entries => {
  signalsVisible = entries[0].isIntersecting;
}, { threshold: 0.1 }).observe(signalSection);

signalSection.addEventListener('pointerdown', () => { rotationPaused = true; });
signalSection.addEventListener('focusin', () => { rotationPaused = true; });
signalSection.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') rotationPaused = true;
});

setInterval(() => {
  if (!signalsVisible || document.hidden || rotationPaused || reducedSignalMotion.matches || visibleSignals.length < 2) return;
  const next = (visibleSignals.indexOf(selectedSignal) + 1) % visibleSignals.length;
  selectedSignal = visibleSignals[next];
  render();
}, 5000);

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
  timeline.closest('.comparison-visual').querySelector('.example-heading span').textContent =
    'Illustrative comparison · ' + period;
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

performanceBody.querySelector('.performance-period').click();
