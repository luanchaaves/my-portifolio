/**
 * PROPOSTA A — EDITORIAL PREMIUM JAVASCRIPT
 * Custom cursor, subtle parallax, editorial scroll tracking
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Custom Smooth Cursor
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');

  if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
      requestAnimationFrame(animateFollower);
    }
    requestAnimationFrame(animateFollower);

    // Interactive Hover Elements
    const hoverTargets = document.querySelectorAll('a, button, .editorial-project-showcase, .portrait-canvas');
    hoverTargets.forEach(target => {
      target.addEventListener('mouseenter', () => {
        follower.style.width = '64px';
        follower.style.height = '64px';
        follower.style.borderColor = 'rgba(212, 175, 55, 0.8)';
        follower.style.background = 'rgba(212, 175, 55, 0.05)';
      });
      target.addEventListener('mouseleave', () => {
        follower.style.width = '36px';
        follower.style.height = '36px';
        follower.style.borderColor = 'rgba(255, 255, 255, 0.35)';
        follower.style.background = 'transparent';
      });
    });
  }

  // 2. Subtle Hero Photo Parallax
  const heroPhoto = document.getElementById('editorial-hero-photo');
  if (heroPhoto && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 15;
      const y = (e.clientY / innerHeight - 0.5) * 15;
      heroPhoto.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // 3. Section Reveal on Scroll
  const revealElements = document.querySelectorAll('.editorial-section, .editorial-project-showcase, .timeline-row');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });
});
