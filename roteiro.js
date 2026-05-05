// ─────────────────────────────────────────────
//  roteiro.js  —  Roteiro completo do chatbot
//  Edite este arquivo para personalizar respostas
// ─────────────────────────────────────────────

const ROTEIRO = [

  // ── NOTAS ─────────────────────────────────────
  {
    id: "notas",
    palavras: ["nota", "notas", "boletim", "média", "desempenho", "aprovado", "reprovado", "prova", "avaliação"],
    topico: "📊 Minhas notas",
    resposta: `Suas notas ficam disponíveis no <strong>Portal do Aluno</strong>, no menu <em>Acadêmico → Notas e Frequência</em>.<br><br>
    📌 <strong>Prazos de lançamento:</strong><br>
    • Provas parciais: até 10 dias após a prova<br>
    • Notas finais: até 5 dias após o término do semestre<br><br>
    Se uma nota ainda não apareceu, aguarde o prazo ou entre em contato com a coordenação do seu curso.`,
    sugestoes: ["Como calcular minha média?", "Pedi revisão de prova, e agora?", "Quando saem as notas finais?"]
  },

  // ── BOLETO / FINANCEIRO ───────────────────────
  {
    id: "boleto",
    palavras: ["boleto", "mensalidade", "parcela", "pagamento", "financeiro", "vencimento", "2ª via", "segunda via", "pagar", "dívida", "inadimplente"],
    topico: "💳 2ª via de boleto",
    resposta: `Para emitir a <strong>2ª via do seu boleto</strong>, acesse:<br>
    <em>Portal → Financeiro → Emitir Boleto</em><br><br>
    📅 <strong>Vencimento:</strong> todo dia <strong>10</strong> de cada mês<br>
    ⚠️ Boletos vencidos há mais de 30 dias geram multa de 2% + juros de 0,033%/dia<br><br>
    💡 <strong>Dica:</strong> Ative o débito automático em <em>Financeiro → Configurações</em> e nunca esqueça o pagamento!`,
    sugestoes: ["Posso parcelar um débito em atraso?", "Como solicitar desconto de mensalidade?", "Quando vence minha parcela?"]
  },

  // ── HISTÓRICO ESCOLAR ─────────────────────────
  {
    id: "historico",
    palavras: ["histórico", "histórico escolar", "disciplinas cursadas", "aproveitamento"],
    topico: "📄 Histórico escolar",
    resposta: `Seu <strong>Histórico Escolar</strong> está disponível em:<br>
    <em>Portal → Documentos → Histórico Escolar</em><br><br>
    📄 Você pode emitir em duas versões:<br>
    • <strong>Digital (PDF)</strong> — gratuito, disponível imediatamente<br>
    • <strong>Impresso com carimbo</strong> — retirar na secretaria em até 5 dias úteis<br><br>
    O histórico digital tem validade de <strong>90 dias</strong> e possui QR Code de autenticação.`,
    sugestoes: ["Preciso de histórico autenticado em cartório", "Emitir declaração de matrícula", "Solicitar diploma"]
  },

  // ── DECLARAÇÃO DE MATRÍCULA ───────────────────
  {
    id: "declaracao",
    palavras: ["declaração", "declaração de matrícula", "comprovante", "comprovante de matrícula", "matriculado"],
    topico: "📋 Declaração de matrícula",
    resposta: `A <strong>Declaração de Matrícula</strong> pode ser emitida diretamente pelo portal:<br>
    <em>Portal → Documentos → Declaração de Matrícula</em><br><br>
    ✅ Disponível 24h, em PDF com QR Code de autenticação<br>
    ✅ Aceita por bancos, INSS e órgãos públicos<br>
    ✅ Validade: <strong>30 dias</strong> a partir da emissão<br><br>
    Precisa de declaração com finalidade específica (imposto de renda, militares)? Solicite na <strong>Secretaria</strong>.`,
    sugestoes: ["Histórico escolar", "Solicitar diploma", "Como renovar matrícula?"]
  },

  // ── CALENDÁRIO ACADÊMICO ──────────────────────
  {
    id: "calendario",
    palavras: ["calendário", "datas", "feriado", "recesso", "semestre", "período", "início", "término", "férias"],
    topico: "📅 Calendário acadêmico",
    resposta: `📅 <strong>Calendário Acadêmico 2025</strong><br><br>
    <strong>1º Semestre:</strong><br>
    • Início das aulas: 10/02/2025<br>
    • Provas parciais: 14/04 a 18/04<br>
    • Término: 30/06/2025<br>
    • Provas finais: 07/07 a 11/07<br><br>
    <strong>2º Semestre:</strong><br>
    • Início das aulas: 11/08/2025<br>
    • Provas parciais: 13/10 a 17/10<br>
    • Término: 01/12/2025<br>
    • Provas finais: 08/12 a 12/12<br><br>
    📥 Baixe o calendário completo em: <em>Portal → Acadêmico → Calendário 2025</em>`,
    sugestoes: ["Como trancar matrícula?", "Período de rematrícula", "Quando é o ENADE?"]
  },

  // ── REMATRÍCULA ───────────────────────────────
  {
    id: "rematricula",
    palavras: ["rematrícula", "renovar matrícula", "renovação", "próximo semestre", "continuar"],
    topico: "🔄 Renovar matrícula",
    resposta: `A <strong>rematrícula</strong> para o próximo semestre ocorre entre:<br>
    📆 <strong>01/06 a 20/06/2025</strong><br><br>
    Como renovar:<br>
    1. Acesse <em>Portal → Acadêmico → Rematrícula</em><br>
    2. Selecione as disciplinas do próximo semestre<br>
    3. Confirme e aguarde o e-mail de confirmação<br><br>
    ⚠️ Alunos com <strong>pendências financeiras</strong> ou situação irregular não conseguem renovar. Regularize antes!`,
    sugestoes: ["Tenho dívida no financeiro", "Posso trancar matrícula?", "Grade curricular do meu curso"]
  },

  // ── TRANCAMENTO ───────────────────────────────
  {
    id: "trancamento",
    palavras: ["trancar", "trancamento", "pausar", "afastamento", "pausa"],
    topico: "⏸️ Trancamento de matrícula",
    resposta: `O <strong>trancamento de matrícula</strong> permite pausar seus estudos sem perder o vínculo com a instituição.<br><br>
    📌 <strong>Regras:</strong><br>
    • Prazo: até <strong>30/03</strong> (1º sem.) ou <strong>30/09</strong> (2º sem.)<br>
    • Máximo: 2 semestres consecutivos / 4 no total<br>
    • Alunos do 1º semestre <strong>não</strong> podem trancar<br><br>
    📝 Solicite em: <em>Portal → Acadêmico → Requerimentos → Trancamento</em><br><br>
    Precisa de trancamento emergencial? Procure a coordenação presencialmente com documentação.`,
    sugestoes: ["Como renovar matrícula?", "Transferência de curso", "Falar com coordenador"]
  },

  // ── LOGIN / ACESSO ────────────────────────────
  {
    id: "login",
    palavras: ["login", "senha", "acesso", "entrar", "esqueci", "não consigo", "bloqueado", "conta"],
    topico: "🔐 Problemas de acesso",
    resposta: `Problemas de acesso? Veja as soluções mais comuns:<br><br>
    🔑 <strong>Esqueceu a senha:</strong><br>
    Clique em <em>"Esqueci minha senha"</em> na tela de login e informe seu CPF ou e-mail cadastrado.<br><br>
    🚫 <strong>Conta bloqueada:</strong><br>
    Após 5 tentativas erradas, a conta é bloqueada por 30 minutos automaticamente.<br><br>
    📧 <strong>Primeiro acesso:</strong><br>
    Seu login é o <strong>número de RA</strong> e a senha inicial foi enviada ao e-mail cadastrado na matrícula.<br><br>
    Não resolveu? Contate o suporte em <strong>ti@faculdade.edu.br</strong>`,
    sugestoes: ["Atualizar e-mail cadastrado", "Alterar senha", "Primeiro acesso ao portal"]
  },

  // ── ESTÁGIO ───────────────────────────────────
  {
    id: "estagio",
    palavras: ["estágio", "estagio", "tcle", "contrato de estágio", "empresa", "obrigatório"],
    topico: "💼 Estágio",
    resposta: `Para questões de <strong>Estágio</strong>, a instituição possui uma central dedicada:<br><br>
    📍 <em>Portal → Estágio → Central de Estágios</em><br><br>
    Você encontra:<br>
    • Vagas de estágio parceiras<br>
    • Modelos de contrato e TCLE<br>
    • Formulário de aprovação de empresa<br>
    • Relatórios e avaliações<br><br>
    📧 Dúvidas: <strong>estagio@faculdade.edu.br</strong><br>
    🕐 Atendimento: Seg–Sex, 9h–17h`,
    sugestoes: ["TCC e trabalho de conclusão", "Grade curricular", "Certificado de conclusão"]
  },

  // ── TCC ───────────────────────────────────────
  {
    id: "tcc",
    palavras: ["tcc", "trabalho de conclusão", "monografia", "projeto final", "orientador"],
    topico: "📝 TCC",
    resposta: `Informações sobre o <strong>Trabalho de Conclusão de Curso (TCC)</strong>:<br><br>
    📌 Acesse: <em>Portal → Acadêmico → TCC</em><br><br>
    Nesta área você encontra:<br>
    • Regulamento e normas ABNT da instituição<br>
    • Formulário de escolha de orientador<br>
    • Templates e modelos oficiais<br>
    • Cronograma de entrega e bancas<br><br>
    ⚠️ <strong>Prazo de inscrição para banca:</strong> até 45 dias antes da defesa<br><br>
    Sua coordenação de curso também pode indicar orientadores disponíveis.`,
    sugestoes: ["Estágio obrigatório", "Grade curricular do meu curso", "Colação de grau"]
  },

  // ── DIPLOMA / CERTIFICADO ─────────────────────
  {
    id: "diploma",
    palavras: ["diploma", "certificado", "certificado de conclusão", "colação", "formatura"],
    topico: "🎓 Diploma e formatura",
    resposta: `Sobre <strong>Diploma e Formatura</strong>:<br><br>
    🎓 <strong>Colação de grau:</strong><br>
    • Solicitação via <em>Portal → Documentos → Solicitação de Diploma</em><br>
    • Somente para alunos com todas as disciplinas concluídas<br>
    • Prazo de emissão: até <strong>60 dias</strong> após a conclusão<br><br>
    📜 <strong>Certificado de conclusão provisório:</strong><br>
    Disponível imediatamente após a colação, enquanto o diploma é processado.<br><br>
    💡 Formatura particular ou com cerimônia? Fale com a Comissão de Formatura pelo e-mail <strong>formatura@faculdade.edu.br</strong>`,
    sugestoes: ["Histórico escolar", "Declaração de conclusão", "Colação de grau antecipada"]
  },

  // ── SECRETARIA / HUMANO ───────────────────────
  {
    id: "secretaria",
    palavras: ["secretaria", "atendimento", "humano", "pessoa", "falar", "contato", "email", "telefone", "presencial"],
    topico: "🏢 Falar com a secretaria",
    resposta: `Você pode falar com a <strong>Secretaria Acadêmica</strong> pelos canais abaixo:<br><br>
    📞 <strong>Telefone:</strong> (98) 3333-0000<br>
    📧 <strong>E-mail:</strong> secretaria@faculdade.edu.br<br>
    📍 <strong>Presencial:</strong> Bloco A, Sala 102<br>
    🕐 <strong>Horário:</strong> Segunda a Sexta, 8h às 18h<br><br>
    ⚡ Para urgências fora do horário, envie um e-mail que respondemos no próximo dia útil.`,
    sugestoes: ["Falar com coordenador", "Ouvidoria", "Portal do professor"]
  },

];

// ── Resposta padrão quando nada é encontrado ──
const RESPOSTA_PADRAO = {
  resposta: `Não encontrei uma resposta específica para sua dúvida. 😊<br><br>
  Tente usar palavras-chave como: <strong>notas, boleto, histórico, matrícula, estágio, senha</strong>...<br><br>
  Ou entre em contato diretamente com nossa <strong>Secretaria:</strong><br>
  📞 (98) 3333-0000 · secretaria@faculdade.edu.br<br>
  🕐 Seg–Sex, 8h–18h`,
  sugestoes: ["Notas e boletim", "2ª via de boleto", "Falar com a secretaria"]
};
