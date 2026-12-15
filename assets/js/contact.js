// EmailJS: usare la chiave pubblica e un template con from_name, reply_to,
// subject e message. Il destinatario va impostato nel template del servizio.
(() => {
  'use strict';
  const config = {
    publicKey: 'eJZTR86rN1REhNQC_',
    serviceId: 'service_toqlmyu',
    templateId: 'template_25fkmpa'
  };
  const form = document.getElementById('contact-form');
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('form-status');
  const unavailable = document.getElementById('contact-unavailable');
  const ready = Object.values(config).every(value => value.trim()) &&
    typeof window.emailjs?.sendForm === 'function';
  const copy = document.documentElement.lang.startsWith('en') ? {
    limited: 'Please wait a few seconds before trying again. Your message is still here.',
    sending: 'Sending your message…',
    sent: 'Thanks for getting in touch! I’ll get back to you soon.',
    error: 'I couldn’t receive your message. Please try again or reach out on LinkedIn.'
  } : {
    limited: 'Aspetta qualche secondo prima di riprovare. Il tuo messaggio è ancora qui.',
    sending: 'Sto inviando il tuo messaggio…',
    sent: 'Grazie per avermi scritto! Ti rispondo presto.',
    error: 'Non sono riuscita a ricevere il messaggio. Riprova tra poco o scrivimi su LinkedIn.'
  };

  function show(state) {
    status.dataset.state = state;
    status.textContent = copy[state];
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!ready || button.disabled) return;

    button.disabled = true;
    show('sending');
    try {
      await window.emailjs.sendForm(config.serviceId, config.templateId, form, {
        publicKey: config.publicKey,
        limitRate: { id: 'portfolio-contact', throttle: 10000 }
      });
      form.reset();
      show('sent');
    } catch (error) {
      show(error?.status === 429 ? 'limited' : 'error');
    } finally {
      button.disabled = false;
    }
  });

  // Finché il gestore non è pronto il browser non deve inviare il modulo.
  unavailable.hidden = ready;
  button.disabled = !ready;
})();
