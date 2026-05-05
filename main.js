import './style.css'

// Form submission handler
document.querySelector('.contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your message! This is a demo.');
  e.target.reset();
});
