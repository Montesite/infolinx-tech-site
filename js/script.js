(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var WA = 'https://wa.me/553192980064';

  // ===== Ano do rodapé =====
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ===== Header: sombra ao rolar =====
  var header = document.getElementById('header');
  var sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:120px;height:1px;width:1px;';
  document.body.prepend(sentinel);
  new IntersectionObserver(function (entries) {
    header.classList.toggle('is-scrolled', !entries[0].isIntersecting);
  }).observe(sentinel);

  // ===== Menu mobile =====
  var toggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.hidden = !open;
  }
  toggle.addEventListener('click', function () { setMenu(mobileMenu.hidden); });
  mobileMenu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  // ===== Menu: dropdown de serviços =====
  var ddBtn = document.getElementById('ddBtn');
  var ddPanel = document.getElementById('ddPanel');

  function setDropdown(open) {
    ddBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    ddPanel.hidden = !open;
  }
  ddBtn.addEventListener('click', function () { setDropdown(ddPanel.hidden); });
  ddPanel.addEventListener('click', function (e) {
    if (e.target.closest('a')) setDropdown(false);
  });
  document.addEventListener('click', function (e) {
    if (!ddPanel.hidden && !e.target.closest('.nav-dd')) setDropdown(false);
  });

  // ===== Formulário de cotação → WhatsApp =====
  var form = document.getElementById('leadForm');

  function fieldError(input, errorEl, msg) {
    input.closest('.field').classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    errorEl.textContent = msg || '';
    return !msg;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim();
    var tel = form.telefone.value.trim();
    var okNome = fieldError(form.nome, document.getElementById('eNome'),
      nome ? '' : 'Informe seu nome para o consultor saber com quem fala.');
    var okTel = fieldError(form.telefone, document.getElementById('eTel'),
      tel.replace(/\D/g, '').length >= 10 ? '' : 'Informe um telefone com DDD, por exemplo (31) 90000-0000.');
    if (!okNome) { form.nome.focus(); return; }
    if (!okTel) { form.telefone.focus(); return; }

    var lines = [
      'Olá! Gostaria de solicitar uma cotação.',
      '',
      'Nome: ' + nome,
      form.empresa.value.trim() ? 'Empresa: ' + form.empresa.value.trim() : '',
      'Telefone: ' + tel,
      'Serviço: ' + form.servico.value,
      form.mensagem.value.trim() ? 'Mensagem: ' + form.mensagem.value.trim() : ''
    ].filter(function (l, i) { return l !== '' || i === 1; });
    window.open(WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  // ===== Entradas ao rolar (bento + foto do consultor) =====
  var revealEls = document.querySelectorAll('[data-rise], [data-reveal]');
  document.querySelectorAll('[data-rise]').forEach(function (el, i) {
    el.style.setProperty('--i', i % 4);
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  // ===== Galeria: trilho + lightbox =====
  var rail = document.getElementById('galleryRail');
  document.querySelectorAll('[data-rail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = rail.querySelector('.rail-item');
      var step = item.getBoundingClientRect().width + 16;
      rail.scrollBy({ left: step * parseInt(btn.getAttribute('data-rail'), 10), behavior: 'smooth' });
    });
  });

  var cards = Array.prototype.slice.call(rail.querySelectorAll('.rail-card'));
  var images = cards.map(function (card) {
    var img = card.querySelector('img');
    return { src: img.getAttribute('src'), alt: img.getAttribute('alt'), title: card.querySelector('.rail-caption').textContent };
  });
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbTitle = document.getElementById('lbTitle');
  var lbCounter = document.getElementById('lbCounter');
  var current = 0;
  var lastFocus = null;

  function renderLightbox() {
    var image = images[current];
    lbImg.src = image.src;
    lbImg.alt = image.alt;
    lbTitle.textContent = image.title;
    lbCounter.textContent = (current + 1) + ' / ' + images.length;
  }
  function openLightbox(index) {
    current = index;
    renderLightbox();
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    lightbox.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }
  function step(n) { current = (current + n + images.length) % images.length; renderLightbox(); }

  cards.forEach(function (card) {
    card.addEventListener('click', function () { openLightbox(parseInt(card.getAttribute('data-index'), 10)); });
  });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbNext').addEventListener('click', function () { step(1); });
  document.getElementById('lbPrev').addEventListener('click', function () { step(-1); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

  // ===== Cotação: abas =====
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.quote-tab'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (tab, i) {
    tab.tabIndex = i === 0 ? 0 : -1;
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      var next = tabs[(i + dir + tabs.length) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  // ===== Cotação: lista =====
  var quote = [];
  var fab = document.getElementById('quoteFab');
  var countEl = document.getElementById('quoteCount');
  var drawer = document.getElementById('quoteDrawer');
  var backdrop = document.getElementById('drawerBackdrop');
  var body = document.getElementById('drawerBody');
  var foot = document.getElementById('drawerFoot');
  var toast = document.getElementById('toast');
  var toastTimer;

  var svg = function (paths, size) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  };
  var icons = {
    minus: svg('<path d="M5 12h14"/>', 16),
    plus: svg('<path d="M5 12h14"/><path d="M12 5v14"/>', 16),
    trash: svg('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>', 18),
    clipboard: svg('<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>', 40)
  };

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clampQty(v) {
    v = parseInt(v, 10);
    return isNaN(v) || v < 1 ? 1 : Math.min(v, 9999);
  }
  function findItem(name) {
    for (var i = 0; i < quote.length; i++) if (quote[i].name === name) return quote[i];
    return null;
  }
  function total() {
    return quote.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  }

  function render() {
    fab.hidden = quote.length === 0;
    countEl.textContent = total();
    foot.hidden = quote.length === 0;

    if (quote.length === 0) {
      body.innerHTML = '<div class="drawer-empty">' + icons.clipboard + '<p>Nenhum item na cotação ainda.</p></div>';
      if (!drawer.hidden) closeDrawer();
      return;
    }
    body.innerHTML = '<ul class="drawer-list">' + quote.map(function (item, i) {
      var n = escapeHtml(item.name);
      return '<li class="ditem">' +
        '<span class="ditem-name">' + n + '<span class="ditem-unit">' + escapeHtml(item.unit) + '</span></span>' +
        '<span class="ditem-actions">' +
          '<span class="stepper" role="group" aria-label="Quantidade de ' + n + '">' +
            '<button type="button" class="stepper-btn" data-dec="' + i + '" aria-label="Diminuir">' + icons.minus + '</button>' +
            '<input class="stepper-input" type="number" inputmode="numeric" min="1" value="' + item.qty + '" data-set="' + i + '" aria-label="Quantidade">' +
            '<button type="button" class="stepper-btn" data-inc="' + i + '" aria-label="Aumentar">' + icons.plus + '</button>' +
          '</span>' +
          '<button type="button" class="icon-btn" data-remove="' + i + '" aria-label="Remover ' + n + '">' + icons.trash + '</button>' +
        '</span>' +
      '</li>';
    }).join('') + '</ul>';
  }

  document.querySelectorAll('.qrow').forEach(function (row) {
    var input = row.querySelector('.stepper-input');
    var addBtn = row.querySelector('[data-add]');
    var label = addBtn.querySelector('span');

    row.querySelectorAll('[data-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        input.value = clampQty(clampQty(input.value) + parseInt(btn.getAttribute('data-step'), 10));
      });
    });
    input.addEventListener('change', function () { input.value = clampQty(input.value); });

    addBtn.addEventListener('click', function () {
      var name = row.getAttribute('data-name');
      var qty = clampQty(input.value);
      var existing = findItem(name);
      if (existing) existing.qty += qty;
      else quote.push({ name: name, unit: row.getAttribute('data-unit'), qty: qty });
      input.value = 1;
      render();
      addBtn.classList.add('is-added');
      label.textContent = 'Adicionado';
      setTimeout(function () { addBtn.classList.remove('is-added'); label.textContent = 'Adicionar'; }, 1400);
      showToast(name + ' adicionado à cotação');
    });
  });

  body.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    if (btn.hasAttribute('data-remove')) {
      quote.splice(parseInt(btn.getAttribute('data-remove'), 10), 1);
    } else if (btn.hasAttribute('data-dec')) {
      var d = quote[parseInt(btn.getAttribute('data-dec'), 10)];
      if (d.qty > 1) d.qty -= 1;
    } else if (btn.hasAttribute('data-inc')) {
      quote[parseInt(btn.getAttribute('data-inc'), 10)].qty += 1;
    } else {
      return;
    }
    render();
  });
  body.addEventListener('change', function (e) {
    if (!e.target.hasAttribute('data-set')) return;
    quote[parseInt(e.target.getAttribute('data-set'), 10)].qty = clampQty(e.target.value);
    render();
  });

  var drawerFocus = null;
  function openDrawer() {
    drawerFocus = document.activeElement;
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add('no-scroll');
    drawer.focus();
  }
  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove('no-scroll');
    if (drawerFocus && document.contains(drawerFocus) && !drawerFocus.closest('[hidden]')) drawerFocus.focus();
  }

  fab.addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.getElementById('quoteClear').addEventListener('click', function () { quote = []; render(); });
  document.getElementById('quoteSend').addEventListener('click', function () {
    var lines = quote.map(function (item) {
      return '• ' + item.name + ': ' + item.qty + ' (' + item.unit + ')';
    }).join('\n');
    var message = 'Olá! Gostaria de solicitar a cotação dos seguintes itens:\n\n' + lines;
    window.open(WA + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });

  // ===== Teclado: Esc fecha painéis, setas na galeria =====
  document.addEventListener('keydown', function (e) {
    if (!lightbox.hidden) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Escape') closeLightbox();
      return;
    }
    if (e.key === 'Escape') {
      if (!ddPanel.hidden) { setDropdown(false); ddBtn.focus(); }
      else if (!drawer.hidden) closeDrawer();
      else if (!mobileMenu.hidden) { setMenu(false); toggle.focus(); }
    }
  });

  render();
})();
