// =========================================================
// ORDER MODAL — повноекранний діалог "Заказать услугу"
// Один файл для всіх сторінок: створює розмітку діалогу і
// відкриває його з будь-якої кнопки з атрибутом data-order
// (або просто з текстом "Заказать услугу").
//
// data-order="deratization" — діалог відкриється з уже
// відміченою послугою (dezinfection | deratization | desinsection | other)
// =========================================================

const SERVICES = [
  { id: 'dezinfection', label: 'Дезинфекция',   icon: new URL('../img/virus.png', import.meta.url).href },
  { id: 'deratization', label: 'Дератизация',   icon: new URL('../img/muis.png',  import.meta.url).href },
  { id: 'desinsection', label: 'Дезинсекция',   icon: new URL('../img/unitt.png', import.meta.url).href },
  { id: 'other',        label: 'Другие услуги', icon: null },
];

const ROOM_TYPES = ['Квартира', 'Частный дом', 'Офис', 'Склад', 'Производство', 'Магазин / кафе', 'Другое'];

const ORDER_BTN_TEXT = 'заказать услугу';

// ---------- розмітка ----------

function serviceCard({ id, label, icon }) {
  return `
    <label class="om-service">
      <input type="checkbox" name="services" value="${id}">
      <span class="om-service__box" aria-hidden="true"></span>
      <span class="om-service__text">${label}</span>
      ${icon ? `<img class="om-service__icon" src="${icon}" alt="">` : ''}
    </label>`;
}

function field({ name, label, type = 'text', autocomplete = '', required = false, inputmode = '', full = false }) {
  return `
    <label class="om-field${full ? ' om-field--full' : ''}">
      <span class="om-field__label">${label}${required ? ' *' : ''}</span>
      <input class="om-field__control" type="${type}" name="${name}" placeholder="${label}${required ? ' *' : ''}"
        ${autocomplete ? `autocomplete="${autocomplete}"` : ''}
        ${inputmode ? `inputmode="${inputmode}"` : ''}
        ${required ? 'required' : ''}>
    </label>`;
}

const template = `
  <dialog class="order-modal" id="orderModal" aria-labelledby="orderModalTitle">
    <button class="order-modal__close" type="button" aria-label="Закрыть">
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>

    <div class="order-modal__inner">

      <form class="order-modal__form" novalidate>
        <h2 class="order-modal__title" id="orderModalTitle">Выберите услугу и опишите проблему:</h2>

        <fieldset class="order-modal__services">
          <legend class="visually-hidden" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Услуги</legend>
          ${SERVICES.map(serviceCard).join('')}
        </fieldset>

        <div class="order-modal__fields">
          ${field({ name: 'firstName', label: 'Имя', autocomplete: 'given-name', required: true })}
          ${field({ name: 'lastName', label: 'Фамилия', autocomplete: 'family-name' })}
          ${field({ name: 'email', label: 'Email', type: 'email', autocomplete: 'email' })}
          ${field({ name: 'phone', label: 'Телефон', type: 'tel', autocomplete: 'tel', inputmode: 'tel', required: true })}

          <label class="om-field">
            <span class="om-field__label">Тип помещения</span>
            <select class="om-field__control" name="roomType" required>
              <option value="" disabled selected hidden>Тип помещения</option>
              ${ROOM_TYPES.map(t => `<option>${t}</option>`).join('')}
            </select>
          </label>

          ${field({ name: 'roomSize', label: 'Размер помещения в м²', type: 'number', inputmode: 'decimal' })}

          <label class="om-field om-field--full">
            <span class="om-field__label">Описание проблемы</span>
            <textarea class="om-field__control" name="description" placeholder="Описание проблемы" rows="3"></textarea>
          </label>
        </div>

        <p class="order-modal__error" role="alert" hidden></p>

        <button class="order-modal__submit" type="submit">Отправить Заявку</button>
      </form>

      <div class="order-modal__success" hidden>
        <div class="order-modal__success-icon" aria-hidden="true">✓</div>
        <h2>Заявка принята!</h2>
        <p>Спасибо! Наш менеджер свяжется с вами в ближайшее время.</p>
        <button class="order-modal__submit" type="button" data-om-close>Закрыть</button>
      </div>

    </div>
  </dialog>`;

