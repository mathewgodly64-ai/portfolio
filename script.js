'use strict';

/* Typewriter — infinite loop for "Frontend Developer" */
(function initTypewriter() {
  const textEl = document.querySelector('.typewriter-text');
  if (!textEl) return;

  const text = 'Frontend Developer';
  const typeSpeed = 90;
  const deleteSpeed = 50;
  const pauseAfterType = 2000;
  const pauseAfterDelete = 500;
  let index = 0;
  let isDeleting = false;

  function tick() {
    if (!isDeleting) {
      textEl.textContent = text.slice(0, index + 1);
      index += 1;

      if (index === text.length) {
        isDeleting = true;
        setTimeout(tick, pauseAfterType);
        return;
      }
      setTimeout(tick, typeSpeed);
    } else {
      textEl.textContent = text.slice(0, index - 1);
      index -= 1;

      if (index === 0) {
        isDeleting = false;
        setTimeout(tick, pauseAfterDelete);
        return;
      }
      setTimeout(tick, deleteSpeed);
    }
  }

  tick();
})();

/* Scroll reveal on section enter */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* Active nav link on scroll */
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => navObserver.observe(section));

/* Mobile menu toggle */
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('active'));
});

/* Navbar shadow on scroll */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50
    ? '0 4px 30px rgba(0, 0, 0, 0.3)'
    : 'none';
});
