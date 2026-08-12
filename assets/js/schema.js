/**
 * PÃO QUENTE — SCHEMA.ORG JSON-LD STRUCTURED DATA INJECTOR
 */

document.addEventListener('DOMContentLoaded', () => {
  injectBakerySchema();
  injectBreadcrumbSchema();
});

/**
 * Inject Bakery / FoodEstablishment Schema.org JSON-LD
 */
function injectBakerySchema() {
  const bakerySchema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": "https://paoquente.com.br/#bakery",
    "name": "Pão Quente",
    "image": "https://paoquente.com.br/assets/images/hero-cake.jpg",
    "logo": "https://paoquente.com.br/assets/images/logo.png",
    "url": "https://paoquente.com.br/",
    "telephone": "+55 64 93317-1344",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Z, Qd. 4, Lote 44",
      "addressLocality": "Caldas Novas",
      "addressRegion": "GO",
      "postalCode": "75681-642",
      "addressCountry": "BR"
    },
    "servesCuisine": [
      "Padaria",
      "Confeitaria Artesanal",
      "Bolos",
      "Salgados",
      "Café"
    ]
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(bakerySchema, null, 2);
  document.head.appendChild(script);
}

/**
 * Inject BreadcrumbList Schema.org JSON-LD dynamically based on current page URL
 */
function injectBreadcrumbSchema() {
  const path = window.location.pathname;
  let pageName = '';

  if (path.includes('sobre')) pageName = 'Sobre a Pão Quente';
  else if (path.includes('contato')) pageName = 'Contato';
  else if (path.includes('localizacao')) pageName = 'Localização';
  else if (path.includes('politica-de-privacidade')) pageName = 'Política de Privacidade';
  else if (path.includes('termos-de-uso')) pageName = 'Termos de Uso';
  else return;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://paoquente.com.br/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": pageName,
        "item": window.location.href
      }
    ]
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(breadcrumbSchema, null, 2);
  document.head.appendChild(script);
}
