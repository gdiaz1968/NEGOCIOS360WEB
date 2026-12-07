// Punto de integración para futuras herramientas de analítica o marketing.
// No cargar scripts de terceros desde este archivo hasta implementar y verificar
// el consentimiento específico, los proveedores y la información legal aplicable.
export function getPrivacyPreferences() {
  try {
    return JSON.parse(localStorage.getItem('negocios360-privacy-preferences') || 'null');
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent() {
  return getPrivacyPreferences()?.analytics === true;
}

export function hasMarketingConsent() {
  return getPrivacyPreferences()?.marketing === true;
}
