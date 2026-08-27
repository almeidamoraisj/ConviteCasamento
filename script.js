/* =========================================================
   ELANY & LUCAS — script.js
   Abrir envelope · contagem regressiva · modal de RSVP
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------
     DATA DO CASAMENTO — edite aqui para trocar
     Formato: 'AAAA-MM-DDTHH:MM:00-03:00'
  ------------------------------------------------- */
  const WEDDING_DATE = new Date('2026-11-07T16:30:00-03:00');

  /* -------------------------------------------------
     ABRIR O ENVELOPE
  ------------------------------------------------- */
  const cover = document.getElementById('cover');
  const tapToOpen = document.getElementById('tapToOpen');
  document.body.classList.add('no-scroll');

  function openEnvelope(){
    if (cover.classList.contains('is-open')) return;
    cover.classList.add('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      cover.classList.add('is-hidden');
    }, 900);
  }

  tapToOpen.addEventListener('click', openEnvelope);
  cover.addEventListener('click', openEnvelope);

  /* -------------------------------------------------
     DATA NO TOPO (dd / mm / yy / hora)
  ------------------------------------------------- */
  const pad2 = n => String(n).padStart(2, '0');
  const ddEl = document.getElementById('dd');
  const mmEl = document.getElementById('mm');
  const yyEl = document.getElementById('yy');
  const hhEl = document.getElementById('hh');

  if (ddEl){
    ddEl.textContent = pad2(WEDDING_DATE.getDate());
    mmEl.textContent = pad2(WEDDING_DATE.getMonth() + 1);
    yyEl.textContent = String(WEDDING_DATE.getFullYear()).slice(-2);
    hhEl.textContent = pad2(WEDDING_DATE.getHours()) + ':' + pad2(WEDDING_DATE.getMinutes());
  }

  /* -------------------------------------------------
     CONTAGEM REGRESSIVA
  ------------------------------------------------- */
  const cdDays  = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMin   = document.getElementById('cd-min');
  const cdSec   = document.getElementById('cd-sec');

  function tickCountdown(){
    let diff = WEDDING_DATE - new Date();

    if (diff <= 0){
      cdDays.textContent = '00'; cdHours.textContent = '00';
      cdMin.textContent = '00'; cdSec.textContent = '00';
      clearInterval(countdownTimer);
      return;
    }

    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    diff -= minutes * 60000;
    const seconds = Math.floor(diff / 1000);

    cdDays.textContent = pad2(days);
    cdHours.textContent = pad2(hours);
    cdMin.textContent = pad2(minutes);
    cdSec.textContent = pad2(seconds);
  }

  tickCountdown();
  const countdownTimer = setInterval(tickCountdown, 1000);

  /* -------------------------------------------------
     MODAL DE RSVP
  ------------------------------------------------- */
  const modal = document.getElementById('rsvpModal');
  const openBtn = document.getElementById('rsvpOpen');
  const closeBtn = document.getElementById('rsvpClose');
  const backdrop = document.getElementById('rsvpBackdrop');
  const form = document.getElementById('rsvpForm');
  const formWrap = document.getElementById('rsvpFormWrap');
  const successBox = document.getElementById('rsvpSuccess');
  const successText = document.getElementById('rsvpSuccessText');
  const guestsField = document.getElementById('guestsField');

  function openModal(){
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal(){
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  function setError(fieldName, message){
    const el = form.querySelector(`[data-error-for="${fieldName}"]`);
    if (el) el.textContent = message || '';
  }

  function toggleGuestsVisibility(){
    const checked = form.querySelector('input[name="presenca"]:checked');
    guestsField.style.display = (checked && checked.value === 'sim') ? '' : 'none';
  }
  form.querySelectorAll('input[name="presenca"]').forEach(radio => {
    radio.addEventListener('change', toggleGuestsVisibility);
  });
  toggleGuestsVisibility();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const nome = form.nome.value.trim();
    const presenca = form.querySelector('input[name="presenca"]:checked');

    setError('nome', ''); setError('presenca', '');

    if (nome.length < 2){ setError('nome', 'Digite seu nome.'); valid = false; }
    if (!presenca){ setError('presenca', 'Selecione uma opção.'); valid = false; }
    if (!valid) return;

    // Ponto de integração: troque este console.log por um fetch() para
    // seu backend, planilha (Google Sheets), Formspree, WhatsApp API, etc.
    console.log('RSVP recebido:', {
      nome,
      presenca: presenca.value,
      acompanhantes: guestsField.style.display === 'none' ? 0 : form.acompanhantes.value
    });

    const firstName = nome.split(' ')[0];
    successText.textContent = presenca.value === 'sim'
      ? `Obrigado, ${firstName}! Sua presença foi confirmada.`
      : `Sentiremos sua falta, ${firstName}. Obrigado por nos avisar.`;

    formWrap.hidden = true;
    successBox.hidden = false;
  });

});
