/**
 * PÃO QUENTE — FRONTEND FORM VALIDATION & SECURITY
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactFormValidation();
});

function initContactFormValidation() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  const messageInput = document.getElementById('form-message');
  const feedbackContainer = document.getElementById('form-feedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset previous feedback
    feedbackContainer.className = 'form-feedback';
    feedbackContainer.style.display = 'none';
    feedbackContainer.textContent = '';

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    // Validation checks
    if (!name || name.length < 2) {
      showError('Por favor, informe seu nome completo.');
      if (nameInput) nameInput.focus();
      return;
    }

    if (!phone || phone.length < 8) {
      showError('Por favor, informe um telefone/WhatsApp válido.');
      if (phoneInput) phoneInput.focus();
      return;
    }

    if (!message || message.length < 5) {
      showError('Por favor, digite sua mensagem.');
      if (messageInput) messageInput.focus();
      return;
    }

    // Success response and WhatsApp redirect
    showSuccess('Mensagem enviada com sucesso! Redirecionando para o WhatsApp da Pão Quente...');

    const formattedMessage = `Olá! Meu nome é *${name}* (Tel: ${phone}).\n\nMensagem: ${message}`;
    const whatsappUrl = `https://wa.me/5564933171344?text=${encodeURIComponent(formattedMessage)}`;

    setTimeout(() => {
      contactForm.reset();
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 1500);
  });

  function showError(msg) {
    feedbackContainer.textContent = msg;
    feedbackContainer.className = 'form-feedback error';
  }

  function showSuccess(msg) {
    feedbackContainer.textContent = msg;
    feedbackContainer.className = 'form-feedback success';
  }
}
