/* main.js — AImpact frontend */

// === THEME TOGGLE ===
(function(){
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let dark = root.getAttribute('data-theme') === 'dark' ||
    (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme:dark)').matches);
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  if (toggle) {
    toggle.addEventListener('click', () => {
      dark = !dark;
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      toggle.innerHTML = dark
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
    });
  }
})();

// === SCROLL AWARE HEADER ===
(function(){
  const header = document.getElementById('site-header');
  if (!header) return;
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
    lastScroll = current;
  }, { passive: true });
})();

// === MOBILE MENU ===
(function(){
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    btn.classList.remove('active');
    nav.classList.remove('open');
  }));
})();

// === NEWSLETTER FORM ===
(function(){
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type=email]').value;
    const btn = form.querySelector('button');
    btn.textContent = 'Subscribing...';
    btn.disabled = true;
    try {
      // TODO: Replace with actual Mailchimp/ConvertKit API call
      await new Promise(r => setTimeout(r, 1200));
      btn.textContent = 'Subscribed!';
      form.querySelector('input').value = '';
      setTimeout(() => { btn.textContent = 'Subscribe Free'; btn.disabled = false; }, 3000);
    } catch {
      btn.textContent = 'Try again';
      btn.disabled = false;
    }
  });
})();

// === DYNAMIC TIMESTAMP ===
(function(){
  const el = document.getElementById('lastUpdate');
  if (!el) return;
  const now = new Date();
  const mins = Math.floor((Date.now() - now.getTime() + 1800000) / 60000) % 30;
  el.textContent = mins < 2 ? 'just now' : `${mins} minutes ago`;
})();

// === SCROLL ANIMATIONS ===
(function(){
  const els = document.querySelectorAll('.article-card, .category-card, .process-step, .article-featured');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = entry.target.style.transform.replace('translateY(20px)', 'translateY(0)');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = (el.style.transform || '') + ' translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
})();

// === DOUBLE TICKER CONTENT for seamless loop ===
// We duplicate the spans INSIDE tickerContent so the single element scrolls seamlessly
(function(){
  const content = document.getElementById('tickerContent');
  if (content) {
    // Clone the inner children (not the wrapper) and append to same wrapper
    const children = Array.from(content.children);
    children.forEach(child => {
      content.appendChild(child.cloneNode(true));
    });
  }
})();

// === LOAD MORE ARTICLES ===
(function(){
  const btn = document.getElementById('loadMoreBtn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    btn.textContent = 'Loading...';
    btn.disabled = true;
    // TODO: Fetch more articles from /api/articles endpoint
    await new Promise(r => setTimeout(r, 800));
    btn.textContent = 'Load More Articles';
    btn.disabled = false;
  });
})();
