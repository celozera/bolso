/* Bolso — utilidades compartilhadas: tema, toast, formatação e logo */
(function () {
  const { icon, logo, hydrate } = window.BolsoIcons;

  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento: segue sem lembrar */ } };
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  /** Aplica o tema em um elemento (padrão: <html>) e sincroniza os switches com data-tema. */
  function aplicarTema(escuro, alvo = document.documentElement) {
    if (escuro) alvo.setAttribute('data-theme', 'escuro'); else alvo.removeAttribute('data-theme');
    document.querySelectorAll('[data-tema]').forEach((s) => s.setAttribute('aria-checked', String(escuro)));
    guardar('bolso-tema', escuro ? 'escuro' : 'claro');
  }
  function iniciarTema(alvo) {
    const salvo = ler('bolso-tema');
    const escuro = salvo ? salvo === 'escuro' : false;
    aplicarTema(escuro, alvo);
    document.querySelectorAll('[data-tema]').forEach((s) => s.addEventListener('click', () => aplicarTema(s.getAttribute('aria-checked') !== 'true', alvo)));
  }

  const TOAST_ICONE = { sucesso: 'sucesso', erro: 'erro', copiar: 'copiar', info: 'info' };
  /** Mostra um toast por 4 s. tipo: sucesso | erro | copiar | info | carregando */
  function toast(tipo, texto, area = document.getElementById('toasts')) {
    if (!area) return;
    const el = document.createElement('div');
    el.className = 'bs-toast';
    el.setAttribute('role', tipo === 'erro' ? 'alert' : 'status');
    const ic = tipo === 'carregando' ? '<span class="bs-spinner" aria-hidden="true"></span>' : icon(TOAST_ICONE[tipo] || 'info', 24, 'bs-icon--' + tipo);
    el.innerHTML = ic + '<span></span>';
    el.lastChild.textContent = texto;
    area.appendChild(el);
    setTimeout(() => { el.classList.add('is-saindo'); setTimeout(() => el.remove(), 260); }, 4000);
  }

  const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const dinheiro = (v) => brl.format(v).replace(/ /g, ' ');

  function iniciarLogo() {
    document.querySelectorAll('[data-logo]').forEach((el) => { el.textContent = 'bolso'; });
  }

  /** Botão com data-carrega: mostra "Processando…" por 1,2 s. */
  function carregar(btn, ms = 1200, fim) {
    if (btn.getAttribute('aria-busy') === 'true') return;
    const html = btn.innerHTML;
    const largura = btn.offsetWidth;
    btn.style.minWidth = largura + 'px';
    btn.setAttribute('aria-busy', 'true');
    btn.innerHTML = '<span class="bs-spinner" aria-hidden="true"></span><span>Processando…</span>';
    setTimeout(() => { btn.innerHTML = html; btn.removeAttribute('aria-busy'); btn.style.minWidth = ''; if (fim) fim(); }, ms);
  }

  window.Bolso = { aplicarTema, iniciarTema, toast, dinheiro, iniciarLogo, carregar, icon, hydrate };
})();
