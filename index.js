const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  // initialize from localStorage
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.body.classList.add('light');
    themeToggle.textContent = '🌞';
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light');
    themeToggle.textContent = isLight ? '🌞' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// Contact form: prevent real submit (no backend) and show a friendly message
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // simple client-side validation already via required attributes
    const name = contactForm.querySelector('input[type="text"]').value || '';
    const message = contactForm.querySelector('textarea').value || '';
    // show lightweight confirmation
    alert(`Thanks ${name || 'there'} — your message was captured locally. (No backend configured.)`);
    contactForm.reset();
  });
}