(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  const body = document.body;
  const loader = document.querySelector('.page-loader');
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress span');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const year = document.querySelector('#current-year');
  const phone = '919630258055';

  body.classList.add('js-ready');
  if (year) year.textContent = new Date().getFullYear();

  // A short, restrained logo reveal; the page remains usable if scripts fail.
  const hideLoader = () => {
    if (!loader || loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 900);
  };
  if (document.readyState === 'complete') window.setTimeout(hideLoader, reducedMotion ? 0 : 500);
  else window.addEventListener('load', () => window.setTimeout(hideLoader, reducedMotion ? 0 : 500), { once: true });
  window.setTimeout(hideLoader, 2600);

  // Mobile navigation.
  const closeMenu = () => {
    nav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    body.classList.remove('menu-open');
  };
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); }, { passive: true });

  // Product selector: one real pack photo represents all selected weights as requested.
  const variants = [...document.querySelectorAll('.variant')];
  const selectedSize = document.querySelector('#selected-size');
  const selectedPrice = document.querySelector('#selected-price');
  const productWhatsApp = document.querySelector('#product-whatsapp');
  const selectVariant = button => {
    const { size, price } = button.dataset;
    variants.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (selectedSize) selectedSize.textContent = size;
    if (selectedPrice) selectedPrice.textContent = `₹${price}`;
    if (productWhatsApp) {
      const message = `Hello Shanti Spices, I am interested in the ${size} Achaar Masala pack (MRP ₹${price}).`;
      productWhatsApp.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
  };
  variants.forEach(button => button.addEventListener('click', () => selectVariant(button)));

  // Interactive ingredient list, with descriptions deliberately limited to label facts.
  const ingredientButtons = [...document.querySelectorAll('.ingredient-chip')];
  const ingredientName = document.querySelector('#ingredient-name');
  const ingredientIndex = document.querySelector('#ingredient-index');
  const ingredientDescription = document.querySelector('#ingredient-description');
  ingredientButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      ingredientButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if (ingredientName) ingredientName.textContent = button.dataset.ingredient;
      if (ingredientIndex) ingredientIndex.textContent = `${String(index + 1).padStart(2, '0')} / ${String(ingredientButtons.length).padStart(2, '0')}`;
      if (ingredientDescription) ingredientDescription.textContent = `${button.dataset.ingredient} is listed on the Shanti Achaar Masala product label.`;
    });
  });

  // Preparation tabs: instructions and quantities follow the supplied back-of-pack copy.
  const recipeData = {
    mango: {
      kicker: 'PACK INSTRUCTIONS · MANGO',
      title: 'A mango pickle, the Shanti way.',
      description: 'The pack gives a preparation ratio for one kilogram of cut mango pieces.',
      quantities: [['1 kg', 'cut mango'], ['200 g', 'mustard oil'], ['100 g', 'Shanti masala'], ['50 g', 'salt']],
      steps: [
        ['Heat the mustard oil', 'Heat 200 grams of mustard oil, then remove it from the heat.'],
        ['Add masala and salt', 'Add 100 grams of Shanti Achaar Masala and 50 grams of salt. Stir with a spoon.'],
        ['Allow it to cool', 'Let the oil and masala mixture cool.'],
        ['Add the mango pieces', 'Add one kilogram of cut mango pieces. The pack describes this as the mango pickle preparation method.']
      ],
      tab: 'tab-mango'
    },
    lemon: {
      kicker: 'PACK NOTE · LEMON',
      title: 'A note for lemon pickle.',
      description: 'The packet gives a specific note for lemon pickle preparation.',
      quantities: [['No oil', 'as stated on pack'], ['10 g', 'ajwain per kg']],
      steps: [
        ['Do not add oil', 'The product label says not to add oil when preparing lemon pickle.'],
        ['Add ajwain', 'The label specifies 10 grams of ajwain per kilogram.'],
        ['Use your usual method', 'Follow your customary lemon-pickle preparation method. The pack does not give a full lemon-pickle recipe.']
      ],
      tab: 'tab-lemon'
    },
    other: {
      kicker: 'PACK NOTE · OTHER VARIETIES',
      title: 'For more than mango pickle.',
      description: 'The product packaging identifies additional pickle varieties for which the masala is prepared.',
      quantities: [['Mixed', 'vegetable'], ['Jackfruit', 'pickle'], ['Chilli', 'pickle']],
      steps: [
        ['Mixed vegetable pickle', 'Mixed vegetable pickle is named on the Shanti Achaar Masala pack.'],
        ['Jackfruit pickle', 'Jackfruit pickle is named on the Shanti Achaar Masala pack.'],
        ['Chilli pickle', 'Chilli pickle is named on the Shanti Achaar Masala pack.'],
        ['Follow your household method', 'The label advises preparing other pickles using the usual household method. Refer to the pack for its complete instructions.']
      ],
      tab: 'tab-other'
    }
  };
  const recipeTabs = [...document.querySelectorAll('.recipe-tab')];
  const recipePanel = document.querySelector('#recipe-panel');
  const recipeKicker = document.querySelector('#recipe-kicker');
  const recipeTitle = document.querySelector('#recipe-title');
  const recipeDescription = document.querySelector('#recipe-description');
  const recipeQuantities = document.querySelector('#recipe-quantities');
  const recipeSteps = document.querySelector('#recipe-steps');
  const renderRecipe = key => {
    const data = recipeData[key];
    if (!data) return;
    recipeTabs.forEach(tab => {
      const active = tab.dataset.recipe === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    if (recipePanel) recipePanel.setAttribute('aria-labelledby', data.tab);
    if (recipeKicker) recipeKicker.textContent = data.kicker;
    if (recipeTitle) recipeTitle.textContent = data.title;
    if (recipeDescription) recipeDescription.textContent = data.description;
    if (recipeQuantities) {
      recipeQuantities.replaceChildren();
      data.quantities.forEach(([amount, label]) => {
        const item = document.createElement('span');
        const strong = document.createElement('strong');
        const small = document.createElement('small');
        strong.textContent = amount;
        small.textContent = label;
        item.append(strong, small);
        recipeQuantities.append(item);
      });
    }
    if (recipeSteps) {
      recipeSteps.replaceChildren();
      data.steps.forEach(([heading, copy], index) => {
        const article = document.createElement('article');
        article.className = `recipe-step${index === 0 ? ' is-current' : ''}`;
        article.tabIndex = 0;
        article.setAttribute('role', 'button');
        article.setAttribute('aria-label', `Highlight step ${index + 1}: ${heading}`);
        const number = document.createElement('span');
        const content = document.createElement('div');
        const title = document.createElement('h4');
        const text = document.createElement('p');
        number.textContent = String(index + 1).padStart(2, '0');
        title.textContent = heading;
        text.textContent = copy;
        content.append(title, text);
        article.append(number, content);
        const activateStep = () => recipeSteps.querySelectorAll('.recipe-step').forEach(step => step.classList.toggle('is-current', step === article));
        article.addEventListener('click', activateStep);
        article.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activateStep(); }
        });
        recipeSteps.append(article);
      });
    }
  };
  recipeTabs.forEach(tab => tab.addEventListener('click', () => renderRecipe(tab.dataset.recipe)));
  recipeTabs.forEach((tab, index) => tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = recipeTabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + recipeTabs.length) % recipeTabs.length];
    next.focus();
    renderRecipe(next.dataset.recipe);
  }));

  // Wholesale enquiry opens WhatsApp with entered details; no data is stored on the site.
  const wholesaleForm = document.querySelector('#wholesale-form');
  wholesaleForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!wholesaleForm.reportValidity()) return;
    const form = new FormData(wholesaleForm);
    const message = [
      'Hello Shanti Spices, I would like to make a business enquiry.',
      `Name: ${form.get('name')}`,
      `Business: ${form.get('business')}`,
      `City: ${form.get('city')}`,
      `Phone: ${form.get('phone')}`,
      `Enquiry type: ${form.get('type')}`,
      form.get('message') ? `Additional details: ${form.get('message')}` : ''
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Active navigation state and compact header.
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const observedSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    observedSections.forEach(section => sectionObserver.observe(section));
  }

  // Magnetic buttons and a soft cursor aura are enabled only for fine pointers.
  const cursorAura = document.querySelector('.cursor-aura');
  if (hasFinePointer && !reducedMotion) {
    let pointerX = -300, pointerY = -300, cursorFrame = 0;
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      body.classList.add('pointer-active');
      if (!cursorFrame) cursorFrame = requestAnimationFrame(() => {
        if (cursorAura) cursorAura.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        cursorFrame = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => body.classList.remove('pointer-active'));
    document.querySelectorAll('[data-magnetic]').forEach(element => {
      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        element.style.transform = `translate3d(${dx * .08}px, ${dy * .10}px, 0)`;
      });
      element.addEventListener('pointerleave', () => { element.style.transform = ''; });
    });
  }

  // Motion system. GSAP enhances the page; a native fallback below keeps content visible.
  const useGsap = !reducedMotion && window.gsap && window.ScrollTrigger;
  if (useGsap) {
    gsap.registerPlugin(ScrollTrigger);
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTimeline
      .to('.page-loader', { duration: .78, opacity: 0, onComplete: hideLoader }, 0)
      .fromTo('.site-header', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .75 }, .12)
      .fromTo('.hero-eyebrow', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .65 }, .28)
      .fromTo('.hero-title span, .hero-title em', { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .95, stagger: .13 }, .38)
      .fromTo('.hero-lead, .hero-actions, .hero-note', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .12 }, .78)
      .fromTo('.hero-visual', { y: 34, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: 1.15 }, .48)
      .fromTo('.hero-scroll-cue', { opacity: 0 }, { opacity: 1, duration: .5 }, 1.15);

    gsap.utils.toArray('.reveal').forEach(element => {
      gsap.fromTo(element, { y: 32, opacity: 0 }, {
        y: 0, opacity: 1, duration: .9, ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', end: 'top 58%', toggleActions: 'play none none reverse' }
      });
    });
    // The background ambience moves gently between the existing ivory, sage and muted earth palette.
    gsap.to('.ambient-sage', { opacity: .72, ease: 'none', scrollTrigger: { trigger: '#product', start: 'top bottom', end: 'bottom top', scrub: 1.1 } });
    gsap.to('.ambient-earth', { opacity: .72, ease: 'none', scrollTrigger: { trigger: '#ingredients', start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
    gsap.to('.ambient-deep', { opacity: .64, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: 1.25 } });
    gsap.to('.hero-visual', { y: -48, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .9 } });
    gsap.to('.product-photo', { y: -24, ease: 'none', scrollTrigger: { trigger: '#product', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.to('.story-year', { rotate: 8, ease: 'none', scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (progressBar) progressBar.style.width = `${self.progress * 100}%`;
        header?.classList.toggle('is-compact', self.scroll() > 30);
      }
    });
    ScrollTrigger.refresh();
  } else {
    hideLoader();
    document.querySelectorAll('.hero-copy > *, .hero-visual, [data-reveal]').forEach(element => {
      element.style.opacity = '1';
      element.style.transform = 'none';
    });
    const updateScroll = () => {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.width = `${(window.scrollY / max) * 100}%`;
      header?.classList.toggle('is-compact', window.scrollY > 30);
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'none'; revealObserver.unobserve(entry.target); }
      }), { threshold: .12 });
      document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
    } else {
      document.querySelectorAll('.reveal').forEach(element => { element.style.opacity = '1'; element.style.transform = 'none'; });
    }
  }
})();
