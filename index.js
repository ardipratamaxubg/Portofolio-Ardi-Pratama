document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }
  const heroWrapper = document.getElementById('heroImageWrapper');

  if (heroWrapper) {
    const innerRadius = 42;
    const outerRadius = 115;

    const updateSpotlight = (clientX, clientY) => {
      const rect = heroWrapper.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      heroWrapper.style.setProperty('--spot-x', `${x}px`);
      heroWrapper.style.setProperty('--spot-y', `${y}px`);
    };

    heroWrapper.addEventListener('mouseenter', (e) => {
      heroWrapper.classList.add('is-hovering');
      heroWrapper.style.setProperty('--spot-inner', `${innerRadius}px`);
      heroWrapper.style.setProperty('--spot-outer', `${outerRadius}px`);
      updateSpotlight(e.clientX, e.clientY);
    });

    heroWrapper.addEventListener('mousemove', (e) => {
      updateSpotlight(e.clientX, e.clientY);
    });

    heroWrapper.addEventListener('mouseleave', () => {
      heroWrapper.classList.remove('is-hovering');
      heroWrapper.style.setProperty('--spot-inner', '0px');
      heroWrapper.style.setProperty('--spot-outer', '0px');
    });
  }

  const timelines = document.querySelectorAll('.timeline');

  timelines.forEach((timeline) => {
    const items = timeline.querySelectorAll('.timeline-item');
    if (items.length === 0) return;

    items[0].classList.add('is-active');

    items.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        items.forEach((el) => el.classList.remove('is-active'));
        item.classList.add('is-active');
      });

      item.addEventListener('click', () => {
        items.forEach((el) => el.classList.remove('is-active'));
        item.classList.add('is-active');
      });
    });
  });
});
