document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
  document.querySelector('.hero-content').classList.add('visible');

  document.querySelectorAll('#navbar .links a').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = event.target.getAttribute('href').slice(1);
      scrollToSection(target);
    });
  });

  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.classList.toggle('scroll', window.scrollY > 20);
  });
});

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  window.scrollTo({ top: section.offsetTop - 65, behavior: 'smooth' });
}

function showMessage() {
  const msg = document.createElement('div');
  msg.textContent = 'Thanks for writing! I’ll reply shortly.';
  msg.style.position = 'fixed';
  msg.style.right = '18px';
  msg.style.bottom = '18px';
  msg.style.padding = '0.75rem 1rem';
  msg.style.background = 'rgba(56, 189, 248, 0.95)';
  msg.style.color = '#0f172a';
  msg.style.borderRadius = '12px';
  msg.style.boxShadow = '0 10px 28px rgba(2, 8, 18, 0.35)';
  msg.style.zIndex = 999;
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 2600);
}
