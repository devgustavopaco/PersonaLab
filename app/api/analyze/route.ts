import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  const { adCopy, audience } = await req.json();

  if (!adCopy || !audience) {
    return Response.json({ error: "Dados incompletos" }, { status: 400 });
  }

  const prompt = `Você vai simular 3 personas diferentes do público-alvo descrito abaixo e analisar um anúncio/copy do ponto de vista de cada uma delas.

PÚBLICO-ALVO: ${audience}

ANÚNCIO/COPY:
"${adCopy}"

Gere exatamente 3 personas distintas dentro desse público. Para cada persona, retorne um JSON com este formato:

{
  "personas": [
    {
      "nome": "nome brasileiro realista",
      "idade": número,
      "profissao": "profissão",
      "descricao": "2 frases descrevendo quem é essa pessoa",
      "clicaria": true ou false,
      "por_que": "explicação direta em primeira pessoa de por que clicaria ou não (2-3 frases)",
      "desconfianca": "o que gera desconfiança ou objeção nesse anúncio para ela (1-2 frases)",
      "chama_atencao": "o que mais chama atenção positivamente (1-2 frases)",
      "headline_sugerida": "uma headline alternativa que funcionaria melhor para essa persona"
    }
  ]
}

Seja realista e crítico. Personas não são sempre positivas. Retorne APENAS o JSON, sem texto antes ou depois.`;

  const message = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 2000,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.choices[0].message.content ?? "";
  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  return Response.json(parsed);
}
