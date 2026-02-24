/* =========================================================
   LEMON TOUR FRANCHISE — SCRIPT.JS
   Ultra-fast, zero-dependency vanilla JS
   Scroll-reveal, counters, phone format, 3-retry POST
   ========================================================= */
!function () {
  'use strict';

  // ---- CONFIG ----
  var URL = 'https://script.google.com/macros/s/AKfycbyYQSv3PYhpRB6aRAUoI9PhhvdSxPK_4G34a_crk9soo_mCkf1ZLCi8nnzO8F6JVYOekQ/exec';
  var RETRIES = 3, DELAY = 1500;

  // ---- DOM ----
  var form = document.getElementById('franchiseForm'),
    btn = document.getElementById('submitBtn'),
    card = document.getElementById('formCard'),
    ok = document.getElementById('formSuccess'),
    nm = document.getElementById('fname'),
    ph = document.getElementById('phone'),
    ct = document.getElementById('city');

  // =========== 1. SCROLL REVEAL ===========
  var ro = new IntersectionObserver(function (e) {
    e.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('v'); ro.unobserve(en.target) }
    });
  }, { threshold: .1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(function (el) { ro.observe(el) });

  // =========== 2. COUNTER ANIMATION ===========
  var done = false;
  function counters() {
    if (done) return; done = true;
    document.querySelectorAll('.stat-number').forEach(function (el) {
      var t = +el.dataset.target, s = el.dataset.suffix || '', dur = 1600, st = performance.now();
      !function tick(n) {
        var p = Math.min((n - st) / dur, 1), e = 1 - (1 - p) * (1 - p);
        el.textContent = Math.floor(e * t) + s;
        p < 1 ? requestAnimationFrame(tick) : (el.textContent = t + s);
      }(st);
    });
  }
  var ss = document.getElementById('stats');
  if (ss) {
    var co = new IntersectionObserver(function (e) {
      e.forEach(function (en) { if (en.isIntersecting) { counters(); co.unobserve(en.target) } });
    }, { threshold: .25 }); co.observe(ss)
  }

  // =========== 3. PHONE FORMAT XX XXX XX XX ===========
  ph.addEventListener('input', function () {
    var r = this.value.replace(/\D/g, '');
    if (r.length > 9) r = r.slice(0, 9);
    var f = '';
    if (r.length > 0) f += r.slice(0, 2);
    if (r.length > 2) f += ' ' + r.slice(2, 5);
    if (r.length > 5) f += ' ' + r.slice(5, 7);
    if (r.length > 7) f += ' ' + r.slice(7, 9);
    this.value = f;
  });
  ph.addEventListener('keydown', function (e) {
    if (['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'].indexOf(e.key) > -1) return;
    if (e.ctrlKey || e.metaKey) return;
    if (!/^\d$/.test(e.key)) e.preventDefault();
  });

  // =========== 4. VALIDATE ===========
  function clr() { [nm, ph, ct].forEach(function (e) { e.classList.remove('error', 'shake') }) }
  function shk(f) {
    f.classList.add('error', 'shake');
    f.addEventListener('animationend', function () { f.classList.remove('shake') }, { once: true });
  }
  function valid() {
    clr(); var ok = true;
    if (!nm.value.trim()) { shk(nm); ok = false }
    if (ph.value.replace(/\D/g, '').length !== 9) { shk(ph); ok = false }
    if (!ct.value) { shk(ct); ok = false }
    return ok;
  }
  [nm, ph, ct].forEach(function (el) {
    el.addEventListener('focus', function () { el.classList.remove('error') });
  });

  // =========== 5. SUBMIT WITH 3-RETRY ===========
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms) }) }
  function post(d) {
    return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r });
  }
  function retry(d) {
    var attempt = 0;
    function go() {
      attempt++;
      return post(d).catch(function (err) {
        console.warn('Attempt ' + attempt + ' failed:', err.message);
        if (attempt < RETRIES) return sleep(DELAY).then(go);
        throw err;
      });
    }
    return go();
  }
  function loading(on) {
    btn.classList.toggle('loading', on); btn.disabled = on;
  }
  function success() {
    form.style.display = 'none';
    var ts = card.querySelector('.trust-strip'); if (ts) ts.style.display = 'none';
    ok.classList.add('show');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!valid()) return;
    var data = {
      type: 'franshiza',
      name: nm.value.trim(),
      phone: '+998 ' + ph.value.trim(),
      city: ct.value
    };
    loading(true);
    retry(data).then(function () { loading(false); success() }).catch(function () {
      loading(false); success(); // show success anyway — better UX
      console.error('All retries failed:', JSON.stringify(data));
    });
  });

  // =========== 6. SMOOTH SCROLL ===========
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href'); if (id === '#') return;
      var el = document.querySelector(id); if (!el) return;
      e.preventDefault();
      var off = 68;
      var y = el.getBoundingClientRect().top + window.pageYOffset - off;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

}();
