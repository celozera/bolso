/* Bolso — demonstrações da página do design system */
(function () {
  const { icon, toast, dinheiro, carregar } = window.Bolso;
  const $ = (s) => document.querySelector(s);
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; };

  /* ---------- Cor ---------- */
  const lum = (hex) => { const c = hex.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const contraste = (a, b) => { const A = lum(a), B = lum(b); return ((Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05)).toFixed(1).replace('.', ','); };
  const FRUTAS = [
    ['Folha', '#1F5C3B', '#FFFFFF', 'Marca, botões e dinheiro que entra.'],
    ['Broto', '#C6EF6A', '#15201A', 'Destaques e a marca no tema escuro.'],
    ['Goiaba', '#C8344F', '#FFFFFF', 'Dinheiro que sai, erros e foco.'],
    ['Mel', '#F2B53A', '#15201A', 'Avisos que pedem calma.'],
    ['Tinta', '#15201A', '#EEF3EC', 'Texto. Quase preto, puxado para o verde.'],
  ];
  $('#frutas').append(...FRUTAS.map(([n, c, t, u]) => h(`<div class="fruta"><div class="fruta__circulo" style="background:${c};color:${t}" role="img" aria-label="${n}, contraste ${contraste(c, t)} para 1">${contraste(c, t)}:1</div><b>${n}</b><span>${c} · ${u}</span></div>`)));

  const SEM = [
    ['bg-app', 'Fundo da tela'], ['bg-surface', 'Cartões e listas'], ['bg-brand', 'Botão principal'], ['bg-brand-strong', 'Card de saldo'],
    ['bg-brand-subtle', 'Atalhos e aba ativa'], ['bg-accent', 'Destaque'], ['text-primary', 'Texto'], ['text-secondary', 'Texto de apoio'],
    ['text-brand', 'Links e ícones de ação'], ['border-default', 'Divisórias'], ['border-strong', 'Borda de campo (3:1)'], ['border-focus', 'Anel de foco'],
    ['valor-entrada', 'Dinheiro que entra'], ['valor-saida', 'Dinheiro que sai'], ['status-warning-solid', 'Aviso'], ['status-error-solid', 'Erro'],
  ];
  const cel = (tema, token) => `<span class="amostra-wrap" data-theme="${tema}"><span class="amostra"><i style="--c:var(--bs-color-${token})"></i></span></span>`;
  $('#tabela-cores').innerHTML = '<thead><tr><th>Token</th><th>Claro</th><th>Escuro</th><th>Uso</th></tr></thead><tbody>' +
    SEM.map(([t, u]) => `<tr><td><code>--bs-color-${t}</code></td><td>${cel('claro', t)}</td><td>${cel('escuro', t)}</td><td>${u}</td></tr>`).join('') + '</tbody>';

  /* ---------- Tipografia ---------- */
  const TIPOS = [
    ['Display/Saldo', 't-display-saldo', 'Bricolage ExtraBold', '40/48', 'R$ 12.480,35'],
    ['Título/H1', 't-h1', 'Bricolage ExtraBold', '28/36', 'Pix enviado para Carlos'],
    ['Título/H2', 't-h2', 'Bricolage SemiBold', '24/32', 'Últimas movimentações'],
    ['Título/H3', 't-h3', 'Bricolage SemiBold', '18/24', 'Fatura atual'],
    ['Número/L', 't-numero-l', 'Bricolage ExtraBold', '28/36', 'R$ 1.236,40'],
    ['Corpo/L', 't-corpo-l', 'Figtree Regular', '18/28', 'Seu dinheiro rende 100% do CDI desde o primeiro dia.'],
    ['Corpo/M', 't-corpo-m', 'Figtree Regular', '16/24', 'Depois de confirmado, o Pix não pode ser desfeito pelo app.'],
    ['Corpo/S', 't-corpo-s', 'Figtree Regular', '14/24', 'Carlos Mendes · 14:32'],
    ['Rótulo/M', 't-rotulo-m', 'Figtree SemiBold', '16/24', 'Confirmar e enviar'],
    ['Rótulo/XS', 't-rotulo-xs', 'Figtree Medium', '12/20', 'Pix · Pagar · Transferir'],
    ['Legenda', 't-legenda', 'Figtree Regular', '12/20', 'Rende 100% do CDI'],
    ['Sobretítulo', 't-sobretitulo', 'Figtree Bold', '12/20', 'Comprovante'],
  ];
  $('#tipos').append(...TIPOS.map(([n, c, f, s, ex]) => h(`<div class="tipo"><span class="meta"><b>${n}</b><span>${f} · ${s}</span><span>.${c}</span></span><span class="${c}">${ex}</span></div>`)));

  /* ---------- Espaço e raio ---------- */
  $('#regua').append(...[4, 8, 16, 24, 32, 40, 48, 64].map((n) => h(`<div><code>--bs-spacing-${n}</code><i style="width:${n * 4}px;${n === 4 ? 'background:var(--bs-marca-mel)' : ''}"></i></div>`)));
  $('#raios').append(...[['xs', '8'], ['sm', '12'], ['md', '16 · campo'], ['xl', '24 · cartão'], ['2xl', '32 · saldo'], ['full', 'pílula · botão']].map(([r, l]) => h(`<div><i style="border-radius:var(--bs-radius-${r});${r === 'full' ? 'width:128px' : ''}"></i>${l}</div>`)));

  /* ---------- Ícones ---------- */
  const lista = $('#lista-icones');
  Object.keys(window.BolsoIcons.ICONS).forEach((nome) => {
    const b = h(`<button type="button" aria-label="Copiar o nome ${nome}">${icon(nome, 28)}<span>${nome}</span></button>`).firstChild;
    b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(nome); } catch (e) { /* sem permissão: só avisa */ } toast('copiar', `“${nome}” copiado.`); });
    lista.appendChild(b);
  });

  /* ---------- Matriz de botões ---------- */
  const ESTILOS = [['Primário', ''], ['Secundário', 'bs-btn--secundario'], ['Fantasma', 'bs-btn--fantasma'], ['Destaque', 'bs-btn--destaque']];
  const ESTADOS = [['Default', ''], ['Hover', 'is-hover'], ['Pressionado', 'is-active'], ['Foco', 'is-focus'], ['Desabilitado', 'is-disabled'], ['Carregando', 'load']];
  const mb = $('#matriz-botoes');
  mb.classList.add('matriz--botoes');
  mb.innerHTML = '<span class="cab cab--col"></span>' + ESTILOS.map(([n]) => `<span class="cab cab--col">${n}</span>`).join('') +
    ESTADOS.map(([e, s]) => `<span class="cab cab--lin">${e}</span>` + ESTILOS.map(([n, c]) => s === 'load'
      ? `<span class="bs-btn ${c}" aria-busy="true" title="${n} · ${e}"><span class="bs-spinner" aria-hidden="true"></span><span>Processando…</span></span>`
      : `<span class="bs-btn ${c} ${s}" title="${n} · ${e}"><span>Continuar</span></span>`).join('')).join('');

  document.querySelectorAll('[data-carrega]').forEach((b) => b.addEventListener('click', () => carregar(b, 1200, () => toast('sucesso', 'Feito. Isto é só uma demonstração.'))));

  /* ---------- Campos ---------- */
  const CAMPOS = [
    ['Default', '', '', 'Ou leia um QR Code.', 'qrcode'],
    ['Foco', 'is-focus', '', 'Ou leia um QR Code.', 'qrcode'],
    ['Preenchido', '', 'carlos@email.com', 'Chave do tipo e-mail.', 'x'],
    ['Erro', 'is-erro', 'carlos@', 'Falta o domínio. Exemplo: nome@email.com', 'erro'],
    ['Desabilitado', 'is-disabled', '', 'Disponível depois das 6h.', 'qrcode'],
    ['Carregando', 'is-loading', 'carlos@email.com', 'Buscando a chave…', 'load'],
  ];
  $('#matriz-campos').append(...CAMPOS.map(([n, c, v, a, ic], i) => h(`<div class="celula" style="justify-items:stretch"><span class="cab rotulo">${n}</span><div class="bs-field ${c}"><label class="bs-field__label" for="ex-${i}">Chave Pix</label><div class="bs-field__box"><input class="bs-field__input" id="ex-${i}" value="${v}" placeholder="CPF, celular, e-mail ou aleatória" ${c === 'is-disabled' ? 'disabled' : ''} ${c === 'is-erro' ? 'aria-invalid="true"' : ''} tabindex="-1"><span class="bs-field__acao" aria-hidden="true">${ic === 'load' ? '<span class="bs-spinner"></span>' : icon(ic)}</span></div><span class="bs-field__ajuda">${a}</span></div></div>`)));

  const cpf = $('#cpf'), campoCpf = $('#campo-cpf'), ajudaCpf = $('#cpf-ajuda');
  cpf.addEventListener('input', () => {
    const d = cpf.value.replace(/\D/g, '').slice(0, 11);
    cpf.value = d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
    campoCpf.classList.remove('is-erro'); cpf.removeAttribute('aria-invalid'); ajudaCpf.textContent = 'Só os números. A gente coloca os pontos.';
  });
  cpf.addEventListener('blur', () => {
    const n = cpf.value.replace(/\D/g, '').length;
    if (n > 0 && n < 11) { campoCpf.classList.add('is-erro'); cpf.setAttribute('aria-invalid', 'true'); ajudaCpf.textContent = `Faltam ${11 - n} números. O CPF tem 11.`; }
  });
  document.querySelectorAll('[data-olho-senha]').forEach((b) => b.addEventListener('click', () => {
    const inp = b.parentElement.querySelector('input'); const ver = inp.type === 'password';
    inp.type = ver ? 'text' : 'password'; b.setAttribute('aria-label', ver ? 'Esconder senha' : 'Mostrar senha'); b.innerHTML = icon(ver ? 'olho-fechado' : 'olho');
  }));

  /* ---------- Toasts ---------- */
  document.querySelectorAll('[data-toast]').forEach((b) => b.addEventListener('click', () => { const [t, m] = b.dataset.toast.split('|'); toast(t, m); }));

  /* ---------- Chips e switches ---------- */
  const CH = [['Default', ''], ['Pressionado', 'is-active'], ['Foco', 'is-focus'], ['Selecionado', 'is-selecionado'], ['Desabilitado', 'is-disabled']];
  $('#matriz-chips').innerHTML = CH.map(([n, c]) => `<div class="celula"><span class="cab">${n}</span><span class="bs-chip ${c}">${icon('check', 16)}Entradas</span></div>`).join('');
  document.querySelectorAll('[data-chip]').forEach((c) => c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'))));
  document.querySelectorAll('[data-switch]').forEach((s) => s.addEventListener('click', () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true'))));

  /* ---------- Atalhos ---------- */
  const AT = [['Default', ''], ['Pressionado', 'is-active'], ['Foco', 'is-focus'], ['Desabilitado', 'is-disabled']];
  $('#matriz-atalhos').innerHTML = AT.map(([n, c]) => `<div class="celula" style="justify-items:center"><span class="cab">${n}</span><span class="bs-atalho ${c}"><span class="bs-atalho__circulo">${icon('pix')}</span>Pix</span></div>`).join('');

  /* ---------- Saldo ---------- */
  const saldo = (estado) => {
    const rot = '<span class="bs-saldo__rotulo">Saldo disponível</span>';
    const olho = (vis) => `<button class="bs-saldo__olho" aria-label="${vis ? 'Esconder saldo' : 'Mostrar saldo'}" data-olho>${icon(vis ? 'olho' : 'olho-fechado')}</button>`;
    let meio = '<span class="bs-saldo__valor">R$ 12.480,35</span>';
    if (estado === 'oculto') meio = '<span class="bs-saldo__oculto" aria-label="Saldo oculto"></span>';
    if (estado === 'carregando') meio = '<span class="bs-skel" style="width:200px;height:40px;margin:4px 0;background:currentColor;opacity:.18" aria-label="Carregando saldo"></span>';
    if (estado === 'erro') meio = '<span class="t-corpo-m" style="display:flex;gap:8px;align-items:center;min-height:48px">' + icon('wifi-off') + 'Não deu para atualizar. <u>Tentar de novo</u></span>';
    return `<div class="celula" style="justify-items:stretch"><span class="cab rotulo">${estado[0].toUpperCase() + estado.slice(1)}</span><div class="bs-saldo" data-saldo="${estado}"><div class="bs-saldo__topo">${rot}${olho(estado !== 'oculto')}</div>${meio}<div class="bs-saldo__rodape"><span class="bs-saldo__rende">Rende 100% do CDI</span><span class="bs-saldo__link">Ver extrato ${icon('chevron-direita', 16)}</span></div></div></div>`;
  };
  const caixaSaldo = $('#saldos');
  const desenharSaldos = () => { caixaSaldo.innerHTML = ['visível', 'oculto', 'carregando', 'erro'].map(saldo).join(''); ligarOlhos(); };
  function ligarOlhos() {
    caixaSaldo.querySelectorAll('[data-olho]').forEach((b) => b.addEventListener('click', () => {
      const card = b.closest('.bs-saldo'); const novo = card.dataset.saldo === 'oculto' ? 'visível' : 'oculto';
      const cel = card.parentElement; cel.outerHTML = saldo(novo); ligarOlhos();
      const n = caixaSaldo.querySelector(`[data-saldo="${novo}"] [data-olho]`); if (n) n.focus();
    }));
  }
  desenharSaldos();

  /* ---------- Cartões ---------- */
  const cartao = (tipo, cls) => `<div class="bs-cartao ${cls}" ${cls.includes('fisico') ? 'id="cartao-fisico"' : ''}><div class="bs-cartao__topo"><span class="bs-cartao__marca">bolso</span><span class="bs-cartao__tipo">${tipo}</span></div><span class="bs-cartao__chip"></span><div class="bs-cartao__base"><span><span class="bs-cartao__final" style="display:block">•••• 4821</span><span class="bs-cartao__nome">Ana Lima</span></span><span class="bs-cartao__bandeira"></span></div><span class="bs-cartao__cadeado">${icon('cadeado', 40)}</span></div>`;
  $('#cartoes').innerHTML = cartao('Crédito', 'cartao--fisico') + cartao('Virtual', 'bs-cartao--virtual') + cartao('Bloqueado', 'is-bloqueado');
  const bloq = document.querySelector('[data-bloqueio]');
  bloq.addEventListener('click', () => {
    const on = bloq.getAttribute('aria-checked') !== 'true'; bloq.setAttribute('aria-checked', String(on));
    document.getElementById('cartao-fisico').classList.toggle('is-bloqueado', on);
    toast(on ? 'info' : 'sucesso', on ? 'Cartão bloqueado. Compras novas serão recusadas.' : 'Cartão desbloqueado.');
  });

  /* ---------- Barra de abas ---------- */
  const TABS = [['Início', 'home'], ['Extrato', 'extrato'], ['Cartões', 'cartao'], ['Perfil', 'usuario']];
  const tb = $('#tabbar-demo');
  tb.innerHTML = TABS.map(([n, i], k) => `<button class="bs-tab" ${k === 0 ? 'aria-current="page"' : ''}><span class="bs-tab__indicador">${icon(i)}</span>${n}</button>`).join('');
  tb.querySelectorAll('.bs-tab').forEach((b) => b.addEventListener('click', () => { tb.querySelectorAll('.bs-tab').forEach((x) => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'page'); }));

  /* ---------- Teclado ---------- */
  let centavos = 0;
  const visor = $('#visor'); const tec = $('#teclado-demo');
  const teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '⌫'];
  tec.innerHTML = teclas.map((t) => `<button class="bs-tecla ${t === '00' || t === '⌫' ? 'bs-tecla--sem-fundo' : ''}" data-t="${t}" ${t === '⌫' ? 'aria-label="Apagar"' : ''}>${t}</button>`).join('');
  const digitar = (t) => {
    if (t === '⌫') centavos = Math.floor(centavos / 10);
    else if (centavos < 1e9) centavos = Number(String(centavos) + t);
    visor.textContent = dinheiro(centavos / 100);
  };
  tec.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) digitar(b.dataset.t); });

  /* ---------- Índice: seção atual ---------- */
  const links = [...document.querySelectorAll('.indice a')];
  const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle('is-atual', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main > section').forEach((s) => obs.observe(s));

  window.Bolso.iniciarLogo();
  window.Bolso.iniciarTema();
  window.BolsoIcons.hydrate();
})();
