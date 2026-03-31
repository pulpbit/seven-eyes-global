// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
}

// Smooth scrolling for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.86;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) el.classList.add('show');
  });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Contact form validation (client-side)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const setError = (id, message) => {
      const field = document.getElementById(id);
      if (!field) return;
      const small = field.parentElement.querySelector('.error');
      small.textContent = message;
      valid = false;
    };
    // Clear errors
    form.querySelectorAll('.error').forEach(s => s.textContent = '');

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();

    if (!name) setError('name', 'Please enter your name.');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) setError('email', 'Enter a valid email.');
    if (phone.length < 6) setError('phone', 'Enter a valid phone number.');
    if (message.length < 10) setError('message', 'Message should be at least 10 characters.');

    if (valid) {
      form.reset();
      alert('Thank you. We have received your request and will reply within one business day.');
    }
  });
}
