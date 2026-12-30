/* AlienWeb agency: menu, quote form (WhatsApp or email), location hint, fade-ins. Shared by / and /international/. */
(function () {
  var nav = document.getElementById('nav'), btn = document.querySelector('.menu-btn');
  if (btn) {
    btn.addEventListener('click', function () { var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  }
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  // Quote form: fields with data-q become lines of the message; buttons pick WhatsApp or email
  var f = document.getElementById('quote');
  if (f) {
    var via = 'wa';
    f.querySelectorAll('[data-send]').forEach(function (b) { b.addEventListener('click', function () { via = b.getAttribute('data-send'); }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var req = f.querySelectorAll('[required]');
      for (var i = 0; i < req.length; i++) if (!req[i].value.trim()) { req[i].focus(); req[i].setAttribute('aria-invalid', 'true'); return; }
      var lines = [f.getAttribute('data-intro')];
      f.querySelectorAll('[data-q]').forEach(function (el) { var v = (el.value || '').trim(); if (v) lines.push(el.getAttribute('data-q') + ': ' + v); });
      var text = lines.join('\n');
      if (via === 'email') location.href = 'mailto:' + f.getAttribute('data-email') + '?subject=' + encodeURIComponent(f.getAttribute('data-subject')) + '&body=' + encodeURIComponent(text);
      else window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
  // Plan buttons (data-need) pre-select "What do you need?" in the quote form
  document.querySelectorAll('[data-need]').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = document.querySelector('#quote select[name=need]'), v = a.getAttribute('data-need'); if (!s) return;
      for (var i = 0; i < s.options.length; i++) if (s.options[i].text === v) { s.selectedIndex = i; return; }
      s.add(new Option(v, v, true, true), 0);
    });
  });
  // Suggest the other version: visitors outside India on the India page, and the other way round
  var geo = document.getElementById('geo');
  if (geo) {
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* old browser */ }
    var india = /^Asia\/(Kolkata|Calcutta)$/.test(tz), want = geo.getAttribute('data-show');
    var closed = false; try { closed = sessionStorage.getItem('aw-geo') === '1'; } catch (e) { /* private mode */ }
    if (tz && !closed && ((want === 'outside' && !india) || (want === 'india' && india))) geo.hidden = false;
    var x = geo.querySelector('.geo-x'); if (x) x.addEventListener('click', function () { geo.hidden = true; try { sessionStorage.setItem('aw-geo', '1'); } catch (e) { /* */ } });
  }
  // Gentle fade-in as sections scroll into view
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
