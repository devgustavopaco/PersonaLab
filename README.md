# Persona Lab — Simule seu público antes de ir ao ar

> Ferramenta de simulação de personas com IA para análise de copy publicitário.

---

## O problema que eu quis resolver

Todo copywriter ou gestor de tráfego já passou por isso: escreve um anúncio, acha que ficou ótimo, sobe a campanha — e o CTR vai ao chão. O problema não era o produto, era que o texto não conversava com quem ia ler.

Hoje o processo de validação de copy é lento e caro: ou você rodeia de pessoas do público-alvo, ou gasta dinheiro testando criativos até descobrir qual funciona. Ambas as opções têm atrito.

O **Persona Lab** resolve isso antes de ir ao ar. Você cola o anúncio, descreve o público e recebe em segundos a reação simulada de 3 pessoas reais daquele segmento — com objeções, gatilhos emocionais e uma headline alternativa para cada uma.

---

Com pouco tempo disponível, a escolha foi clara: em vez de construir algo grande pela metade, construir algo pequeno até o fim — e colocar o máximo de inovação possível dentro desse escopo.

Ferramentas de persona existem. ChatGPT existe. Mas com pouco tempo, não dá para competir em funcionalidade com produtos que têm meses de desenvolvimento. Dá para competir em **forma**.

Por isso cada decisão foi tomada pensando em como extrair o máximo impacto com o mínimo de complexidade:

- Em vez de um formulário genérico, **personas com nome, idade e voz própria** — o usuário ouve Mariana, 31 anos, professora, não lê um relatório
- Em vez de um resultado de texto corrido, **cards estruturados** que separam objeção, gatilho e headline de forma escaneável
- Em vez de uma interface neutra, **um visual que comunica credibilidade** para o público de gestores e copywriters

A inovação com pouco tempo não é reinventar a roda — é ter clareza sobre qual problema resolver e ir fundo nele. O Persona Lab não tenta fazer tudo. Ele faz uma coisa muito bem: colocar o copy em frente ao público antes de gastar dinheiro em tráfego.

---

## Como funciona tecnicamente

### Stack

| Camada      | Tecnologia                                 |
| ----------- | ------------------------------------------ |
| Frontend    | Next.js 16 (App Router)                    |
| Linguagem   | TypeScript                                 |
| Estilização | CSS inline + Tailwind v4 + CSS Keyframes   |
| IA          | API de linguagem natural (server-side)     |
| Fonte       | Space Grotesk (Google Fonts via next/font) |

### Fluxo da aplicação

```
Usuário digita copy + público-alvo
        ↓
POST /api/analyze (Route Handler — server-side)
        ↓
Prompt estruturado enviado ao modelo de linguagem
        ↓
Modelo retorna JSON com 3 personas simuladas
        ↓
Frontend renderiza os cards com animação escalonada
```

A chave de API fica em `.env` (nunca exposta ao cliente, pois a chamada é feita na Route Handler server-side).

### Estrutura do projeto

```
persona-simulator/
├── app/
│   ├── layout.tsx          # Font Space Grotesk + metadados
│   ├── globals.css         # Animações CSS (grid, orbs, fadeInUp, radar)
│   ├── page.tsx            # Interface principal — todo o UI
│   └── api/
│       └── analyze/
│           └── route.ts    # Route Handler — chamada server-side à IA
├── public/
│   └── persona.png         # Logo
└── .env                    # Chave de API (não commitado)
```

### O prompt de IA

O prompt instrui o modelo a:

1. Criar personas com nome, idade e profissão **brasileiros e realistas**
2. Responder em **primeira pessoa** (cria empatia ao ler)
3. Ser **crítico** — nem todas as personas clicam
4. Retornar **apenas JSON válido** (sem texto extra)

Esse último ponto é crítico: `JSON.parse()` direto na resposta, com uma limpeza de blocos de código markdown antes de parsear.

---

## Por que essa interface?

### Decisão 1 — Uma tela só

Nenhuma navegação, nenhum dashboard, nenhum menu. O usuário entra, cola o texto, clica. O resultado aparece na mesma tela. Isso não é preguiça de desenvolver — é uma decisão intencional. Ferramentas de análise perdem usuários na curva de aprendizado, não na falta de funcionalidade.

### Decisão 2 — Personas humanizadas, não métricas

Poderia ter mostrado "Score de clareza: 7.2" ou "Taxa estimada de clique: 34%". Não fiz isso. Fiz **Mariana, 31 anos, professora** dizendo em primeira pessoa por que não clicaria no seu anúncio. O impacto é completamente diferente. Você não analisa um número — você ouve uma pessoa.

### Decisão 3 — Visual escuro e técnico

O público-alvo dessa ferramenta são gestores de tráfego, copywriters e times de marketing. Eles passam o dia em dashboards de Meta Ads, Google Ads, ferramentas de CRM. Um visual escuro, denso em informação e com estética tecnológica comunica credibilidade nesse contexto — e diferencia da maioria das ferramentas de "marketing com IA" que usam gradientes pastéis e ícones fofos.

### Decisão 4 — Feedback imediato no formato certo

Cada persona entrega exatamente o que importa antes de uma campanha:

- **Por que clicaria/não clicaria** — valida o raciocínio do copy
- **Desconfiança** — aponta objeções que você pode rebater
- **O que chama atenção** — reforça o que funcionar
- **Headline sugerida** — entregável imediato, não só diagnóstico

---

## Como o usuário usa isso na prática

**Cenário real:** Uma agência vai subir um anúncio de produto de emagrecimento para Instagram. Antes de aprovar o criativo, o gestor cola o texto no Persona Lab, seleciona o preset "Mulheres, 25-35 anos, mães, classe B, Instagram" e analisa.

Em 5 segundos ele descobre que uma das personas ficou desconfiante com a promessa de "8kg em 30 dias" — e que a headline funcionaria melhor se mencionasse a rotina de mãe, não a academia. Ele ajusta o copy. A campanha vai ao ar com mais contexto do que teria sem a ferramenta.

Isso é o que muda no processo: a validação que antes levava dias (ou não acontecia) agora acontece em 30 segundos, sem reunião, sem budget de teste.

---

## Como rodar localmente

```bash
# Clone o repositório
git clone <repo-url>
cd persona-simulator

# Instale as dependências
npm install

# Configure a chave de API no arquivo .env

# Rode o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

---

## Próximos passos (se tivesse mais tempo)

- Salvar histórico de análises por sessão
- Exportar resultado como PDF/imagem para apresentação
- Modo comparativo: testar 2 versões do copy lado a lado
- Personas customizadas (o usuário define a persona manualmente)
- Integração com Meta Ads para puxar o copy diretamente do anúncio ativo
