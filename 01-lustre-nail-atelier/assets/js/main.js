/* ==========================================================================
   main.js. Behaviour, applied after components.js has rendered the page.

     1. Sticky header state
     2. Mobile navigation panel
     3. Reveal-on-scroll (section headings only)
     4. Testimonial carousel
     5. FAQ accordion
     6. Service category filters
     7. Contact form validation
     8. Anchor scrolling with a header offset

   Nothing here holds content. Content lives in site-config.js.
   ========================================================================== */

(function () {
  'use strict';

  var reduceMotion = typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var animOff = document.documentElement.getAttribute('data-animations') === 'off';

  function els(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }
  function el(sel, ctx) { return (ctx || document).querySelector(sel); }


  /* -- 1. Sticky header ---------------------------------------------- */

  function stickyHeader() {
    var header = el('#siteHeader');
    if (!header) return;

    var ticking = false;
    function update() {
      header.classList.toggle('is-stuck', window.scrollY > 24);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }


  /* -- 2. Mobile navigation ------------------------------------------ */

  function mobileNav() {
    var toggle = el('.nav-toggle');
    var panel = el('#navPanel');
    var scrim = el('.nav-scrim');
    if (!toggle || !panel) return;

    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      if (scrim) { scrim.hidden = false; requestAnimationFrame(function () { scrim.classList.add('is-open'); }); }
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var first = el('a, button', panel);
      if (first) first.focus();
    }

    function close() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      if (scrim) {
        scrim.classList.remove('is-open');
        window.setTimeout(function () { scrim.hidden = true; }, 400);
      }
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }

    toggle.addEventListener('click', function () {
      panel.classList.contains('is-open') ? close() : open();
    });

    els('[data-nav-close]').forEach(function (n) { n.addEventListener('click', close); });
    els('a', panel).forEach(function (a) { a.addEventListener('click', close); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
    });

    // Keep focus inside the panel while it is open.
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var focusables = els('a[href], button:not([disabled])', panel);
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }


  /* -- 3. Reveal on scroll -------------------------------------------- */

  function reveals() {
    var nodes = els('.reveal');
    if (!nodes.length) return;

    if (reduceMotion || animOff || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    nodes.forEach(function (n) { io.observe(n); });
  }


  /* -- 4. Testimonial carousel ----------------------------------------- */

  function quotes() {
    var root = el('[data-quotes]');
    if (!root) return;

    var slides = els('[data-quote]', root);
    var dots = els('[data-quote-to]', root);
    if (slides.length < 2) {
      var nav = el('.quotes__nav', root);
      if (nav && slides.length < 2) nav.hidden = true;
      return;
    }

    var index = 0;
    var timer = null;

    function show(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === index); });
      dots.forEach(function (d, i) { d.setAttribute('aria-selected', String(i === index)); });
    }

    function next() { show(index + 1); }

    function start() {
      if (reduceMotion || animOff) return;
      stop();
      timer = window.setInterval(next, 7000);
    }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }

    el('[data-quote-next]', root).addEventListener('click', function () { next(); start(); });
    el('[data-quote-prev]', root).addEventListener('click', function () { show(index - 1); start(); });
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { show(i); start(); });
    });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    document.addEventListener('visibilitychange', function () {
      document.hidden ? stop() : start();
    });

    // Swipe on touch devices.
    var x0 = null;
    root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 48) { dx < 0 ? next() : show(index - 1); start(); }
      x0 = null;
    });

    show(0);
    start();
  }


  /* -- 5. FAQ accordion ------------------------------------------------ */

  function faq() {
    els('.faq__q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq__item');
        var open = btn.getAttribute('aria-expanded') === 'true';

        // One answer open at a time.
        els('.faq__q').forEach(function (other) {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            other.closest('.faq__item').classList.remove('is-open');
          }
        });

        btn.setAttribute('aria-expanded', String(!open));
        item.classList.toggle('is-open', !open);
      });
    });
  }


  /* -- 6. Service filters ----------------------------------------------- */

  function filters() {
    var chips = els('[data-filter]');
    if (!chips.length) return;
    var blocks = els('[data-category]');

    function apply(key, push) {
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === key));
      });
      blocks.forEach(function (b) {
        b.hidden = !(key === 'all' || b.getAttribute('data-category') === key);
      });
      if (push) {
        history.replaceState(null, '', key === 'all' ? location.pathname : '#' + key);
      }
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function () { apply(c.getAttribute('data-filter'), true); });
    });

    function known(hash) {
      return !!hash && blocks.some(function (b) { return b.getAttribute('data-category') === hash; });
    }

    // Deep links such as services.html#lashes select that category.
    function fromHash(scroll) {
      var hash = location.hash.replace('#', '');
      if (!known(hash)) { apply('all', false); return; }
      apply(hash, false);
      if (scroll === false) return;
      // Let the browser's own anchor jump settle first.
      window.setTimeout(function () {
        var target = document.getElementById(hash);
        if (!target) return;
        var header = el('#siteHeader');
        var offset = (header ? header.offsetHeight : 0) + 72;   // header + the sticky filter bar
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      }, 120);
    }

    fromHash(true);

    // Arriving from a link on this same page is a same-document navigation,
    // so the hash changes without a reload. Follow it.
    window.addEventListener('hashchange', function () { fromHash(true); });
  }


  /* -- 7. Contact form --------------------------------------------------- */

  function contactForm() {
    var form = el('#contactForm');
    if (!form) return;
    var success = el('#formSuccess');

    function fieldOf(input) { return input.closest('[data-field]'); }

    function validate(input) {
      var wrap = fieldOf(input);
      if (!wrap) return input.checkValidity();
      var ok = input.checkValidity();
      wrap.classList.toggle('field--invalid', !ok);
      var msg = el('.field-error', wrap);
      if (msg && !ok) {
        msg.textContent = input.validity.valueMissing
          ? 'Please complete this field.'
          : (input.type === 'email' ? 'Enter an email address we can reply to.'
                                    : 'Check this looks right.');
      }
      return ok;
    }

    els('input, select, textarea', form).forEach(function (input) {
      input.addEventListener('blur', function () { if (input.value) validate(input); });
      input.addEventListener('input', function () {
        var wrap = fieldOf(input);
        if (wrap && wrap.classList.contains('field--invalid')) validate(input);
      });
    });

    form.addEventListener('submit', function (e) {
      var inputs = els('input, select, textarea', form);
      var firstBad = null;

      inputs.forEach(function (input) {
        if (!validate(input) && !firstBad) firstBad = input;
      });

      if (firstBad) {
        e.preventDefault();
        firstBad.focus();
        firstBad.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        return;
      }

      // With no endpoint configured, confirm in place rather than navigating.
      if (!form.getAttribute('action')) {
        e.preventDefault();
        form.hidden = true;
        if (success) {
          success.classList.add('is-visible');
          success.setAttribute('tabindex', '-1');
          success.focus();
        }
      }
    });
  }


  /* -- 8. Anchor scrolling with a header offset -------------------------- */

  function anchorOffset() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      var header = el('#siteHeader');
      var offset = (header ? header.offsetHeight : 0) + 16;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      history.replaceState(null, '', '#' + id);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  }


  /* -- Boot --------------------------------------------------------------- */

  function init() {
    stickyHeader();
    mobileNav();
    reveals();
    quotes();
    faq();
    filters();
    contactForm();
    anchorOffset();
  }

  // components.js fires this once every slot is filled.
  document.addEventListener('site:rendered', init);
})();
