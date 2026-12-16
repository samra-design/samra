/* ==========================================================================
   Samra's Coffee House — Interactive Behaviors
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('backToTop');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const whatsappForm = document.getElementById('whatsappForm');
  const toastEl = document.getElementById('toast');
  const currentYearEl = document.getElementById('currentYear');

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimeout;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Sticky Header, Back-to-Top, & Active Nav Scroll Spy
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 520);
    }

    let currentSectionId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = sec.getAttribute('id') || currentSectionId;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     Mobile Drawer Menu
     ------------------------------------------------------------------------ */
  function closeMobileDrawer() {
    if (!navToggle || !mobileDrawer) return;
    navToggle.classList.remove('open');
    mobileDrawer.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 780) {
        closeMobileDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Back to Top Smooth Scroll
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Menu Category Filtering
     ------------------------------------------------------------------------ */
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category || 'all';

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      menuCards.forEach((card) => {
        const cardCat = card.dataset.category;
        const matches = category === 'all' || cardCat === category;
        card.classList.toggle('hidden', !matches);
        if (matches) {
          card.classList.add('in-view');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Gallery Lightbox Modal
     ------------------------------------------------------------------------ */
  const galleryList = Array.from(galleryItems).map((item) => ({
    src: item.dataset.src || item.querySelector('img')?.src || '',
    caption: item.dataset.caption || '',
    alt: item.querySelector('img')?.alt || '',
  }));

  let activeLightboxIndex = 0;

  function updateLightboxContent(index) {
    if (!galleryList.length || !lightboxImg || !lightboxCaption) return;
    activeLightboxIndex = (index + galleryList.length) % galleryList.length;
    const item = galleryList[activeLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    updateLightboxContent(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => updateLightboxContent(activeLightboxIndex - 1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => updateLightboxContent(activeLightboxIndex + 1));
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') updateLightboxContent(activeLightboxIndex - 1);
    if (event.key === 'ArrowRight') updateLightboxContent(activeLightboxIndex + 1);
  });

  /* ------------------------------------------------------------------------
     Copy Address Helper
     ------------------------------------------------------------------------ */
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      const address = copyAddressBtn.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(address);
        showToast('Address copied to clipboard');
      } catch {
        showToast(address);
      }
    });
  }

  /* ------------------------------------------------------------------------
     WhatsApp Message Composer Form
     ------------------------------------------------------------------------ */
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('guestName')?.value.trim() || '';
      const visitType = document.getElementById('visitType')?.value || 'Inquiry';
      const guestCount = document.getElementById('guestCount')?.value.trim() || 'Not specified';
      const notes = document.getElementById('guestNotes')?.value.trim() || '';

      const message = [
        `Assalam-o-Alaikum Samra's Coffee House!`,
        `*Type:* ${visitType}`,
        `*Name:* ${name}`,
        `*Guests / Quantity:* ${guestCount}`,
        `*Details:* ${notes}`,
      ].join('\n');

      const whatsappUrl = `https://wa.me/923000000000?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp with your message...');
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-Reveal Observer
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }
});
