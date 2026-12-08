/* ===========================================================
   SUKHDEV — interactions & animations
   =========================================================== */
(function () {
  'use strict';

  /* ---------- preloader ---------- */
  window.addEventListener('load', function () {
    var l = document.getElementById('loader');
    if (l) setTimeout(function () { l.classList.add('gone'); }, 450);
  });

  document.addEventListener('DOMContentLoaded', function () {

    /* ---------- sticky nav ---------- */
    var nav = document.querySelector('header.nav');
    var bar = document.getElementById('progress');

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle('scrolled', y > 24);
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- mobile drawer ---------- */
    var burger = document.querySelector('.burger');
    if (burger) {
      burger.addEventListener('click', function () {
        document.body.classList.toggle('menu-open');
      });
    }
    document.querySelectorAll('.drawer a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-open'); });
    });

    /* ---------- scroll reveal ---------- */
    var items = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var d = e.target.getAttribute('data-delay') || 0;
            setTimeout(function () { e.target.classList.add('in'); }, d * 1);
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }

    /* ---------- animated counters ---------- */
    function runCount(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var dur = 1500, t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = (target % 1 !== 0 ? val.toFixed(1) : Math.round(val).toLocaleString('en-IN')) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length && 'IntersectionObserver' in window) {
      var co = new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { co.observe(c); });
    } else {
      counters.forEach(function (c) { c.textContent = c.getAttribute('data-count') + (c.getAttribute('data-suffix') || ''); });
    }

    /* ---------- cursor glow + card spotlight ---------- */
    var glow = document.getElementById('glow');
    if (glow && window.matchMedia('(pointer:fine)').matches) {
      var gx = window.innerWidth / 2, gy = 200, cx = gx, cy = gy;
      window.addEventListener('mousemove', function (e) { gx = e.clientX; gy = e.clientY; });
      (function loop() {
        cx += (gx - cx) * 0.08; cy += (gy - cy) * 0.08;
        glow.style.left = cx + 'px'; glow.style.top = cy + 'px';
        requestAnimationFrame(loop);
      })();
    } else if (glow) { glow.style.display = 'none'; }

    document.querySelectorAll('.card').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    /* ---------- hero parallax ---------- */
    var art = document.querySelector('.hero-art');
    if (art && window.matchMedia('(pointer:fine)').matches) {
      document.querySelector('.hero').addEventListener('mousemove', function (e) {
        var rx = (e.clientX / window.innerWidth - 0.5) * 18;
        var ry = (e.clientY / window.innerHeight - 0.5) * 18;
        art.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      });
    }

    /* ---------- property filters ---------- */
    var pills = document.querySelectorAll('.pill[data-filter]');
    if (pills.length) {
      pills.forEach(function (p) {
        p.addEventListener('click', function () {
          pills.forEach(function (x) { x.classList.remove('on'); });
          p.classList.add('on');
          var f = p.getAttribute('data-filter');
          document.querySelectorAll('[data-cat]').forEach(function (card) {
            var show = (f === 'all' || card.getAttribute('data-cat') === f);
            card.classList.toggle('hide', !show);
            if (show) {
              card.classList.remove('in');
              void card.offsetWidth;
              card.classList.add('in');
            }
          });
        });
      });
    }

    /* ---------- accordion ---------- */
    document.querySelectorAll('.acc-q').forEach(function (q) {
      q.addEventListener('click', function () {
        var item = q.parentElement;
        var body = item.querySelector('.acc-a');
        var isOpen = item.classList.contains('open');
        item.parentElement.querySelectorAll('.acc-item.open').forEach(function (o) {
          o.classList.remove('open');
          o.querySelector('.acc-a').style.maxHeight = '0px';
        });
        if (!isOpen) {
          item.classList.add('open');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });

    /* ---------- contact form (static, no backend) ---------- */
    var form = document.getElementById('enquiry');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        var ok = document.getElementById('formOk');
        if (ok) ok.classList.add('show');
        var btn = form.querySelector('button[type="submit"]');
        if (btn) { btn.textContent = 'Enquiry Sent'; btn.disabled = true; btn.style.opacity = '.75'; }
        form.reset();
      });
    }

    /* ---------- active nav link ---------- */
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu a, .drawer a').forEach(function (a) {
      if (a.getAttribute('href') === here) a.classList.add('active');
    });

    /* ---------- year ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
