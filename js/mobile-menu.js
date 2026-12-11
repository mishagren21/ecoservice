// =========================================================
// MOBILE MENU — бургер-меню і шторка "Связаться"
// Один файл для всіх сторінок. Бургер з'являється тоді,
// коли посилання хедера перестають вміщатися в один рядок.
// =========================================================

// ---------- контакти (заміни на реальні, де стоїть TODO) ----------
const PHONE = '+74957556983';
const PHONE_LABEL = '+7495 755 69 83';

const CONTACTS = [
  {
    label: PHONE_LABEL,
    href: `tel:${PHONE}`,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>`,
  },
  {
    label: 'Viber',
    href: `viber://chat?number=${encodeURIComponent(PHONE)}`,
    img: new URL('../img/viber.png', import.meta.url).href,
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${PHONE.replace(/\D/g, '')}`,
    img: new URL('../img/wa.png', import.meta.url).href,
  },
  {
    label: 'Messenger',
    href: '#', // TODO: посилання на сторінку Facebook, напр. https://m.me/НАЗВА_СТОРІНКИ
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.4 3.7 7.1V22l3.4-1.9c.9.3 1.9.4 2.9.4 5.5 0 10-4.1 10-9.2S17.5 2 12 2z"/><path d="M6.5 13.5l3.5-3.7 2.3 2.4 3.4-2.4-3.5 3.7-2.2-2.4z"/></svg>`,
  },
  {
    label: 'Telegram',
    href: '#', // TODO: посилання на Telegram, напр. https://t.me/НІКНЕЙМ
    img: new URL('../img/telegram.png', import.meta.url).href,
  },
];

const ICON_CLOSE = `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

// ---------- елементи сторінки ----------
const header = document.querySelector('header');
const nav = header?.querySelector('.nav');

if (header && nav) {
  header.classList.add('mm-header');

  // посилання з хедера (без телефону) — ті самі будуть у меню
  const links = [...nav.querySelectorAll(':scope > a')];
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const linksHtml = links.map(a => {
    const href = a.getAttribute('href');
    const isCurrent = href && href.replace('./', '') === currentPage;
    return `<a href="${href}"${isCurrent ? ' aria-current="page"' : ''}>${a.textContent.trim()}</a>`;
  }).join('');

  // ---------- кнопки в компактному хедері ----------
  header.insertAdjacentHTML('beforeend', `
    <div class="mm-actions">
      <button class="mm-contact-btn" type="button" data-mm-contacts>Связаться</button>
      <button class="mm-burger" type="button" aria-label="Открыть меню" aria-controls="mmMenu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>`);

  // ---------- меню і шторка ----------
  document.body.insertAdjacentHTML('beforeend', `
    <dialog class="mm-menu" id="mmMenu" aria-label="Меню">
      <button class="mm-close" type="button" aria-label="Закрыть меню">${ICON_CLOSE}</button>
      <nav class="mm-menu__links">${linksHtml}</nav>
      <div class="mm-menu__buttons">
        <button class="mm-btn mm-btn--primary" type="button" data-order>Заказать Услугу</button>
        <button class="mm-btn mm-btn--soft" type="button" data-mm-contacts>Связаться</button>
      </div>
    </dialog>

    <dialog class="mm-sheet" id="mmSheet" aria-label="Связаться с нами">
      <button class="mm-sheet__handle" type="button" aria-label="Закрыть">
        <svg viewBox="0 0 34 10" aria-hidden="true"><path d="M2 2l15 6 15-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
      </button>
      <div class="mm-sheet__body">
        ${CONTACTS.map(c => `
          <a class="mm-btn mm-btn--soft" href="${c.href}"${c.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>
            ${c.img ? `<span class="mm-ico"><img src="${c.img}" alt=""></span>` : c.icon}
            <span>${c.label}</span>
          </a>`).join('')}
        <div class="mm-sheet__divider"></div>
        <button class="mm-btn mm-btn--primary" type="button" data-order>Заказать Услугу</button>
      </div>
    </dialog>`);

  const burger = header.querySelector('.mm-burger');
  const menu = document.getElementById('mmMenu');
  const sheet = document.getElementById('mmSheet');

  // ---------- відкриття / закриття ----------
  const lock = () => document.documentElement.classList.add('mm-lock');
  const unlockIfNoneOpen = () => {
    if (!menu.open && !sheet.open) document.documentElement.classList.remove('mm-lock');
  };

  function openMenu() {
    lock();
    menu.showModal();
    burger.setAttribute('aria-expanded', 'true');
  }

  function openSheet() {
    if (menu.open) menu.close();
    lock();
    sheet.showModal();
  }

  burger.addEventListener('click', openMenu);
  menu.querySelector('.mm-close').addEventListener('click', () => menu.close());
  sheet.querySelector('.mm-sheet__handle').addEventListener('click', () => sheet.close());

  menu.addEventListener('close', () => {
    burger.setAttribute('aria-expanded', 'false');
    unlockIfNoneOpen();
  });
  sheet.addEventListener('close', unlockIfNoneOpen);

  document.querySelectorAll('[data-mm-contacts]').forEach(btn => btn.addEventListener('click', openSheet));

  // клік по затемненню навколо шторки закриває її
  sheet.addEventListener('click', (e) => {
    if (e.target !== sheet) return;
    const r = sheet.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) sheet.close();
  });

  // "Заказать Услугу" в меню/шторці: спершу закриваємо їх,
  // далі діалог заявки відкриває js/order-modal.js
  [menu, sheet].forEach(d => d.querySelectorAll('[data-order]').forEach(btn => {
    btn.addEventListener('click', () => d.close());
  }));

  // перехід за посиланням у меню (зокрема якір "#") — закриваємо меню
  menu.querySelectorAll('.mm-menu__links a').forEach(a => a.addEventListener('click', () => menu.close()));

  // ---------- чи вміщаються посилання ----------
  function updateCollapse() {
    header.classList.remove('is-collapsed');
    const overflows = header.scrollWidth > header.clientWidth + 1;
    header.classList.toggle('is-collapsed', overflows);

    // якщо хедер знову широкий — меню і шторка не потрібні
    if (!overflows) {
      if (menu.open) menu.close();
      if (sheet.open) sheet.close();
    }
  }

  let frame;
  const scheduleUpdate = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(updateCollapse);
  };

  updateCollapse();
  window.addEventListener('resize', scheduleUpdate);
  document.fonts?.ready.then(scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
}
