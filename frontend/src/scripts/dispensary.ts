const COPY_DEFAULT_HTML =
  '<span class="copy-label block whitespace-normal"><span class="block text-xl">ADD TO CART</span><span class="block text-sm opacity-90 mt-1">COPY COMMAND</span></span>';

const COPY_FLASH_HTML =
  '<span class="copy-label block whitespace-normal"><span class="block text-xl">BAGGED!</span><span class="block text-sm opacity-90 mt-1">COMMAND COPIED</span></span>';

const COPY_ERROR_HTML =
  '<span class="copy-label block whitespace-normal"><span class="block text-xl">SCAN FAILED</span><span class="block text-sm opacity-90 mt-1">CLIPBOARD BLOCKED</span></span>';

const COPY_INLINE_FLASH = 'Copied!';
const COPY_INLINE_ERROR = 'Blocked';
const COPY_INLINE_DEFAULT = 'Copy';

function flashCardButton(btn: HTMLButtonElement, ok: boolean): void {
  const label = btn.querySelector<HTMLElement>('.copy-label');
  if (!label) return;

  const isInline = btn.classList.contains('px-2');
  const original = label.innerHTML;
  const originalText = label.textContent ?? '';

  if (isInline) {
    label.textContent = ok ? COPY_INLINE_FLASH : COPY_INLINE_ERROR;
  } else if (btn.classList.contains('copy-trigger') && !isInline) {
    btn.innerHTML = ok ? COPY_FLASH_HTML : COPY_ERROR_HTML;
  } else {
    label.innerHTML = ok ? COPY_INLINE_FLASH : COPY_INLINE_ERROR;
  }

  window.setTimeout(() => {
    const currentLabel = btn.querySelector<HTMLElement>('.copy-label');
    if (!currentLabel) return;
    if (isInline) {
      currentLabel.textContent = originalText || COPY_INLINE_DEFAULT;
    } else {
      btn.innerHTML = COPY_DEFAULT_HTML;
    }
  }, ok ? 1200 : 1400);
}

function initDispensary(): void {
  const searchInput = document.getElementById('search-bar') as HTMLInputElement | null;
  const logDisplay = document.getElementById('log-display');
  const meterFill = document.getElementById('meter-fill');
  const meterValue = document.getElementById('meter-value');
  const carousel = document.getElementById('ad-carousel');
  const noResults = document.getElementById('no-results');

  let currentToxicity = 0;

  if (carousel) {
    let currentAd = 0;
    window.setInterval(() => {
      currentAd = (currentAd + 1) % 3;
      carousel.style.transform = `translateX(-${currentAd * 33.333}%)`;
    }, 4000);
  }

  function formatMeter(value: number): string {
    return `${value.toFixed(2)} MG LOADED`;
  }

  function addLog(itemName: string, mg: number): void {
    if (!logDisplay) return;
    const entry = document.createElement('div');
    entry.className = 'border-b-2 border-dashed border-term-blue pb-2 mb-2 text-base';
    const price = `$${(mg * 0.45 + 1.99).toFixed(2)}`;
    entry.innerHTML = `
      <div class="flex justify-between font-bold">
        <span>1x ${escapeHtml(itemName)}</span>
        <span>${price}</span>
      </div>
      <div class="text-xs opacity-80 mt-1">BARCODE: ${Math.floor(Math.random() * 90000000 + 10000000)}</div>
    `;
    logDisplay.prepend(entry);
  }

  function updateMonitor(mg: number): void {
    if (!meterFill || !meterValue) return;
    const impact = Math.min((mg / 30) * 28, 40);
    currentToxicity = Math.min(currentToxicity + impact, 100);

    meterFill.style.height = `${currentToxicity}%`;
    meterValue.textContent = formatMeter(currentToxicity);

    if (currentToxicity > 85) {
      meterFill.style.background = 'var(--color-term-red)';
      meterValue.style.color = 'var(--color-term-red)';
    } else {
      meterFill.style.background = 'var(--color-term-blue)';
      meterValue.style.color = 'var(--color-term-blue)';
    }
  }

  function escapeHtml(text: string): string {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
    };
    return text.replace(/[&<>"]/g, (ch) => map[ch] ?? ch);
  }

  function injectCommand(cmd: string, mg: number, btn: HTMLButtonElement, name: string): void {
    void navigator.clipboard
      .writeText(cmd)
      .then(() => {
        addLog(name.toUpperCase(), mg);
        updateMonitor(mg);
        flashCardButton(btn, true);
      })
      .catch(() => {
        flashCardButton(btn, false);
      });
  }

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const btn = target.closest('.copy-trigger') as HTMLButtonElement | null;
    if (!btn) return;

    const cmd = btn.dataset.cmd;
    const mg = Number(btn.dataset.mg ?? '0');
    const name = btn.dataset.name ?? btn.dataset.cmd ?? 'command';
    if (!cmd) return;

    event.preventDefault();
    injectCommand(cmd, Number.isNaN(mg) ? 0 : mg, btn, name);
  });

  function applySearch(query: string): void {
    const q = query.trim().toLowerCase();
    const cards = document.querySelectorAll<HTMLElement>('.skill-card');
    let visible = 0;
    cards.forEach((card) => {
      const blob = card.dataset.search ?? '';
      const match = q === '' || blob.includes(q);
      card.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });
    if (noResults) {
      noResults.classList.toggle('hidden', visible !== 0 || cards.length === 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      const input = event.target as HTMLInputElement;
      applySearch(input.value);
    });
  }

  if (logDisplay) {
    const entry = document.createElement('div');
    entry.className = 'text-center font-bold text-sm opacity-80 mb-4';
    entry.innerHTML = 'CASHIER: AUTO-AGENT<br/>TERM: 01<br/>-----------------';
    logDisplay.appendChild(entry);
  }
}

document.addEventListener('DOMContentLoaded', initDispensary);
