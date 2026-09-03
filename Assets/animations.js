(() => {
  // FILE: Shared behavior loaded by every AAHEFA page.
  // Change selectors here only when the matching HTML class or data attribute changes.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const getViewportMode = () => {
    const width = window.innerWidth;
    if (width <= 767) return 'mobile';
    if (width <= 1024) return 'tablet';
    return 'desktop';
  };

  const applyDeviceState = () => {
    const mode = getViewportMode();
    document.body.classList.remove('device-mobile', 'device-tablet', 'device-desktop');
    document.body.classList.add(`device-${mode}`);
    document.body.dataset.device = mode;
  };

  const ensureMobileStyles = () => {
    if (document.getElementById('aahefa-mobile-styles')) return;
    const style = document.createElement('style');
    style.id = 'aahefa-mobile-styles';
    style.textContent = `
      :root {
        --blue-light:#4FC3F0;
        --blue:#2BA3DC;
        --blue-deep:#1C7FA8;
        --navy:#182A5C;
        --navy-soft:#3A4A78;
        --ink:#12183A;
        --paper:#FFFFFF;
        --mist:#F6F8FB;
        --line:#E4E9F1;
        --grey-block:#DEE2E8;
        --grey-block-2:#D3D8E0;
      }

      body.menu-open { overflow:hidden; }
      body[data-device="mobile"] .site-header,
      body[data-device="tablet"] .site-header,
      body[data-device="mobile"] .header,
      body[data-device="tablet"] .header {
        position: sticky;
        top: 0;
        z-index: 100;
        background: rgba(255,255,255,0.82);
        backdrop-filter: blur(14px) saturate(160%);
        -webkit-backdrop-filter: blur(14px) saturate(160%);
        border-bottom: 1px solid var(--line);
        transition: border-color .3s ease, background .3s ease;
      }
      body[data-device="mobile"] .site-header.solid-dark,
      body[data-device="tablet"] .site-header.solid-dark,
      body[data-device="mobile"] .header.solid-dark,
      body[data-device="tablet"] .header.solid-dark {
        background: rgba(24,42,92,0.72);
        border-bottom-color: rgba(255,255,255,0.12);
      }
      body[data-device="mobile"] .site-header nav,
      body[data-device="tablet"] .site-header nav,
      body[data-device="mobile"] .header nav,
      body[data-device="tablet"] .header nav,
      body[data-device="mobile"] .site-header .nav,
      body[data-device="tablet"] .site-header .nav,
      body[data-device="mobile"] .header .nav,
      body[data-device="tablet"] .header .nav {
        display: none !important;
      }
      body[data-device="desktop"] .mobile-menu-toggle,
      body[data-device="desktop"] .menu-panel {
        display: none !important;
      }
      body[data-device="mobile"] .site-header .brand,
      body[data-device="tablet"] .site-header .brand,
      body[data-device="mobile"] .header a[href],
      body[data-device="tablet"] .header a[href],
      body[data-device="mobile"] .header > a,
      body[data-device="tablet"] .header > a {
        display: flex;
        align-items: center;
      }

      body[data-device="mobile"] .mobile-menu-toggle,
      body[data-device="tablet"] .mobile-menu-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 42px;
        height: 42px;
        border: 0;
        background: transparent;
        cursor: pointer;
        position: relative;
        z-index: 110;
        padding: 0;
      }
      .mobile-menu-toggle .burger {
        position: relative;
        width: 22px;
        height: 16px;
        display: inline-block;
      }
      .mobile-menu-toggle .burger i {
        position: absolute;
        left: 0;
        width: 100%;
        height: 2px;
        border-radius: 999px;
        background: var(--navy);
        transition: transform .35s ease, opacity .25s ease, top .35s ease;
      }
      .mobile-menu-toggle .burger i:nth-child(1) { top: 0; }
      .mobile-menu-toggle .burger i:nth-child(2) { top: 7px; }
      .mobile-menu-toggle .burger i:nth-child(3) { top: 14px; }
      .solid-dark .mobile-menu-toggle .burger i,
      .menu-open .mobile-menu-toggle .burger i {
        background: #fff;
      }
      .menu-open .mobile-menu-toggle .burger i:nth-child(1) { top: 7px; transform: rotate(45deg); }
      .menu-open .mobile-menu-toggle .burger i:nth-child(2) { opacity: 0; }
      .menu-open .mobile-menu-toggle .burger i:nth-child(3) { top: 7px; transform: rotate(-45deg); }

      body[data-device="mobile"] .menu-panel,
      body[data-device="tablet"] .menu-panel {
        position: fixed;
        top: 72px;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 120;
        background: linear-gradient(165deg, rgba(24,42,92,0.98) 0%, rgba(28,127,168,0.97) 120%);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-18px) scaleY(0.96);
        transform-origin: top center;
        transition: opacity .32s cubic-bezier(.22, 1, .36, 1), transform .48s cubic-bezier(.16, 1.12, .32, 1), visibility 0s linear .32s;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding: 28px 0 28px;
        overflow-y: auto;
        -ms-overflow-style: none;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }
      body[data-device="mobile"] .menu-panel::-webkit-scrollbar,
      body[data-device="tablet"] .menu-panel::-webkit-scrollbar {
        width: 0;
        height: 0;
        display: none;
      }
      .menu-panel nav {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        width: min(84vw, 340px);
        margin-top: 10px;
        padding: 8px 0 18px;
      }
      body.menu-open .menu-panel,
      body[data-device="mobile"].menu-open .menu-panel,
      body[data-device="tablet"].menu-open .menu-panel,
      .menu-panel.is-open {
        opacity: 1 !important;
        visibility: visible !important;
        transform: translateY(0) scaleY(1) !important;
        transition: opacity .32s cubic-bezier(.22, 1, .36, 1), transform .48s cubic-bezier(.16, 1.12, .32, 1);
      }
      .menu-panel a {
        width: 100%;
        min-height: 52px;
        padding: 15px 20px;
        border-radius: 14px;
        text-align: center;
        font-size: 1.12rem;
        font-weight: 700;
        color: #fff;
        opacity: 0;
        transform: translateX(-18px) scale(0.98);
        transition: opacity .28s ease, transform .38s cubic-bezier(.17, 1.02, .38, 1);
        touch-action: manipulation;
      }
      .menu-open .menu-panel a {
        opacity: 1;
        transform: translateX(0) scale(1);
      }
      .menu-panel a:nth-child(1) { transition-delay: .06s; }
      .menu-panel a:nth-child(2) { transition-delay: .11s; }
      .menu-panel a:nth-child(3) { transition-delay: .16s; }
      .menu-panel a:nth-child(4) { transition-delay: .21s; }
      .menu-panel a:nth-child(5) { transition-delay: .26s; }
      .menu-panel a:nth-child(6) { transition-delay: .31s; }
      .menu-panel a:nth-child(7) { transition-delay: .36s; }
      .menu-panel a:nth-child(8) { transition-delay: .41s; }

      .scroll-top-btn {
        position: fixed;
        right: 20px;
        bottom: calc(24px + env(safe-area-inset-bottom));
        width: 44px;
        height: 44px;
        border: none;
        border-radius: 50%;
        background: var(--navy);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8px 20px rgba(24,42,92,0.25);
        opacity: 0;
        transform: translateY(12px) scale(.9);
        pointer-events: none;
        transition: opacity .3s ease, transform .3s ease;
        z-index: 90;
      }
      .scroll-top-btn.visible {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      .reveal-section {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity .8s cubic-bezier(.2,.7,.3,1), transform .8s cubic-bezier(.2,.7,.3,1);
      }
      .reveal-section.in {
        opacity: 1;
        transform: translateY(0);
      }

      @media (prefers-reduced-motion: reduce) {
        .reveal-section,
        .scroll-top-btn,
        .menu-panel,
        .menu-panel a,
        .mobile-menu-toggle .burger i {
          transition: none !important;
        }
        .reveal-section {
          opacity: 1 !important;
          transform: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  };

  // ANIMATIONS: Adds the common reveal class and optional sequential delay.
  const reveal = (selector, options = {}) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
      element.classList.add('reveal');
      if (options.stagger) element.style.setProperty('--delay', `${index * options.stagger}ms`);
    });
    return elements;
  };

  // HOMEPAGE: Impact statistic counter animation.
  const animateCounters = (entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      const original = target.textContent.trim();
      const number = Number(original.replace(/[^0-9.]/g, ''));
      const prefix = original.startsWith('$') ? '$' : '';
      const suffix = original.replace(/[0-9.$]/g, '');
      if (reduceMotion || !number) return;
      const start = performance.now();
      const duration = 1500;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = number >= 100 ? Math.round(number * eased).toLocaleString() : (number * eased).toFixed(1);
        target.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  // GALLERY: Builds and opens the image lightbox dynamically.
  const openLightbox = (image, options = {}) => {
    const fallbackImages = Array.isArray(options.images) && options.images.length ? options.images : [image.currentSrc || image.src];
    const startIndex = Number.isInteger(options.startIndex) ? options.startIndex : fallbackImages.indexOf(image.currentSrc || image.src);
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', image.alt || 'Gallery image');
    overlay.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Close image">&times;</button>
      <button class="lightbox-prev" type="button" aria-label="Previous image">&#10094;</button>
      <figure>
        <img src="${fallbackImages[Math.max(0, startIndex)] || fallbackImages[0]}" alt="${image.alt || 'Gallery image'}">
        <figcaption>${image.alt || 'Gallery image'}</figcaption>
      </figure>
      <button class="lightbox-next" type="button" aria-label="Next image">&#10095;</button>
    `;
    document.body.append(overlay);
    document.body.classList.add('lightbox-open');

    const render = (index) => {
      const safeIndex = (index + fallbackImages.length) % fallbackImages.length;
      const src = fallbackImages[safeIndex];
      const imageEl = overlay.querySelector('img');
      const captionEl = overlay.querySelector('figcaption');
      overlay.dataset.index = String(safeIndex);
      imageEl.src = src;
      imageEl.alt = `Gallery image ${safeIndex + 1}`;
      captionEl.textContent = `Image ${safeIndex + 1} of ${fallbackImages.length}`;
    };

    const close = () => {
      overlay.remove();
      document.body.classList.remove('lightbox-open');
    };

    overlay.querySelector('.lightbox-close').addEventListener('click', close);
    overlay.addEventListener('click', (event) => { if (event.target === overlay) close(); });
    overlay.querySelector('.lightbox-prev').addEventListener('click', () => render((Number(overlay.dataset.index || startIndex) - 1 + fallbackImages.length) % fallbackImages.length));
    overlay.querySelector('.lightbox-next').addEventListener('click', () => render((Number(overlay.dataset.index || startIndex) + 1) % fallbackImages.length));

    document.addEventListener('keydown', function escape(event) {
      if (event.key === 'Escape') { close(); document.removeEventListener('keydown', escape); }
      if (event.key === 'ArrowLeft') { overlay.querySelector('.lightbox-prev').click(); }
      if (event.key === 'ArrowRight') { overlay.querySelector('.lightbox-next').click(); }
    });

    render(Number.isInteger(startIndex) ? startIndex : 0);
    overlay.querySelector('.lightbox-close').focus();
  };

  // HOMEPAGE: Welcome and below-Vision slideshow behavior.
  const buildGallery = () => {
    const galleryImages = Array.isArray(window.galleryImages)
      ? window.galleryImages.filter((src) => typeof src === 'string' && src.trim() && /WhatsApp Image/i.test(src))
      : [];
    const grid = document.querySelector('.gallery-grid');
    if (!grid || !galleryImages.length) return;

    const tileCount = 6;
    const grouped = Array.from({ length: tileCount }, (_, index) => {
      const start = Math.floor((galleryImages.length / tileCount) * index);
      const end = index === tileCount - 1 ? galleryImages.length : Math.floor((galleryImages.length / tileCount) * (index + 1));
      return galleryImages.slice(start, end);
    }).filter((images) => images.length);

    const aspectRatios = ['5/6', '4/5', '3/4', '1/1', '4/3', '3/2'];
    grid.innerHTML = grouped.slice(0, tileCount).map((images, tileIndex) => {
      const aspect = aspectRatios[tileIndex % aspectRatios.length];
      return `
        <article class="gallery-tile" data-tile-index="${tileIndex}" style="--tile-ratio:${aspect};">
          <div class="tile-slider" data-slideshow>
            <div class="tile-slides">
              ${images.map((src, imageIndex) => `
                <figure class="tile-slide ${imageIndex === 0 ? 'is-active' : ''}">
                  <img src="${src}" alt="WhatsApp gallery image ${imageIndex + 1}">
                </figure>
              `).join('')}
            </div>
            <div class="tile-nav">
              <span class="tile-label">WhatsApp ${tileIndex + 1}</span>
              <div class="tile-nav-controls">
                <button type="button" class="tile-prev" aria-label="Previous slide in tile ${tileIndex + 1}">&#10094;</button>
                <button type="button" class="tile-next" aria-label="Next slide in tile ${tileIndex + 1}">&#10095;</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  };

  const setupSlideshow = (slideshow) => {
    const slides = [...slideshow.querySelectorAll('.tile-slide, .welcome-image')];
    const prev = slideshow.querySelector('.tile-prev, [data-prev]');
    const next = slideshow.querySelector('.tile-next, [data-next]');
    const controls = [...slideshow.querySelectorAll('[data-slide-index]')];

    if (slides.length < 2) return;

    let current = 0;
    let paused = reduceMotion;
    let timer;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === current;
        slide.classList.toggle('is-active', isActive);
        slide.style.opacity = isActive ? '1' : '0';
        slide.style.visibility = isActive ? 'visible' : 'hidden';
        slide.style.zIndex = isActive ? '2' : '1';
        slide.style.pointerEvents = isActive ? 'auto' : 'none';
      });
      controls.forEach((control) => {
        const isActive = Number(control.dataset.slideIndex) === current;
        control.classList.toggle('is-active', isActive);
      });
    };

    const schedule = () => {
      window.clearInterval(timer);
      if (!paused) timer = window.setInterval(() => show(current + 1), 4200);
    };

    prev?.addEventListener('click', () => { show(current - 1); schedule(); });
    next?.addEventListener('click', () => { show(current + 1); schedule(); });
    controls.forEach((control) => {
      control.addEventListener('click', () => {
        show(Number(control.dataset.slideIndex));
        schedule();
      });
    });
    slideshow.addEventListener('mouseenter', () => { paused = true; schedule(); });
    slideshow.addEventListener('mouseleave', () => { if (!reduceMotion) { paused = false; schedule(); } });
    slideshow.addEventListener('focusin', () => { paused = true; schedule(); });
    slideshow.addEventListener('focusout', (event) => { if (!slideshow.contains(event.relatedTarget) && !reduceMotion) { paused = false; schedule(); } });

    slides.forEach((slide) => {
      const image = slide.querySelector('img') || slide;
      if (!image) return;
      image.setAttribute('tabindex', '0');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', 'View full image');
      image.addEventListener('click', () => {
        if (slide.classList.contains('welcome-image')) return;
        openLightbox(image, { images: slides.map((slideItem) => slideItem.querySelector('img')?.src || slideItem.src).filter(Boolean) });
      });
      image.addEventListener('keydown', (event) => {
        if ((event.key === 'Enter' || event.key === ' ') && !slide.classList.contains('welcome-image')) {
          event.preventDefault();
          openLightbox(image, { images: slides.map((slideItem) => slideItem.querySelector('img')?.src || slideItem.src).filter(Boolean), startIndex: slides.indexOf(slide) });
        }
      });
    });

    show(0);
    schedule();
  };

  const initMobileBehaviors = () => {
    if (getViewportMode() === 'desktop') return;

    const header = document.querySelector('.site-header, .header');
    if (header && !header.querySelector('.mobile-menu-toggle')) {
      const nav = header.querySelector('nav, .nav');
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'mobile-menu-toggle';
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<span class="burger"><i></i><i></i><i></i></span>';

      const panel = document.createElement('div');
      panel.className = 'menu-panel';
      panel.setAttribute('aria-hidden', 'true');

      const panelNav = document.createElement('nav');
      panelNav.setAttribute('aria-label', 'Mobile navigation');

      const homeHref = window.location.pathname.includes('/Home/') || window.location.pathname.endsWith('/Home/') || window.location.pathname.endsWith('/Home/index.html') ? './index.html' : '../Home/index.html';
      const homeLink = document.createElement('a');
      homeLink.href = homeHref;
      homeLink.textContent = 'Home';
      panelNav.appendChild(homeLink);

      if (nav) {
        nav.querySelectorAll('a').forEach((link) => {
          const clone = link.cloneNode(true);
          clone.addEventListener('click', () => {
            document.body.classList.remove('menu-open');
            toggle.setAttribute('aria-expanded', 'false');
            panel.setAttribute('aria-hidden', 'true');
          });
          panelNav.appendChild(clone);
        });
        nav.style.display = 'none';
      }

      panelNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          document.body.classList.remove('menu-open');
          toggle.setAttribute('aria-expanded', 'false');
          panel.setAttribute('aria-hidden', 'true');
        });
      });

      panel.appendChild(panelNav);
      document.body.appendChild(panel);
      header.appendChild(toggle);

      const setMenuState = (isOpen) => {
        document.body.classList.toggle('menu-open', isOpen);
        panel.classList.toggle('is-open', isOpen);
        panel.style.opacity = isOpen ? '1' : '0';
        panel.style.visibility = isOpen ? 'visible' : 'hidden';
        panel.style.transform = isOpen ? 'translateY(0)' : 'translateY(-12px)';
        panel.style.zIndex = '120';
        panel.style.top = '72px';
        toggle.setAttribute('aria-expanded', String(isOpen));
        panel.setAttribute('aria-hidden', String(!isOpen));
      };

      const closeMenu = () => setMenuState(false);

      toggle.addEventListener('click', () => {
        setMenuState(!document.body.classList.contains('menu-open'));
      });

      toggle.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
      });
      panel.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
      });
    }

    const updateHeaderContrast = () => {
      const header = document.querySelector('.site-header, .header');
      if (!header) return;

      const path = window.location.pathname.toLowerCase().replace(/\\/g, '/');
      const isHomePage = path === '/' || path.endsWith('/home/') || path.endsWith('/home/index.html');
      const isContactPage = path.endsWith('/contacts/') || path.endsWith('/contacts/index.html');
      const isMobileOrTablet = getViewportMode() !== 'desktop';
      const shouldStayBlueBeforeScroll = isMobileOrTablet && !isHomePage && !isContactPage;

      const darkBands = document.querySelectorAll('.hero, .mission, .contact-hero, .mission-band');
      const activeDarkBand = [...darkBands].some((band) => {
        const rect = band.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.7 && rect.bottom > 0;
      });

      header.classList.toggle('solid-dark', shouldStayBlueBeforeScroll || window.scrollY > 70 || activeDarkBand);
    };

    const revealSections = () => {
      document.querySelectorAll('main > section, .intro, .band, .governance, .team, .mission, .join, .vision, .welcome, .impact, .contact-hero, .details, .form').forEach((section) => {
        if (!section.classList.contains('reveal-section')) {
          section.classList.add('reveal-section');
        }
      });

      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            sectionObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

      document.querySelectorAll('.reveal-section').forEach((section) => sectionObserver.observe(section));
    };

    revealSections();
    updateHeaderContrast();
    window.addEventListener('scroll', updateHeaderContrast, { passive: true });
    window.addEventListener('resize', updateHeaderContrast, { passive: true });

    const existingTopLink = document.querySelector('.scroll-top');
    const topButton = document.querySelector('.scroll-top-btn') || existingTopLink;
    if (existingTopLink && !existingTopLink.classList.contains('scroll-top-btn')) {
      existingTopLink.classList.add('scroll-top-btn');
    }
    if (!topButton && !existingTopLink) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'scroll-top-btn';
      button.setAttribute('aria-label', 'Scroll to top');
      button.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
      button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(button);
    }
    const resolvedTopButton = document.querySelector('.scroll-top-btn');
    if (resolvedTopButton && resolvedTopButton.tagName === 'A') {
      resolvedTopButton.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const toggleScrollButton = () => {
      const button = document.querySelector('.scroll-top-btn');
      if (!button) return;
      const visible = window.scrollY > window.innerHeight * 0.85;
      button.classList.toggle('visible', visible);
    };

    toggleScrollButton();
    window.addEventListener('scroll', toggleScrollButton, { passive: true });
  };

  // STARTUP: Wait until page markup exists before registering interactions.
  document.addEventListener('DOMContentLoaded', () => {
    applyDeviceState();
    ensureMobileStyles();
    initMobileBehaviors();
    buildGallery();
    window.addEventListener('resize', applyDeviceState, { passive: true });
    document.body.classList.add('page-enter');
    window.setTimeout(() => document.body.classList.add('page-ready'), 30);

    // HOMEPAGE: Sticky header and scroll state.
    const header = document.querySelector('.site-header, .header');
    const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    // HOMEPAGE: Scroll reveal targets shared with the inner pages.
    const revealItems = reveal('main > section, .welcome-copy > *, .impact-grid > *, .vision > *, .mission > *, .join > *, .governance > *, .details > div, .form, .office-location > *, .footer-inner, .footer-bottom', { stagger: 90 });
    reveal('.hero-inner > *, .contact-hero h1, .gallery-head > *, .intro > *, .coming > *, .step, .person, .gallery-grid img', { stagger: 110 });

    if (reduceMotion) revealItems.forEach((element) => element.classList.add('is-visible'));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const counterObserver = new IntersectionObserver(animateCounters, { threshold: 0.5 });
    document.querySelectorAll('.stats strong').forEach((counter) => counterObserver.observe(counter));

    // CONTACT: Use the default mail client so a static site can hand the message to info@aahefa.org.
    document.querySelectorAll('form').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const formData = new FormData(form);
        const firstName = (formData.get('firstName') || '').toString().trim();
        const lastName = (formData.get('lastName') || '').toString().trim();
        const email = (formData.get('email') || '').toString().trim();
        const phone = (formData.get('phone') || '').toString().trim();
        const role = (formData.get('role') || '').toString().trim();
        const message = (formData.get('message') || '').toString().trim();

        const subject = encodeURIComponent(`AAHEFA Contact Form: ${firstName} ${lastName}`.trim() || 'AAHEFA Contact Form');
        const body = encodeURIComponent(
          `First name: ${firstName}\n` +
          `Last name: ${lastName}\n` +
          `Email: ${email}\n` +
          `Phone: ${phone || 'Not provided'}\n` +
          `Role: ${role}\n\n` +
          `Message:\n${message}`
        );

        const button = form.querySelector('button[type="submit"]');
        if (button) {
          button.disabled = true;
          button.textContent = 'Opening email...';
        }

        window.location.href = `mailto:info@aahefa.org?subject=${subject}&body=${body}`;

        window.setTimeout(() => {
          if (button) {
            button.disabled = false;
            button.textContent = 'Submit';
          }
        }, 2000);
      });
    });

    // SLIDESHOWS: Initialize Welcome and below-Vision slideshows by data attribute.
    document.querySelectorAll('[data-slideshow]').forEach(setupSlideshow);

    // NAVIGATION: Fade between internal HTML pages; external and new-tab links stay native.
    document.querySelectorAll('a[href]').forEach((link) => {
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash || link.target === '_blank' || link.getAttribute('download')) return;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        document.body.classList.add('page-exit');
        window.setTimeout(() => { window.location.href = link.href; }, reduceMotion ? 0 : 280);
      });
    });
  });
})();
