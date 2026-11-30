/**
 * Developer Portfolio — Pure JavaScript Interactions
 * Location: Banjarmasin, Indonesia (WITA / UTC+08:00)
 * Features:
 *  - Real-time live clock (Asia/Makassar / WITA)
 *  - Smooth Scroll Reveal & Lateral Slide-in animations (IntersectionObserver with reduced-motion support)
 *  - Active section navigation tracking
 *  - Mobile menu drawer toggle
 *  - Instant clipboard copy with animated toast notification
 *  - Accessible smooth scrolling
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Live System Clock (Banjarmasin / WITA: Asia/Makassar)
  const liveTimeEl = document.getElementById('live-time');
  function updateLiveClock() {
    if (!liveTimeEl) return;
    const now = new Date();
    try {
      const formatter = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Makassar',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      // id-ID might produce dot separator (16.42.08), format to HH:MM:SS
      const timeStr = formatter.format(now).replace(/\./g, ':');
      liveTimeEl.textContent = `${timeStr} WITA`;
    } catch (e) {
      // Fallback
      const hours = String(now.getUTCHours() + 8).padStart(2, '0');
      const mins = String(now.getUTCMinutes()).padStart(2, '0');
      const secs = String(now.getUTCSeconds()).padStart(2, '0');
      liveTimeEl.textContent = `${hours}:${mins}:${secs} WITA`;
    }
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // 2. Scroll Reveal & Slide-in Animations (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal, .reveal-slide-left, .reveal-slide-right');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target); // Reveal once smoothly
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // 3. Mobile Navigation Drawer Toggle
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
      const icon = mobileToggleBtn.querySelector('.material-symbols-outlined');
      if (icon) {
        icon.textContent = isOpen ? 'close' : 'menu';
      }
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
        const icon = mobileToggleBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = 'menu';
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
        const icon = mobileToggleBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = 'menu';
      }
    });
  }

  // 4. Active Section Navigation Spy
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          desktopNavLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
              link.setAttribute('aria-current', 'page');
            } else {
              link.classList.remove('active');
              link.removeAttribute('aria-current');
            }
          });

          mobileNavLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // 5. Clipboard Copy Helper with Toast Feedback
  const toast = document.getElementById('copy-toast');
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  const copyElements = document.querySelectorAll('[data-copy]');
  copyElements.forEach(el => {
    el.addEventListener('click', (e) => {
      const textToCopy = el.getAttribute('data-copy');
      if (!textToCopy) return;

      // If it's a mailto link, prevent default and copy instead to avoid popup
      if (el.getAttribute('href')?.startsWith('mailto:')) {
        e.preventDefault();
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`[DISALIN: ${textToCopy}]`);
        }).catch(() => {
          fallbackCopy(textToCopy);
        });
      } else {
        fallbackCopy(textToCopy);
      }
    });
  });

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`[DISALIN: ${text}]`);
    } catch (err) {
      showToast(`Email: ${text}`);
    }
    document.body.removeChild(textarea);
  }

  // 6. Back to Top Smooth Scroll
  const backToTopLink = document.getElementById('back-to-top');
  if (backToTopLink) {
    backToTopLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
