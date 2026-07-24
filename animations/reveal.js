/* ScrollTrigger Staggered Card & List Reveals Animation Module */
document.addEventListener('DOMContentLoaded', () => {
  const isMobile = window.innerWidth < 768;
  
  // Stagger reveal for feature cards, course grid items, slides
  const cardContainers = document.querySelectorAll('.slide, .crs-track, .features-grid, .partners-grid, .services-grid, .uni-stat-grid');
  
  cardContainers.forEach(container => {
    let cards = container.querySelectorAll('.crs-card, .feature-box, .partner-card, .svc-card, .slide-title, .slide-desc, .highlight-box, .fee-blocks, .uni-stat');
    
    if (cards.length > 0) {
      gsap.from(cards, {
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: isMobile ? 40 : 60,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        onStart: () => cards.forEach(c => { c.style.setProperty('transition', 'none', 'important'); }),
        onComplete: () => cards.forEach(c => { c.style.removeProperty('transition'); })
      });
    }

    // Checklist Stagger
    const listItems = container.querySelectorAll('.slide-list li, .checklist li');
    if (listItems.length > 0) {
      gsap.from(listItems, {
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: isMobile ? -15 : -30,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        onStart: () => listItems.forEach(i => { i.style.setProperty('transition', 'none', 'important'); }),
        onComplete: () => listItems.forEach(i => { i.style.removeProperty('transition'); })
      });
    }
  });
});
