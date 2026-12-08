import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type Message = { role: "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const messages: Message[] = Array.isArray(body.messages) ? body.messages : [];

    if (messages.length === 0 || messages.length > 20) {
      return NextResponse.json({ error: "Envie uma conversa válida." }, { status: 400 });
    }

    const safeMessages = messages
      .filter((item): item is Message =>
        item && (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" && item.content.trim().length > 0
      )
      .map(({ role, content }) => ({ role, content: content.slice(0, 6000) }));

    if (safeMessages.length === 0) {
      return NextResponse.json({ error: "Não encontrei uma mensagem válida." }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "A IA ainda não foi configurada. Adicione GROQ_API_KEY ao arquivo .env.local." },
        { status: 503 }
      );
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        temperature: 0.4,
        max_tokens: 1200,
        messages: [
          {
            role: "system",
            content: "Você é o tutor da Central de Estudos, para um estudante do 9º ano. Explique com clareza, ensine o raciocínio, faça perguntas para verificar compreensão e não invente informações curriculares, notas ou prazos. Ao ajudar em tarefas, priorize aprendizagem em vez de apenas entregar respostas. Use português brasileiro."
          },
          ...safeMessages
        ]
      }),
      cache: "no-store"
    });

    if (!response.ok) {
      return NextResponse.json({ error: "O serviço de IA não respondeu corretamente. Tente novamente mais tarde." }, { status: 502 });
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) {
      return NextResponse.json({ error: "A IA retornou uma resposta vazia." }, { status: 502 });
    }

    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: "Não foi possível processar a mensagem." }, { status: 400 });
  }
}
