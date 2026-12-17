const backBtn = document.getElementById('backBtn');

backBtn.addEventListener('click', () => {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = 'portofolio.html';
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.project-header, .project-content, .tech-section');
  
  sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(16px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

    setTimeout(() => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, 120 * index);
  });
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();

  formStatus.textContent = `Terima kasih, ${nama}! Pesanmu berhasil dikirim.`;
  contactForm.reset();

  setTimeout(() => {
    formStatus.textContent = '';
  }, 5000);
});