document.body.insertAdjacentHTML('beforeend', template);

// ---------- елементи ----------

const dialog   = document.getElementById('orderModal');
const form     = dialog.querySelector('.order-modal__form');
const success  = dialog.querySelector('.order-modal__success');
const errorBox = dialog.querySelector('.order-modal__error');
const submit   = form.querySelector('.order-modal__submit');
const controls = form.querySelectorAll('.om-field__control');

// ---------- відкриття / закриття ----------

function closeMobileNav() {
  const nav = document.getElementById('mainNav');
  const burger = document.getElementById('burgerBtn');
  nav?.classList.remove('open');
  burger?.classList.remove('active');
  document.body.style.overflow = '';
}

function openOrder(serviceId) {
  resetForm();

  if (serviceId) {
    const cb = form.querySelector(`input[name="services"][value="${serviceId}"]`);
    if (cb) cb.checked = true;
  }

  closeMobileNav();
  document.documentElement.classList.add('om-lock');
  dialog.showModal();
}

function closeOrder() {
  dialog.close();
}

dialog.addEventListener('close', () => {
  document.documentElement.classList.remove('om-lock');
});

dialog.querySelector('.order-modal__close').addEventListener('click', closeOrder);
dialog.querySelector('[data-om-close]').addEventListener('click', closeOrder);
// Esc закриває <dialog> автоматично

// кнопки "Заказать услугу" — делегування, тож працює і для кнопок,
// які з'являться на сторінці пізніше
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-order], button, a');
  if (!btn || dialog.contains(btn)) return;

  const byAttr = btn.hasAttribute('data-order');
  const byText = btn.textContent.trim().toLowerCase() === ORDER_BTN_TEXT;
  if (!byAttr && !byText) return;

  e.preventDefault();
  openOrder(btn.dataset.order || '');
});

// ---------- поля ----------

function updateFilled(el) {
  el.closest('.om-field').classList.toggle('is-filled', el.value.trim() !== '');
}

controls.forEach(el => {
  el.addEventListener('input', () => {
    updateFilled(el);
    el.closest('.om-field').classList.remove('has-error');
  });
  el.addEventListener('change', () => updateFilled(el));
});

function resetForm() {
  form.reset();
  form.hidden = false;
  success.hidden = true;
  errorBox.hidden = true;
  submit.disabled = false;
  submit.textContent = 'Отправить Заявку';
  controls.forEach(el => el.closest('.om-field').classList.remove('is-filled', 'has-error'));
}

// ---------- відправка ----------

function validate() {
  const errors = [];
  const firstName = form.elements.firstName;
  const phone = form.elements.phone;
  const email = form.elements.email;

  if (!firstName.value.trim()) errors.push([firstName, 'имя']);

  const digits = phone.value.replace(/\D/g, '');
  if (digits.length < 7) errors.push([phone, 'телефон']);

  if (email.value.trim() && !email.checkValidity()) errors.push([email, 'корректный email']);

  errors.forEach(([el]) => el.closest('.om-field').classList.add('has-error'));

  if (errors.length) {
    errorBox.textContent = `Пожалуйста, укажите ${errors.map(([, name]) => name).join(', ')}.`;
    errorBox.hidden = false;
    errors[0][0].focus();
    return false;
  }

  errorBox.hidden = true;
  return true;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) return;

  const data = Object.fromEntries(new FormData(form));
  data.services = [...form.querySelectorAll('input[name="services"]:checked')].map(cb => cb.value);

  submit.disabled = true;
  submit.textContent = 'Отправляем...';

  // TODO: тут має бути реальна відправка на сервер, наприклад:
  // fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  console.log('Заявка:', data);

  setTimeout(() => {
    form.hidden = true;
    success.hidden = false;
    dialog.scrollTop = 0;
  }, 1000);
});
