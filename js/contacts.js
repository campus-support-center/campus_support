import { ADMIN_EMAIL, WHATSAPP_NUMBER, FACEBOOK_URL } from './config.js';

/**
 * Initialize contact information from config
 * Updates all hardcoded contact values in the DOM
 */
export function initializeContacts() {
  // Update WhatsApp link and display value
  const whatsappLink = document.querySelector('a[href^="https://wa.me/"]');
  if (whatsappLink) {
    const whatsappNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
    whatsappLink.href = `https://wa.me/${whatsappNumber}`;
    const whatsappValue = whatsappLink.querySelector('.contact-item-value');
    if (whatsappValue) {
      whatsappValue.textContent = WHATSAPP_NUMBER;
    }
  }

  // Update Email link and display value
  const emailLink = document.querySelector('a[href^="mailto:"]');
  if (emailLink) {
    emailLink.href = `mailto:${ADMIN_EMAIL}`;
    const emailValue = emailLink.querySelector('.contact-item-value');
    if (emailValue) {
      emailValue.textContent = ADMIN_EMAIL;
    }
  }

  // Update Phone link and display value
  const phoneLink = document.querySelector('a[href^="tel:"]');
  if (phoneLink) {
    phoneLink.href = `tel:${WHATSAPP_NUMBER}`;
    const phoneValue = phoneLink.querySelector('.contact-item-value');
    if (phoneValue) {
      phoneValue.textContent = WHATSAPP_NUMBER;
    }
  }

  // Update Facebook link
  const facebookLink = document.querySelector('a[href*="facebook.com"]');
  if (facebookLink) {
    facebookLink.href = FACEBOOK_URL;
  }
}
