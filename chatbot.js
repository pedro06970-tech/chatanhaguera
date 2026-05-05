// ─────────────────────────────────────────────
//  chatbot.js  —  Motor do chatbot
//  Não é necessário editar este arquivo
// ─────────────────────────────────────────────

// ── Inicialização ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildTopicsSidebar();
  showWelcome();
  document.getElementById('userInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });
});

// ── Monta o painel de tópicos lateral ─────────────
function buildTopicsSidebar() {
  const list = document.getElementById('topicsList');
  ROTEIRO.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'topic-item';
    btn.innerHTML = `<span class="topic-icon">${item.topico.split(' ')[0]}</span><span>${item.topico.split(' ').slice(1).join(' ')}</span>`;
    btn.onclick = () => triggerTopic(item);
    list.appendChild(btn);
  });
}

// ── Hora atual formatada ───────────────────────
function agora() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

// ── Adiciona mensagem na tela ──────────────────
function addMsg(texto, papel) {
  const msgs = document.getElementById('messages');
  const row = document.createElement('div');
  row.className = `msg-row ${papel === 'user' ? 'user' : ''}`;

  const av = document.createElement('div');
  av.className = `msg-av ${papel === 'user' ? 'user-av' : 'bot-av'}`;
  av.textContent = papel === 'user' ? 'EU' : 'IA';

  const col = document.createElement('div');
  col.className = 'msg-content';
  if (papel === 'user') col.style.alignItems = 'flex-end';

  const bubble = document.createElement('div');
  bubble.className = `bubble ${papel === 'user' ? 'user' : 'bot'}`;
  bubble.innerHTML = texto;

  const time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = agora();

  col.appendChild(bubble);
  col.appendChild(time);
  row.appendChild(av);
  row.appendChild(col);
  msgs.appendChild(row);
  msgs.scrollTop = msgs.scrollHeight;
}

// ── Mostra indicador de digitação ─────────────
function showTyping() {
  const msgs = document.getElementById('messages');
  const row = document.createElement('div');
  row.className = 'msg-row';
  row.id = 'typing-indicator';

  const av = document.createElement('div');
  av.className = 'msg-av bot-av';
  av.textContent = 'IA';

  const col = document.createElement('div');
  col.className = 'msg-content';

  const t = document.createElement('div');
  t.className = 'typing-bubble';
  t.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';

  col.appendChild(t);
  row.appendChild(av);
  row.appendChild(col);
  msgs.appendChild(row);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

// ── Renderiza sugestões de resposta ───────────
function showSuggestions(lista) {
  const box = document.getElementById('suggestions');
  box.innerHTML = '';
  if (!lista || lista.length === 0) return;
  lista.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'suggestion-btn';
    btn.textContent = s;
    btn.onclick = () => processInput(s);
    box.appendChild(btn);
  });
}

// ── Mensagem de boas-vindas ────────────────────
function showWelcome() {
  setTimeout(() => {
    addMsg(`Olá! Sou a <strong>Sofia</strong>, assistente virtual do Portal do Aluno. 👋<br><br>
    Posso te ajudar com <strong>notas, boletos, documentos, matrícula, estágio</strong> e muito mais.<br>
    Digite sua dúvida ou escolha um tópico no menu à esquerda!`, 'bot');
    showSuggestions(["Como acessar minhas notas?", "Emitir 2ª via de boleto", "Problemas de login"]);
  }, 300);
}

// ── Busca resposta no roteiro ──────────────────
function buscarResposta(texto) {
  const normalizado = texto.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // remove acentos

  let melhor = null;
  let melhorScore = 0;

  ROTEIRO.forEach(item => {
    let score = 0;
    item.palavras.forEach(p => {
      const pNorm = p.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (normalizado.includes(pNorm)) {
        // palavras mais longas = mais específicas = maior peso
        score += pNorm.length;
      }
    });
    if (score > melhorScore) {
      melhorScore = score;
      melhor = item;
    }
  });

  return melhorScore > 0 ? melhor : null;
}

// ── Processa a mensagem do usuário ─────────────
function processInput(texto) {
  if (!texto.trim()) return;
  document.getElementById('userInput').value = '';
  document.getElementById('suggestions').innerHTML = '';
  document.getElementById('sendBtn').disabled = true;

  addMsg(texto, 'user');
  showTyping();

  // Simula tempo de "digitação" da Sofia
  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    removeTyping();
    const resultado = buscarResposta(texto);
    if (resultado) {
      addMsg(resultado.resposta, 'bot');
      showSuggestions(resultado.sugestoes);
    } else {
      addMsg(RESPOSTA_PADRAO.resposta, 'bot');
      showSuggestions(RESPOSTA_PADRAO.sugestoes);
    }
    document.getElementById('sendBtn').disabled = false;
  }, delay);
}

// ── Acionado pelo botão ou Enter ──────────────
function handleSend() {
  const val = document.getElementById('userInput').value.trim();
  if (val) processInput(val);
}

// ── Acionado pelo painel lateral ──────────────
function triggerTopic(item) {
  document.getElementById('suggestions').innerHTML = '';
  document.getElementById('sendBtn').disabled = true;
  addMsg(item.topico, 'user');
  showTyping();
  setTimeout(() => {
    removeTyping();
    addMsg(item.resposta, 'bot');
    showSuggestions(item.sugestoes);
    document.getElementById('sendBtn').disabled = false;
  }, 700);
}
