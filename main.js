let painelLogado = false;
let marmitas = [];

// ── NAVEGAÇÃO ──
function showPage(name) {
  // Proteger painel — redireciona para login se não estiver logado
  if (name === 'painel' && !painelLogado) { name = 'painel-login'; }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({top: 0, behavior: 'smooth'});
  } else {
    console.warn('Página não encontrada:', name);
  }
}
function scrollToId(id) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth'});
  }, 120);
}

// ── MOBILE NAV ──
function toggleMobileNav() { document.getElementById('mobileNav').classList.toggle('open'); }
function closeMobileNav() { document.getElementById('mobileNav').classList.remove('open'); }

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── VALIDAÇÃO ──
function validateField(input, type) {
  const errEl = document.getElementById(input.id + '-err');
  let valid = true;
  if (type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
  if (type === 'password') valid = input.value.length >= 6;
  input.classList.toggle('error', !valid && input.value.length > 0);
  input.classList.toggle('valid', valid);
  if (errEl) errEl.classList.toggle('show', !valid && input.value.length > 0);
}

// ── MÁSCARAS ──
function maskCPF(el) {
  let v = el.value.replace(/\D/g,'').slice(0,11);
  if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/,'$1.$2.$3-$4');
  else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{0,3})/,'$1.$2.$3');
  else if (v.length > 3) v = v.replace(/(\d{3})(\d{0,3})/,'$1.$2');
  el.value = v;
}
function maskPhone(el) {
  let v = el.value.replace(/\D/g,'').slice(0,11);
  if (v.length > 10) v = v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3');
  else if (v.length > 6) v = v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3');
  else if (v.length > 2) v = v.replace(/(\d{2})(\d{0,5})/,'($1) $2');
  el.value = v;
}
function maskCEP(el) {
  let v = el.value.replace(/\D/g,'').slice(0,8);
  if (v.length > 5) v = v.replace(/(\d{5})(\d{0,3})/,'$1-$2');
  el.value = v;
}
function maskCNPJ(el) {
  let v = el.value.replace(/\D/g,'').slice(0,14);
  if (v.length > 12) v = v.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{0,2})/,'$1.$2.$3/$4-$5');
  else if (v.length > 8) v = v.replace(/(\d{2})(\d{3})(\d{3})(\d{0,4})/,'$1.$2.$3/$4');
  else if (v.length > 5) v = v.replace(/(\d{2})(\d{3})(\d{0,3})/,'$1.$2.$3');
  else if (v.length > 2) v = v.replace(/(\d{2})(\d{0,3})/,'$1.$2');
  el.value = v;
}

// ── LOGIN ──
function handleLogin() {
  const email = document.getElementById('login-email');
  const senha = document.getElementById('login-senha');
  validateField(email, 'email');
  validateField(senha, 'password');
  if (!email.classList.contains('valid') || !senha.classList.contains('valid')) {
    showToast('⚠️ Por favor, corrija os campos antes de continuar.');
    return;
  }
  showToast('✅ Acesso verificado. Redirecionando...');
  setTimeout(() => showPage('home'), 1800);
}

// ── CADASTRO FAMÍLIA ──
function handleCadastro() {
  const required = ['cad-nome','cad-cpf','cad-tel','cad-email','cad-aluno','cad-serie','cad-escola','cad-rua','cad-bairro','cad-cep','cad-pessoas','cad-ponto'];
  let ok = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el || !el.value.trim()) { if(el) el.style.borderColor = 'var(--error)'; ok = false; }
    else el.style.borderColor = '';
  });
  if (!document.getElementById('cad-termos').checked) {
    showToast('⚠️ Você precisa aceitar os termos para continuar.'); return;
  }
  if (!ok) { showToast('⚠️ Preencha todos os campos obrigatórios.'); return; }
  document.getElementById('cadastro-form').style.display = 'none';
  document.getElementById('cadastro-success').classList.add('show');
  window.scrollTo({top: 0, behavior: 'smooth'});
  showToast('🎉 Pré-cadastro realizado com sucesso!');
}

// ── CADASTRO ESCOLA ──
function handleEscolaCadastro() {
  const required = ['esc-nome','esc-cnpj','esc-rede','esc-rua','esc-bairro','esc-cep','esc-cidade','esc-estado','esc-resp','esc-email','esc-tel'];
  let ok = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el || !el.value.trim()) { if(el) el.style.borderColor = 'var(--error)'; ok = false; }
    else el.style.borderColor = '';
  });
  if (!document.getElementById('esc-termos').checked) {
    showToast('⚠️ Você precisa aceitar os termos para continuar.'); return;
  }
  if (!ok) { showToast('⚠️ Preencha todos os campos obrigatórios.'); return; }
  document.getElementById('escola-form').style.display = 'none';
  document.getElementById('escola-success').classList.add('show');
  window.scrollTo({top: 0, behavior: 'smooth'});
  showToast('🏫 Escola cadastrada com sucesso!');
}

// ── MAPA ──
function buscarNoMapa() {
  const query = document.getElementById('map-search-input').value.trim();
  if (!query) { showToast('⚠️ Digite o nome ou endereço da escola.'); return; }
  const encoded = encodeURIComponent('escola ' + query + ' Brasil');
  document.getElementById('map-frame').src =
    'https://maps.google.com/maps?q=' + encoded + '&output=embed&hl=pt-BR';
  showToast('🔍 Buscando no mapa...');
}

