/**
 * PÃO QUENTE — CONTEXTUAL WHATSAPP INTEGRATION
 */

const OFFICIAL_WHATSAPP_NUMBER = '5564933171344';

document.addEventListener('DOMContentLoaded', () => {
  initContextualWhatsAppButtons();
});

/**
 * Generate properly encoded contextual WhatsApp order links
 * @param {string} productName - Product name to order
 * @returns {string} Encoded WhatsApp URL
 */
function createWhatsAppOrderUrl(productName) {
  const greeting = `Olá! Gostaria de fazer um pedido de: *${productName}*. Podem me passar mais informações?`;
  return `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;
}

/**
 * Bind product contextual buttons across Cardápio and Home sections
 */
function initContextualWhatsAppButtons() {
  const orderButtons = document.querySelectorAll('[data-whatsapp-product]');

  orderButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const productName = button.getAttribute('data-whatsapp-product');
      if (productName) {
        e.preventDefault();
        const targetUrl = createWhatsAppOrderUrl(productName);
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      }
    });
  });
}
