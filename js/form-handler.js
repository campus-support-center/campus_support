import { EMAILJS_CONFIG, ADMIN_EMAIL } from './config.js';

// ============================================
// DOM Elements
// ============================================
const contactForm = document.getElementById('contactForm');
const scrollBtn = document.getElementById('scrollTop');
const toast = document.getElementById('toast');

// ============================================
// EmailJS Initialization
// ============================================
if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  console.log('✅ EmailJS initialized');
}

// ============================================
// Toast Notification
// ============================================
function showToast(message, duration = 3500) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ============================================
// Form Handler
// ============================================
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.form-submit');
  const originalHTML = btn.innerHTML;

  // Get form values
  const name = document.getElementById('name')?.value || 'Student';
  const email = document.getElementById('email')?.value || '';
  const subject = document.getElementById('subject')?.value || 'Inquiry';
  const message = document.getElementById('message')?.value || '';

  // Validate
  if (!email) {
    showToast('❌ Please enter your email address');
    return;
  }

  // Loading state
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

  try {
    // ⚠️ Using YOUR working format
    const templateParams = {
      name: name,
      subject: subject,
      email: email,
      message: message
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.ADMIN_TEMPLATE_ID,
      templateParams
    );

    if (response.status === 200) {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
      btn.style.background = '#10b981';
      showToast('✅ Message received! We\'ll reply within 24 hours.');
      form.reset();
    }
  } catch (error) {
    console.error('Email send failed:', error);
    btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Error Sending';
    btn.style.background = '#ef4444';
    showToast('❌ Error sending message. Please try again.');
  } finally {
    // Reset button after delay
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }
}

// ============================================
// Event Listeners
// ============================================
contactForm?.addEventListener('submit', handleSubmit);
scrollBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Show/hide scroll button
window.addEventListener('scroll', () => {
  if (scrollBtn) {
    scrollBtn.classList.toggle('visible', window.scrollY > 300);
  }
});

console.log('🚀 Campus Support Center ready');