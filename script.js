document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveNav(targetName) {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-nav') === targetName);
    });
  }

  const currentPath = window.location.pathname.toLowerCase();

  if (currentPath.includes('portofolio') || currentPath.includes('portfolio')) {
    setActiveNav('portofolio');
    return;
  }

  if (currentPath.includes('contact') || currentPath.includes('kontak')) {
    setActiveNav('contact');
    return;
  }

  const homeSection = document.getElementById('home');
  const aboutSection = document.getElementById('about');

  if (homeSection && aboutSection) {
    const updateActiveOnScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      if (scrollPosition >= aboutSection.offsetTop) {
        setActiveNav('about');
      } else {
        setActiveNav('home');
      }
    };

    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    updateActiveOnScroll();

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-nav');
      if (target === 'home' || target === 'about') {
        link.addEventListener('click', (e) => {
          const section = document.getElementById(target);
          if (section) {
            e.preventDefault();
            section.scrollIntoView({ behavior: 'smooth' });
            setActiveNav(target);
            history.replaceState(null, '', `#${target}`);
          }
        });
      }
    });
  }
});

