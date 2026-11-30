/* Bolso — protótipo navegável (sem framework). Cada tela é uma função que devolve HTML; ações ficam em data-acao. */
(function () {
  const { icon, dinheiro, toast: toastBase, carregar } = window.Bolso;
  const raiz = document.getElementById('telas');
  const toast = (t, m) => toastBase(t, m, document.getElementById('toasts-app'));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Estado ---------- */
  const inicial = () => ({
    saldo: 12480.35,
    oculto: false,
    filtro: 'todas',
    bloqueado: false,
    pix: { centavos: 0, nome: 'Carlos Mendes', iniciais: 'CM', chave: 'Celular (••) •••••-4521', mensagem: 'almoço de sexta' },
    transacoes: [
      { id: 1, dia: 'Hoje', titulo: 'Pix recebido', detalhe: 'Carlos Mendes · 14:32', valor: 250, icone: 'entrada', tipo: 'pix' },
      { id: 2, dia: 'Hoje', titulo: 'Mercado Bom Preço', detalhe: 'Cartão de débito · 11:05', valor: -89.9, icone: 'mercado', tipo: 'cartao' },
      { id: 3, dia: 'Ontem', titulo: 'Metrô', detalhe: 'Cartão de débito · 08:12', valor: -4.4, icone: 'transporte', tipo: 'cartao' },
      { id: 4, dia: 'Ontem', titulo: 'Salário', detalhe: 'Empresa Exemplo Ltda. · 07:00', valor: 4250, icone: 'salario', tipo: 'ted' },
      { id: 5, dia: '26 de novembro', titulo: 'Restaurante Sabor da Vila', detalhe: 'Crédito · 13:20', valor: -62.5, icone: 'restaurante', tipo: 'cartao' },
      { id: 6, dia: '26 de novembro', titulo: 'Pix enviado', detalhe: 'Júlia Rocha · 09:41', valor: -120, icone: 'saida', tipo: 'pix' },
    ],
  });
  let S = inicial();
  const pilha = [];
  let atual = null;

  /* ---------- Peças ---------- */
  const status = () => `<div class="bs-statusbar" aria-hidden="true"><span>9:41</span><span class="bs-statusbar__ind"><i style="width:17px"></i><i style="width:15px"></i><i style="width:25px;height:12px"></i></span></div>`;
  const voltar = (titulo, ajuda = true) => `<div class="bs-header bs-header--voltar"><button class="bs-icon-btn bs-icon-btn--transparente" data-acao="voltar" aria-label="Voltar">${icon('seta-esquerda')}</button><h1 class="bs-header__titulo" tabindex="-1">${titulo}</h1>${ajuda ? `<button class="bs-icon-btn bs-icon-btn--transparente" data-acao="ajuda" aria-label="Ajuda">${icon('ajuda')}</button>` : '<span style="width:44px"></span>'}</div>`;
  const tabbar = (ativa) => `<nav class="bs-tabbar" aria-label="Menu principal">${[['home', 'Início', 'home'], ['extrato', 'Extrato', 'extrato'], ['cartoes', 'Cartões', 'cartao'], ['perfil', 'Perfil', 'usuario']].map(([t, n, i]) => `<button class="bs-tab" data-ir="${t}" data-modo="tab" ${t === ativa ? 'aria-current="page"' : ''}><span class="bs-tab__indicador">${icon(i)}</span>${n}</button>`).join('')}</nav>`;
  const valor = (v) => `<span class="bs-valor ${v >= 0 ? 'bs-valor--entrada' : 'bs-valor--saida'}">${v >= 0 ? '+ ' : '− '}${dinheiro(Math.abs(v))}</span>`;
  const transacao = (t) => `<button class="bs-item" data-acao="transacao" data-id="${t.id}"><span class="bs-item__icone ${t.valor < 0 ? 'bs-item__icone--saida' : ''}">${icon(t.icone)}</span><span class="bs-item__texto"><span class="bs-item__titulo">${esc(t.titulo)}</span><span class="bs-item__detalhe">${esc(t.detalhe)}</span></span>${valor(t.valor)}</button>`;

  /* ---------- Telas ---------- */
  const T = {};

  T['boas-vindas'] = () => `${status()}
    <div class="tela__rolagem"><div class="tela__corpo" style="padding-top:16px">
      <span class="bs-logo" style="margin:8px 0 0">bolso</span>
      <div class="ilustra" aria-hidden="true">${icon('salario', 120)}<span class="moeda"></span></div>
      <div class="pontos" aria-hidden="true"><i class="is-on"></i><i></i></div>
      <h1 class="titulo-grande" tabindex="-1">Seu dinheiro, sem letra miúda.</h1>
      <p class="texto-apoio">Conta grátis, rende 100% do CDI desde o primeiro dia e mostra cada tarifa antes de você confirmar.</p>
    </div></div>
    <div class="tela__rodape"><button class="bs-btn bs-btn--bloco" data-ir="pix-intro">Abrir minha conta</button><button class="bs-btn bs-btn--fantasma bs-btn--bloco" data-ir="entrar">Já tenho conta</button></div>`;

  T['pix-intro'] = () => `${status()}${voltar('', false)}
    <div class="tela__rolagem"><div class="tela__corpo">
      <div class="ilustra ilustra--pix" aria-hidden="true">${icon('pix', 112)}</div>
      <div class="pontos" aria-hidden="true"><i></i><i class="is-on"></i></div>
      <h1 class="titulo-grande" tabindex="-1">Pix em três toques.</h1>
      <ol class="passos"><li><b>1</b>Escolha quem recebe</li><li><b>2</b>Digite o valor</li><li><b>3</b>Confira e confirme</li></ol>
    </div></div>
    <div class="tela__rodape"><button class="bs-btn bs-btn--bloco" data-ir="entrar">Continuar</button></div>`;

  T['entrar'] = () => `${status()}${voltar('Entrar')}
    <div class="tela__rolagem"><form class="tela__corpo" id="form-entrar" novalidate>
      <p class="texto-apoio">Use o CPF e a senha de 6 números. <br>Para testar, qualquer senha com 6 números entra.</p>
      <div class="bs-field"><label class="bs-field__label" for="l-cpf">CPF</label><div class="bs-field__box"><input class="bs-field__input" id="l-cpf" value="123.456.789-09" inputmode="numeric" autocomplete="username"></div></div>
      <div class="bs-field" id="f-senha"><label class="bs-field__label" for="l-senha">Senha</label><div class="bs-field__box"><input class="bs-field__input" id="l-senha" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" aria-describedby="l-ajuda"><button class="bs-field__acao" type="button" data-acao="ver-senha" aria-label="Mostrar senha">${icon('olho')}</button></div><span class="bs-field__ajuda" id="l-ajuda">6 números.</span></div>
      <button class="bs-btn bs-btn--fantasma" type="button" data-acao="esqueci" style="justify-self:start;padding-left:0">Esqueci minha senha</button>
      <button class="bs-btn bs-btn--bloco" type="submit" id="btn-entrar">Entrar</button>
    </form></div>`;

  T['home'] = () => {
    const ult = S.transacoes.slice(0, 3);
    return `${status()}
    <div class="tela__rolagem ${S.oculto ? 'bs-oculto' : ''}"><div class="bs-header"><div class="bs-header__saudacao"><span class="bs-avatar">AL</span><span><span class="t-corpo-s" style="display:block;color:var(--bs-color-text-secondary)">Bom dia,</span><h1 class="t-h3" tabindex="-1">Ana</h1></span></div><div class="bs-header__acoes"><button class="bs-icon-btn" data-acao="ajuda" aria-label="Ajuda">${icon('ajuda')}</button><button class="bs-icon-btn" data-acao="avisos" aria-label="Notificações">${icon('sino')}</button></div></div>
    <div class="tela__corpo">
      <div class="bs-saldo"><div class="bs-saldo__topo"><span class="bs-saldo__rotulo">Saldo disponível</span><button class="bs-saldo__olho" data-acao="olho" aria-label="${S.oculto ? 'Mostrar saldo' : 'Esconder saldo'}" aria-pressed="${S.oculto}">${icon(S.oculto ? 'olho-fechado' : 'olho')}</button></div>
        ${S.oculto ? '<span class="bs-saldo__oculto" role="img" aria-label="Saldo oculto"></span>' : `<span class="bs-saldo__valor">${dinheiro(S.saldo)}</span>`}
        <div class="bs-saldo__rodape"><span class="bs-saldo__rende">Rende 100% do CDI</span><button class="bs-saldo__link" data-ir="extrato" data-modo="tab">Ver extrato ${icon('chevron-direita', 16)}</button></div></div>
      <div class="atalhos"><button class="bs-atalho" data-ir="pix-valor"><span class="bs-atalho__circulo">${icon('pix')}</span>Pix</button><button class="bs-atalho" data-acao="pagar"><span class="bs-atalho__circulo">${icon('boleto')}</span>Pagar</button><button class="bs-atalho" data-ir="pix-valor"><span class="bs-atalho__circulo">${icon('transferir')}</span>Transferir</button><button class="bs-atalho" data-acao="cobrar"><span class="bs-atalho__circulo">${icon('qrcode')}</span>Cobrar</button></div>
      <button class="bs-card fatura" data-ir="cartoes" data-modo="tab" style="border:0;text-align:left;cursor:pointer;color:inherit"><span class="fatura__topo"><span>${icon('cartao')}Fatura atual</span><span class="bs-badge bs-badge--marca">Aberta</span></span><span class="t-numero-l bs-valor" style="font:800 28px/36px var(--bs-font-display)">${dinheiro(1236.4)}</span><small>Fecha em 3 de dez · vence em 10 de dez</small><span class="bs-progresso"><i style="width:25%"></i></span><small class="t-legenda">Limite disponível <span class="bs-valor" style="font:inherit">${dinheiro(3763.6)}</span></small></button>
      <div class="secao-titulo"><h2>Últimas movimentações</h2><button class="link" data-ir="extrato" data-modo="tab">Ver tudo</button></div>
      <div class="bs-lista">${ult.map(transacao).join('')}</div>
    </div></div>${tabbar('home')}`;
  };

  T['extrato'] = () => {
    const f = S.filtro;
    const lista = S.transacoes.filter((t) => f === 'todas' || (f === 'entradas' ? t.valor > 0 : f === 'saidas' ? t.valor < 0 : t.tipo === 'pix'));
    const dias = [...new Set(lista.map((t) => t.dia))];
    const ent = lista.filter((t) => t.valor > 0).reduce((a, t) => a + t.valor, 0), sai = lista.filter((t) => t.valor < 0).reduce((a, t) => a + t.valor, 0);
    const chip = (k, n) => `<button class="bs-chip" data-acao="filtro" data-f="${k}" aria-pressed="${f === k}">${icon('check', 16)}${n}</button>`;
    return `${status()}<div class="bs-header"><h1 class="t-h2" tabindex="-1">Extrato</h1><button class="bs-icon-btn" data-acao="buscar" aria-label="Buscar no extrato">${icon('busca')}</button></div>
    <div class="tela__rolagem ${S.oculto ? 'bs-oculto' : ''}"><div class="tela__corpo">
      <div class="linha" role="group" aria-label="Filtrar extrato" style="display:flex;gap:8px;flex-wrap:wrap">${chip('todas', 'Todas')}${chip('entradas', 'Entradas')}${chip('saidas', 'Saídas')}${chip('pix', 'Pix')}</div>
      <div class="bs-card" style="display:flex;justify-content:space-between"><span><span class="t-legenda" style="display:block;color:var(--bs-color-text-secondary)">Entrou</span>${valor(ent)}</span><span style="text-align:right"><span class="t-legenda" style="display:block;color:var(--bs-color-text-secondary)">Saiu</span>${valor(sai || -0)}</span></div>
      <p class="bs-sr" aria-live="polite">${lista.length} movimentações</p>
      ${dias.length ? dias.map((d) => `<p class="dia">${d}</p><div class="bs-lista">${lista.filter((t) => t.dia === d).map(transacao).join('')}</div>`).join('') : '<p class="vazio">Nada por aqui com esse filtro.</p>'}
    </div></div>${tabbar('extrato')}`;
  };

  T['pix-valor'] = () => {
    const v = S.pix.centavos / 100, passou = v > S.saldo;
    return `${status()}${voltar('Pix')}
    <div class="tela__rolagem"><div class="tela__corpo">
      <div class="contato"><span class="bs-avatar">${S.pix.iniciais}</span><span style="flex:1"><b>${S.pix.nome}</b><span>${S.pix.chave}</span></span><button class="link" data-acao="trocar-contato">Trocar</button></div>
      <div class="valor-pix"><p class="t-rotulo-s" style="color:var(--bs-color-text-secondary)" id="rot-valor">Quanto você quer enviar?</p>
        <p class="visor ${v ? '' : 'is-zero'}" id="visor" aria-live="polite" aria-describedby="rot-valor">${dinheiro(v)}</p>
        <p class="saldo-linha ${passou ? 'is-erro' : ''}" id="saldo-linha">${passou ? 'Valor maior que o saldo de ' + dinheiro(S.saldo) : 'Saldo disponível: ' + (S.oculto ? 'oculto' : dinheiro(S.saldo))}</p></div>
    </div></div>
    <div class="tela__rodape" style="padding-bottom:8px"><button class="bs-btn bs-btn--bloco" data-ir="pix-confirma" id="btn-continuar" ${!v || passou ? 'disabled' : ''}>Continuar</button></div>
    <div class="bs-teclado" id="teclado">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '⌫'].map((t) => `<button class="bs-tecla ${t === '00' || t === '⌫' ? 'bs-tecla--sem-fundo' : ''}" data-tecla="${t}" ${t === '⌫' ? 'aria-label="Apagar"' : ''}>${t}</button>`).join('')}</div>`;
  };

  T['pix-confirma'] = () => `${status()}${voltar('Revisar Pix')}
    <div class="tela__rolagem"><div class="tela__corpo">
      <div class="resumo"><span class="bs-avatar">${S.pix.iniciais}</span><span class="grande">${dinheiro(S.pix.centavos / 100)}</span><span>para ${S.pix.nome}</span></div>
      <div class="detalhes"><div><span>CPF</span><b>•••.456.789-••</b></div><div><span>Instituição</span><b>Banco Exemplo S.A.</b></div><div><span>Chave</span><b>${S.pix.chave}</b></div><div><span>Quando</span><b>Agora</b></div><div><span>Tarifa</span><b style="color:var(--bs-color-text-brand)">Grátis</b></div><div><span>Mensagem</span><b>${S.pix.mensagem}</b></div></div>
      <div class="bs-alert bs-alert--info">${icon('info')}<div><b class="bs-alert__titulo">Confira antes de enviar</b><span class="bs-alert__texto">Depois de confirmado, o Pix não pode ser desfeito pelo app.</span></div></div>
    </div></div>
    <div class="tela__rodape"><button class="bs-btn bs-btn--bloco" data-acao="confirmar-pix">Confirmar e enviar</button><button class="bs-btn bs-btn--fantasma bs-btn--bloco" data-acao="voltar">Editar valor</button></div>`;

  T['pix-sucesso'] = () => `${status()}
    <div class="tela__rolagem"><div class="tela__corpo" style="padding-top:32px">
      <div class="resumo"><span class="selo-ok">${icon('check', 40)}</span><h1 class="t-h1" tabindex="-1">Pix enviado</h1><span>${dinheiro(S.pix.ultimo)} para ${S.pix.nome}</span><span class="t-legenda">30 nov 2026 · 14:36</span></div>
      <p class="t-sobretitulo" style="color:var(--bs-color-text-secondary);margin-bottom:-16px">Comprovante</p>
      <div class="detalhes"><div><span>Para</span><b>${S.pix.nome}</b></div><div><span>Instituição</span><b>Banco Exemplo S.A.</b></div><div><span>De</span><b>Ana Lima · Bolso</b></div><div><span>ID da transação</span><b>E0000•••••2611281436</b></div><div><span>Situação</span><b style="color:var(--bs-color-text-brand)">Concluído</b></div></div>
    </div></div>
    <div class="tela__rodape"><button class="bs-btn bs-btn--secundario bs-btn--bloco" data-acao="compartilhar">${icon('compartilhar')}Compartilhar comprovante</button><button class="bs-btn bs-btn--bloco" data-acao="inicio">Voltar ao início</button></div>`;

  T['cartoes'] = () => {
    const c = (tipo, cls, bloq) => `<div class="bs-cartao ${cls} ${bloq ? 'is-bloqueado' : ''}"><div class="bs-cartao__topo"><span class="bs-cartao__marca">bolso</span><span class="bs-cartao__tipo">${tipo}</span></div><span class="bs-cartao__chip"></span><div class="bs-cartao__base"><span><span class="bs-cartao__final" style="display:block">•••• ${cls ? '7310' : '4821'}</span><span class="bs-cartao__nome">Ana Lima</span></span><span class="bs-cartao__bandeira"></span></div><span class="bs-cartao__cadeado">${icon('cadeado', 40)}</span></div>`;
    return `${status()}<div class="bs-header"><h1 class="t-h2" tabindex="-1">Cartões</h1><button class="bs-icon-btn" data-acao="novo-cartao" aria-label="Pedir cartão">${icon('mais')}</button></div>
    <div class="tela__rolagem ${S.oculto ? 'bs-oculto' : ''}"><div class="tela__corpo">
      <div class="carrossel" tabindex="0" aria-label="Seus cartões">${c('Crédito', '', S.bloqueado)}${c('Virtual', 'bs-cartao--virtual', false)}</div>
      <div class="linha-controle"><span><b>Bloquear cartão físico</b><span>${S.bloqueado ? 'Compras novas serão recusadas' : 'Use se perdeu ou não acha o cartão'}</span></span><button class="bs-switch" role="switch" aria-checked="${S.bloqueado}" aria-label="Bloquear cartão físico" data-acao="bloquear"></button></div>
      <div class="bs-card fatura"><span class="fatura__topo"><span>${icon('extrato')}Fatura de dezembro</span><span class="bs-badge bs-badge--aviso">Vence dia 10</span></span><span class="bs-valor" style="font:800 28px/36px var(--bs-font-display)">${dinheiro(1236.4)}</span><span class="bs-progresso"><i style="width:25%"></i></span><small>Limite de ${dinheiro(5000)} · disponível <span class="bs-valor" style="font:inherit">${dinheiro(3763.6)}</span></small></div>
      <div class="bs-lista bs-lista--agrupada">
        <button class="bs-item" data-acao="copiar-virtual"><span class="bs-item__icone bs-item__icone--lista">${icon('copiar')}</span><span class="bs-item__texto"><span class="bs-item__titulo">Copiar cartão virtual</span><span class="bs-item__detalhe">Para compras na internet</span></span>${icon('chevron-direita', 20, 'bs-item__seta')}</button>
        <button class="bs-item" data-acao="limite"><span class="bs-item__icone bs-item__icone--lista">${icon('grafico')}</span><span class="bs-item__texto"><span class="bs-item__titulo">Ajustar limite</span><span class="bs-item__detalhe">Até ${dinheiro(8000)}</span></span>${icon('chevron-direita', 20, 'bs-item__seta')}</button>
      </div>
    </div></div>${tabbar('cartoes')}`;
  };

  T['perfil'] = () => {
    const escuro = document.documentElement.getAttribute('data-theme') === 'escuro';
    const item = (i, t, d, a) => `<button class="bs-item" data-acao="${a}"><span class="bs-item__icone bs-item__icone--lista">${icon(i)}</span><span class="bs-item__texto"><span class="bs-item__titulo">${t}</span><span class="bs-item__detalhe">${d}</span></span>${icon('chevron-direita', 20, 'bs-item__seta')}</button>`;
    return `${status()}<div class="tela__rolagem"><div class="tela__corpo" style="padding-top:16px">
      <div class="perfil-topo"><span class="bs-avatar bs-avatar--g">AL</span><h1 class="t-h2" tabindex="-1">Ana Lima</h1><span>Agência 0001 · Conta 12345-6</span></div>
      <div class="linha-controle"><span><b>Tema escuro</b><span>Mais confortável à noite</span></span><button class="bs-switch" role="switch" aria-checked="${escuro}" aria-label="Tema escuro" data-acao="tema"></button></div>
      <div class="bs-lista bs-lista--agrupada">${item('cadeado', 'Segurança', 'Senha, biometria e aparelhos', 'em-breve')}${item('sino', 'Notificações', 'Pix, fatura e rendimento', 'em-breve')}${item('escudo', 'Privacidade', 'Quem vê seus dados', 'em-breve')}${item('ajuda', 'Ajuda', 'Fale com a gente pelo chat', 'ajuda')}</div>
      <button class="bs-btn bs-btn--fantasma bs-btn--bloco" data-acao="sair">${icon('sair')}Sair da conta</button>
    </div></div>${tabbar('perfil')}`;
  };

  const ROTEIRO = [['boas-vindas', 'Boas-vindas'], ['pix-intro', 'Apresentação do Pix'], ['entrar', 'Entrar'], ['home', 'Início com saldo'], ['pix-valor', 'Pix: valor'], ['pix-confirma', 'Pix: revisar'], ['extrato', 'Extrato com filtros'], ['cartoes', 'Cartões e bloqueio'], ['perfil', 'Perfil e tema']];

  /* ---------- Navegação ---------- */
  function render(nome, modo = 'dir') {
    if (!T[nome]) nome = 'boas-vindas';
    const el = document.createElement('section');
    el.className = 'tela ' + (modo === 'tab' ? 'entra-fade' : modo === 'esq' ? 'entra-esq' : modo === 'none' ? '' : 'entra-dir');
    el.setAttribute('aria-label', (ROTEIRO.find((r) => r[0] === nome) || [, nome])[1]);
    el.innerHTML = T[nome]();
    raiz.replaceChildren(el);
    atual = nome;
    window.BolsoIcons.hydrate(el);
    if (location.hash.slice(1) !== nome) history.replaceState(null, '', '#' + nome);
    document.querySelectorAll('#roteiro button').forEach((b) => { if (b.dataset.ir === nome) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    const titulo = el.querySelector('h1[tabindex]');
    if (titulo && modo !== 'none') titulo.focus({ preventScroll: true });
    ligar(el, nome);
  }
  function ir(nome, modo) {
    if (modo === 'tab') { pilha.length = 0; } else if (atual) pilha.push(atual);
    render(nome, modo || 'dir');
  }
  function voltarTela() { const ant = pilha.pop(); render(ant || 'home', 'esq'); }
  const atualizar = () => { const r = raiz.querySelector('.tela__rolagem'); const y = r ? r.scrollTop : 0; render(atual, 'none'); const n = raiz.querySelector('.tela__rolagem'); if (n) n.scrollTop = y; };

  /* ---------- Ações ---------- */
  function ligar(el, nome) {
    if (nome === 'entrar') {
      const form = el.querySelector('#form-entrar');
      const senha = el.querySelector('#l-senha'), campo = el.querySelector('#f-senha'), ajuda = el.querySelector('#l-ajuda');
      senha.addEventListener('input', () => { senha.value = senha.value.replace(/\D/g, ''); campo.classList.remove('is-erro'); senha.removeAttribute('aria-invalid'); ajuda.textContent = '6 números.'; });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (senha.value.length !== 6) { campo.classList.add('is-erro'); senha.setAttribute('aria-invalid', 'true'); ajuda.textContent = senha.value.length ? `Faltam ${6 - senha.value.length} números.` : 'Digite a senha de 6 números.'; senha.focus(); return; }
        carregar(el.querySelector('#btn-entrar'), 1100, () => { pilha.length = 0; render('home', 'dir'); toast('sucesso', 'Que bom te ver, Ana.'); });
      });
    }
  }

  function digitar(t) {
    if (atual !== 'pix-valor') return;
    const c = S.pix.centavos;
    S.pix.centavos = t === '⌫' ? Math.floor(c / 10) : c < 1e8 ? Number(String(c) + t) : c;
    const v = S.pix.centavos / 100, passou = v > S.saldo;
    const visor = raiz.querySelector('#visor'), linha = raiz.querySelector('#saldo-linha'), btn = raiz.querySelector('#btn-continuar');
    visor.textContent = dinheiro(v); visor.classList.toggle('is-zero', !v);
    linha.classList.toggle('is-erro', passou);
    linha.textContent = passou ? 'Valor maior que o saldo de ' + dinheiro(S.saldo) : 'Saldo disponível: ' + (S.oculto ? 'oculto' : dinheiro(S.saldo));
    btn.disabled = !v || passou;
  }

  const ACOES = {
    voltar: voltarTela,
    ajuda: () => toast('info', 'No app real, isto abre o chat de ajuda.'),
    avisos: () => toast('info', 'Nenhum aviso novo.'),
    olho: () => { S.oculto = !S.oculto; atualizar(); const b = raiz.querySelector('[data-acao="olho"]'); if (b) b.focus(); toast('info', S.oculto ? 'Valores escondidos em todo o app.' : 'Valores visíveis de novo.'); },
    pagar: () => toast('info', 'No app real, isto abre a câmera para ler o boleto.'),
    cobrar: () => toast('copiar', 'Link de cobrança copiado.'),
    'ver-senha': (b) => { const inp = raiz.querySelector('#l-senha'); const ver = inp.type === 'password'; inp.type = ver ? 'text' : 'password'; b.setAttribute('aria-label', ver ? 'Esconder senha' : 'Mostrar senha'); b.innerHTML = icon(ver ? 'olho-fechado' : 'olho'); },
    esqueci: () => toast('info', 'Mandamos um link para o seu e-mail.'),
    filtro: (b) => { S.filtro = b.dataset.f; atualizar(); const n = raiz.querySelector(`[data-f="${S.filtro}"]`); if (n) n.focus(); },
    buscar: () => toast('info', 'A busca do extrato fica para a próxima versão.'),
    transacao: (b) => { const t = S.transacoes.find((x) => x.id === Number(b.dataset.id)); toast('info', `${t.titulo}: ${t.valor < 0 ? '−' : '+'} ${dinheiro(Math.abs(t.valor))}`); },
    'trocar-contato': () => toast('info', 'Aqui entraria a lista de contatos.'),
    'confirmar-pix': (b) => carregar(b, 1400, () => {
      const v = S.pix.centavos / 100;
      S.saldo = Math.round((S.saldo - v) * 100) / 100; S.pix.ultimo = v;
      S.transacoes.unshift({ id: Date.now(), dia: 'Hoje', titulo: 'Pix enviado', detalhe: S.pix.nome + ' · 14:36', valor: -v, icone: 'saida', tipo: 'pix' });
      S.pix.centavos = 0; pilha.length = 0; render('pix-sucesso', 'dir');
    }),
    compartilhar: () => toast('copiar', 'Comprovante copiado para compartilhar.'),
    inicio: () => { pilha.length = 0; render('home', 'esq'); toast('sucesso', `Pix enviado. Saldo agora: ${S.oculto ? 'oculto' : dinheiro(S.saldo)}.`); },
    bloquear: () => { S.bloqueado = !S.bloqueado; atualizar(); const b = raiz.querySelector('[data-acao="bloquear"]'); if (b) b.focus(); toast(S.bloqueado ? 'info' : 'sucesso', S.bloqueado ? 'Cartão bloqueado. Dá para desbloquear quando quiser.' : 'Cartão desbloqueado.'); },
    'novo-cartao': () => toast('info', 'Pedido de cartão fica para a próxima versão.'),
    'copiar-virtual': () => toast('copiar', 'Número do cartão virtual copiado.'),
    limite: () => toast('info', 'Ajuste de limite fica para a próxima versão.'),
    tema: (b) => { const on = b.getAttribute('aria-checked') !== 'true'; window.Bolso.aplicarTema(on); b.setAttribute('aria-checked', String(on)); },
    'em-breve': () => toast('info', 'Esta tela fica para a próxima versão do protótipo.'),
    sair: () => { pilha.length = 0; render('entrar', 'esq'); toast('info', 'Você saiu da conta.'); },
  };

  raiz.addEventListener('click', (e) => {
    const alvo = e.target.closest('[data-ir], [data-acao], [data-tecla]');
    if (!alvo || alvo.disabled || alvo.getAttribute('aria-busy') === 'true') return;
    if (alvo.dataset.tecla) return digitar(alvo.dataset.tecla);
    if (alvo.dataset.ir) return ir(alvo.dataset.ir, alvo.dataset.modo);
    const fn = ACOES[alvo.dataset.acao]; if (fn) fn(alvo);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && pilha.length) { voltarTela(); return; }
    if (atual === 'pix-valor' && !e.target.closest('input')) {
      if (/^[0-9]$/.test(e.key)) { digitar(e.key); e.preventDefault(); }
      else if (e.key === 'Backspace') { digitar('⌫'); e.preventDefault(); }
      else if (e.key === 'Enter' && !raiz.querySelector('#btn-continuar').disabled) ir('pix-confirma');
    }
  });

  /* ---------- Roteiro e controles ---------- */
  const rot = document.getElementById('roteiro');
  rot.innerHTML = ROTEIRO.map(([k, n]) => `<li><button data-ir="${k}">${n}</button></li>`).join('');
  rot.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]'); if (!b) return;
    if (b.dataset.ir === 'pix-confirma' && !S.pix.centavos) S.pix.centavos = 25000;
    pilha.length = 0; if (['pix-valor', 'pix-confirma'].includes(b.dataset.ir)) pilha.push('home');
    render(b.dataset.ir, 'tab');
  });
  document.getElementById('recomecar').addEventListener('click', () => { S = inicial(); pilha.length = 0; render('boas-vindas', 'tab'); toast('info', 'Protótipo reiniciado.'); });
  /* Celular escala para caber na janela (monitores menores e notebooks). */
  function escala() {
    const k = window.innerWidth <= 440 ? 1 : Math.min(1, (window.innerHeight - 48) / (844 + 24), (window.innerWidth - 32) / (390 + 24));
    document.documentElement.style.setProperty('--k', Math.max(0.5, k).toFixed(3));
  }
  escala();
  window.addEventListener('resize', escala);

  window.Bolso.iniciarLogo();
  window.Bolso.iniciarTema();
  document.querySelectorAll('[data-tema]').forEach((s) => s.addEventListener('click', () => { if (atual === 'perfil') atualizar(); }));
  window.addEventListener('hashchange', () => { const n = location.hash.slice(1); if (n && n !== atual && T[n]) { pilha.length = 0; render(n, 'tab'); } });
  render(T[location.hash.slice(1)] ? location.hash.slice(1) : 'boas-vindas', 'none');
})();
