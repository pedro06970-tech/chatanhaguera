# 🎓 Portal do Aluno — Chatbot de Suporte

## Como abrir

Basta abrir o arquivo `index.html` no navegador. Não precisa de servidor ou instalação.

---

## 📁 Estrutura dos arquivos

```
portal-aluno-chatbot/
├── index.html     → Estrutura da tela
├── style.css      → Visual / design
├── roteiro.js     → ⭐ Respostas e tópicos (EDITE AQUI)
├── chatbot.js     → Motor do chatbot (não precisa editar)
└── README.md      → Este arquivo
```

---

## ✏️ Como personalizar

Para adicionar ou editar respostas, abra o `roteiro.js`.
Cada item do roteiro segue este formato:

```js
{
  id: "meu_topico",
  palavras: ["palavra1", "palavra2", "palavra3"],  // palavras que ativam esta resposta
  topico: "🎯 Nome do tópico",                     // aparece no menu lateral
  resposta: `Texto da resposta. Pode usar <strong>negrito</strong> e <br> para quebrar linha.`,
  sugestoes: ["Sugestão 1", "Sugestão 2"]          // botões que aparecem após a resposta
},
```

---

## ❓ O que o chatbot responde — Perguntas que funcionam

### 📊 Notas
- Como vejo minhas notas?
- Onde fica meu boletim?
- Quando saem as notas?
- Fui aprovado ou reprovado?

### 💳 Boleto e Financeiro
- Como emito um boleto?
- Preciso da 2ª via da minha mensalidade
- Quando vence meu pagamento?
- Estou inadimplente, o que faço?

### 📄 Histórico Escolar
- Como pego meu histórico?
- Preciso do histórico escolar
- Preciso de um documento das disciplinas cursadas

### 📋 Declaração de Matrícula
- Como emito declaração de matrícula?
- Preciso de comprovante de que estou matriculado
- Declaração para o banco / INSS

### 📅 Calendário Acadêmico
- Quando começam as aulas?
- Quais são as datas do semestre?
- Quando é o período de provas?
- Quando são as férias?

### 🔄 Renovar Matrícula
- Como renovo minha matrícula?
- Período de rematrícula
- Quero continuar no próximo semestre

### ⏸️ Trancamento
- Quero trancar minha matrícula
- Como pausar meus estudos?
- Posso me afastar por um semestre?

### 🔐 Login / Acesso
- Esqueci minha senha
- Não consigo acessar o portal
- Minha conta está bloqueada
- Primeiro acesso ao sistema

### 💼 Estágio
- Como faço para estagiar?
- Onde assino o contrato de estágio?
- Quais vagas de estágio existem?

### 📝 TCC
- Preciso de informações sobre o TCC
- Como escolho meu orientador?
- Normas da monografia

### 🎓 Diploma e Formatura
- Como solicito meu diploma?
- Quando é a colação de grau?
- Certificado de conclusão

### 🏢 Secretaria / Atendimento Humano
- Quero falar com uma pessoa
- Telefone da secretaria
- Atendimento presencial
- E-mail de contato

---

## 🛠️ Tecnologias usadas

- HTML5, CSS3, JavaScript puro
- Fontes: Sora + JetBrains Mono (Google Fonts)
- Sem backend, sem banco de dados, sem dependências
- Funciona 100% offline após carregamento das fontes

---

## 🚀 Para evoluir o projeto

1. **Conectar a uma API real** (Claude, ChatGPT) para respostas dinâmicas
2. **Integrar com sistema acadêmico** para puxar notas e boletos reais
3. **Adicionar login** com RA e senha
4. **Salvar histórico** de conversa no localStorage
5. **Criar painel admin** para editar roteiro sem mexer no código