// ── NOTIFICAÇÕES ──
function requestNotification() {
  const btn = document.getElementById('notif-btn');
  const status = document.getElementById('notif-status');
  if (!('Notification' in window)) { status.textContent = 'Seu navegador não suporta notificações.'; return; }
  if (Notification.permission === 'granted') {
    status.textContent = '✅ Notificações já estão ativadas!';
    new Notification('Do Prato ao Lar 🍽️', { body: 'Você será notificado sobre novas distribuições de marmitas!' });
    return;
  }
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      btn.textContent = '✅ Notificações ativadas!';
      btn.style.background = 'var(--sage)';
      status.textContent = '🎉 Perfeito! Avisaremos você sobre cada distribuição.';
      new Notification('Do Prato ao Lar 🍽️', { body: 'Você será avisado sobre as distribuições de marmitas!' });
    } else {
      status.textContent = 'Permissão negada. Você pode ativar nas configurações do navegador.';
    }
  });
}



// ═══════════════════════════════════
// PAINEL DA ESCOLA
// ═══════════════════════════════════
const PAINEL_USERS = [
  { user: 'escola@escola.com',  pass: '1234',   nome: 'Escola (Tester)' },
  { user: 'admin@pratolar.com', pass: 'admin2024', nome: 'Administrador' }
];



function loginPainel() {
  const u = document.getElementById('painel-user').value.trim().toLowerCase();
  const p = document.getElementById('painel-pass').value;
  const errEl = document.getElementById('painel-login-error');
  const match = PAINEL_USERS.find(x => x.user === u && x.pass === p);
  if (!match) { errEl.classList.add('show'); return; }
  errEl.classList.remove('show');
  painelLogado = true;
  document.getElementById('painel-user-label').textContent = '👤 ' + match.nome;
  document.getElementById('painel-user').value = '';
  document.getElementById('painel-pass').value = '';
  showPage('painel');
  renderMarmitas();
  showToast('✅ Bem-vindo(a), ' + match.nome + '!');
}

function logoutPainel() {
  painelLogado = false;
  showPage('home');
  showToast('👋 Você saiu do painel.');
}

function toggleDia(el) { el.classList.toggle('ativo'); }

function adicionarMarmita() {
  const cardapio = document.getElementById('m-cardapio').value.trim();
  const qtd = document.getElementById('m-qtd').value.trim();
  const data = document.getElementById('m-data').value;
  const hora = document.getElementById('m-hora').value;
  const obs = document.getElementById('m-obs').value.trim();
  const dias = [...document.querySelectorAll('.dia-btn.ativo')].map(d => d.dataset.dia).join(', ');

  if (!cardapio || !qtd || !data || !hora) {
    showToast('⚠️ Preencha cardápio, quantidade, data e horário.'); return;
  }

  const [ano, mes, dia] = data.split('-');
  const dataFmt = dia + '/' + mes + '/' + ano;

  marmitas.unshift({
    id: Date.now(),
    cardapio, qtd: parseInt(qtd), data: dataFmt, hora, obs, dias,
    status: 'disponivel'
  });

  // Limpar form
  document.getElementById('m-cardapio').value = '';
  document.getElementById('m-qtd').value = '';
  document.getElementById('m-data').value = '';
  document.getElementById('m-hora').value = '';
  document.getElementById('m-obs').value = '';
  document.querySelectorAll('.dia-btn.ativo').forEach(d => d.classList.remove('ativo'));

  renderMarmitas();
  atualizarStats();
  showToast('🍱 Oferta publicada com sucesso!');
}

function encerrarMarmita(id) {
  const m = marmitas.find(x => x.id === id);
  if (m) { m.status = 'encerrada'; renderMarmitas(); atualizarStats(); showToast('✅ Oferta encerrada.'); }
}

function excluirMarmita(id) {
  marmitas = marmitas.filter(x => x.id !== id);
  renderMarmitas(); atualizarStats();
  showToast('🗑️ Oferta removida.');
}

function renderMarmitas() {
  const container = document.getElementById('marmita-lista-inner');
  if (marmitas.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">🍱</div><p>Nenhuma oferta publicada ainda.<br>Use o formulário acima para adicionar.</p></div>';
    return;
  }
  container.innerHTML = marmitas.map(m => `
    <div class="marmita-item">
      <div class="marmita-info">
        <h4>🍱 ${m.cardapio}</h4>
        <p>📦 ${m.qtd} marmitas &nbsp;·&nbsp; 📅 ${m.data} &nbsp;·&nbsp; ⏰ até ${m.hora}${m.dias ? ' &nbsp;·&nbsp; 📆 ' + m.dias : ''}${m.obs ? '<br>💬 ' + m.obs : ''}</p>
      </div>
      <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap">
        <span class="marmita-status ${m.status === 'disponivel' ? 'status-disponivel' : 'status-encerrada'}">
          ${m.status === 'disponivel' ? '✅ Disponível' : '🔴 Encerrada'}
        </span>
        ${m.status === 'disponivel' ? `<button class="btn-encerrar" onclick="encerrarMarmita(${m.id})">Encerrar</button>` : ''}
        <button class="btn-excluir" onclick="excluirMarmita(${m.id})">Excluir</button>
      </div>
    </div>
  `).join('');
}

function atualizarStats() {
  const ativas = marmitas.filter(m => m.status === 'disponivel');
  const encerradas = marmitas.filter(m => m.status === 'encerrada');
  const totalMarmitas = ativas.reduce((s, m) => s + m.qtd, 0);
  document.getElementById('stat-total').textContent = marmitas.length;
  document.getElementById('stat-ativas').textContent = ativas.length;
  document.getElementById('stat-marmitas').textContent = totalMarmitas;
  document.getElementById('stat-encerradas').textContent = encerradas.length;
}

// Proteger acesso direto ao painel — integrado na função original
// (proteção já embutida na função showPage principal abaixo)

// Data mínima = hoje
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('m-data');
  if (dateInput) { dateInput.min = new Date().toISOString().split('T')[0]; }
});