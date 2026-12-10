"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Bot, Send, Trash2, LockKeyhole, LoaderCircle, Sparkles } from "lucide-react";

type Message = { id: string; role: "user" | "assistant"; text: string; createdAt: string };
const KEY = "central-estudos-tutor-chat-v1";

export default function TutorChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setMessages(JSON.parse(raw) as Message[]); } catch { /* mantém vazio */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(messages)); }, [messages, ready]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = text.trim();
    if (!prompt || sending) return;
    const now = new Date().toISOString();
    const userMessage: Message = { id: crypto.randomUUID?.() ?? String(Date.now()), role: "user", text: prompt, createdAt: now };
    setMessages(current => [...current, userMessage]);
    setText("");
    const endpoint = process.env.NEXT_PUBLIC_ASSISTANT_API_URL;
    if (!endpoint) {
      setNotice("Mensagem salva neste navegador. A IA ainda não está conectada: configure o backend para habilitar respostas reais.");
      return;
    }
    setSending(true);
    try {
      const response = await fetch((endpoint.endsWith("/") ? endpoint.slice(0, -1) : endpoint) + "/api/assistant", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage].slice(-20).map(({ role, text }) => ({ role, content: text })) })
      });
      const payload = await response.json();
      if (!response.ok || typeof payload.reply !== "string") throw new Error(payload.error || "Não foi possível obter uma resposta.");
      setMessages(current => [...current, { id: crypto.randomUUID?.() ?? String(Date.now()), role: "assistant", text: payload.reply, createdAt: new Date().toISOString() }]);
      setNotice("Resposta recebida do TutorIA.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Falha de conexão com o TutorIA.";
      setNotice(message + " Sua pergunta continua salva neste navegador.");
    } finally { setSending(false); }
  }
  function clear() {
    if (!window.confirm("Apagar o histórico deste chat neste navegador?")) return;
    setMessages([]); setNotice("Histórico local apagado.");
  }

  return <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
    <section className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"><Bot size={21}/></div><div><h2 className="font-semibold">Tutor de Estudos</h2><p className="text-xs text-slate-500">{process.env.NEXT_PUBLIC_ASSISTANT_API_URL ? "Chat pessoal · backend configurado" : "Chat pessoal · conexão pendente"}</p></div></div><button type="button" onClick={clear} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" title="Apagar conversa"><Trash2 size={16}/></button></header>
      <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4 dark:bg-slate-950/40">
        <div className="flex gap-3"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white"><Bot size={16}/></div><div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><p className="font-semibold">Olá! Este será seu espaço de tutoria.</p><p className="mt-1">Aqui você poderá pedir explicações, exercícios, revisões e ajuda com o planejamento. Também será o canal para conversas iniciadas pelo tutor.</p><p className="mt-2 text-xs text-amber-700 dark:text-amber-300">{process.env.NEXT_PUBLIC_ASSISTANT_API_URL ? "As respostas dependem da disponibilidade do serviço conectado." : "A conexão com a IA ainda não está configurada. As mensagens ficam salvas neste navegador."}</p></div></div>
        {messages.map(message => <div key={message.id} className={"flex gap-3 " + (message.role === "user" ? "justify-end" : "")}>{message.role === "assistant" && <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white"><Bot size={16}/></div>}<div className={"max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 " + (message.role === "user" ? "rounded-tr-sm bg-emerald-800 text-white" : "rounded-tl-sm border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200")}>{message.text}</div></div>)}
      </div>
      <form onSubmit={send} className="border-t border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"><div className="flex items-end gap-2"><textarea value={text} onChange={e => setText(e.target.value)} rows={2} maxLength={2000} placeholder="Escreva sua dúvida ou o que deseja estudar..." className="min-h-12 flex-1 resize-y rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-white"/><button disabled={!text.trim() || sending} className="flex h-11 items-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">{sending ? <LoaderCircle size={15} className="animate-spin"/> : <Send size={15}/>} {sending ? "Enviando" : "Enviar"}</button></div><div className="mt-2 flex items-center justify-between gap-2"><span className="text-[11px] text-slate-400">Até 2.000 caracteres · histórico local neste dispositivo</span><span className="inline-flex items-center gap-1 text-[11px] text-slate-400"><LockKeyhole size={12}/> {process.env.NEXT_PUBLIC_ASSISTANT_API_URL ? "Conexão protegida pelo backend" : "Sem conexão externa"}</span></div></form>
      {notice && <p role="status" className="px-4 pb-3 text-xs text-slate-500">{notice}</p>}
    </section>
    <aside className="space-y-4">
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40"><div className="flex items-center gap-2 text-amber-900 dark:text-amber-200"><LockKeyhole size={16}/><h3 className="text-sm font-semibold">Integração pendente</h3></div><p className="mt-2 text-xs leading-5 text-amber-900/80 dark:text-amber-100/80">O chat usa um endereço de backend configurado em NEXT_PUBLIC_ASSISTANT_API_URL. A chave Groq permanece exclusivamente no servidor. Sem essa variável, o chat salva mensagens localmente e informa que a IA está indisponível.</p></section>
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30"><div className="flex items-center gap-2"><Bot size={16} className="text-emerald-800 dark:text-emerald-200"/><h3 className="text-sm font-semibold">Contexto acadêmico para a TutorIA</h3></div><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">Perfil estruturado que deverá acompanhar as conversas quando a IA for conectada. Não contém nome completo, endereço, documentos ou credenciais.</p><div className="mt-3 space-y-3 text-xs leading-5 text-slate-700 dark:text-slate-200">
        <div><b>Estudante</b><p>13 anos em dezembro de 2026; completa 14 em 7 de junho de 2027. Cursará o 9º ano em 2027. Material Bernoulli como referência escolar principal.</p></div>
        <div><b>Objetivos e prioridades</b><p>Aprendizagem sólida no 9º ano; IFMG como prioridade principal; CEFET-MG e COLTEC como trilhas de alta prioridade. OBMEP e OBI prioritárias. Acompanhar ONHB, OBG, OBA/OBAFOG e outras oportunidades compatíveis, sempre conferindo idade, série, data de corte e edital oficial.</p></div>
        <div><b>Rotina semanal conhecida</b><p>Escola de segunda a sexta, 07:00–12:35; CCAA segunda e quarta, 12:35–16:00; ISMART por 1 hora em dias úteis; natação terça e quinta, 17:00–17:45; vôlei sexta, 15:30–16:50, e sábado, 08:00–09:30; esteira 30 minutos segunda, quarta e sábado (sábado preferencialmente à tarde). Duolingo diariamente e ao menos 30 minutos para demandas escolares em dias letivos. Considerar deslocamentos, refeições e descanso.</p></div>
        <div><b>Estilo de aprendizagem e ferramentas</b><p>Usar explicações naturais, claras e sem linguagem artificial; dividir assuntos difíceis em etapas; combinar explicação, exemplo resolvido, prática, correção e revisão espaçada. Recomendar materiais concretos, plataformas e atividades com justificativa. Inglês com Duolingo, filmes, músicas e livros; considerar Khan Academy, Portal da OBMEP, OBI, PhET, GeoGebra, BBC Learning English e British Council quando pertinentes.</p></div>
        <div><b>Interesses e projetos</b><p>Tecnologia, programação, criação de projetos, IA, robótica/hardware, música e instrumentos, escrita de poemas, Marvel (especialmente Spider-Man e Loki), Fórmula 1 e McLaren. Projetos relevantes: VERA (água e sustentabilidade), ELION (hardware e computação local) e atividades do ISMART/Coruja Lab. Usar esses interesses como exemplos e temas de projetos, sem forçar toda recomendação a se relacionar com eles.</p></div>
        <div><b>Experiências e acompanhamento</b><p>Participação em atividades do ISMART, debates e simulações; previsão de simulação/debate em maio de 2027. Sprint Behring concluída; acompanhar futuras oportunidades da Behring Academy adequadas ao 9º ano. Be My Eyes: apenas conhecer por enquanto e respeitar a idade mínima oficial antes de qualquer participação.</p></div>
        <div><b>Preferências e limites</b><p>Organização híbrida: autonomia para tarefas comuns e sugestões flexíveis; pedir aprovação antes de alterar compromissos importantes. Não recomendar LALA Bootcamp. Não inventar notas, resultados, capítulos Bernoulli, prazos ou regras. Não transformar todos os interesses em obrigações nem preencher todo o tempo livre. Priorizar opções gratuitas ou econômicas e verificar antes de recomendar compras.</p></div>
      </div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><div className="flex items-center gap-2"><Sparkles size={16} className="text-emerald-700"/><h3 className="text-sm font-semibold">O que o tutor deverá fazer</h3></div><ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600 dark:text-slate-300"><li>• Explicar conteúdos do 9º ano com exemplos.</li><li>• Criar exercícios, quizzes e flashcards originais.</li><li>• Corrigir respostas e identificar erros recorrentes.</li><li>• Relacionar dúvidas ao Bernoulli e às trilhas de seleção.</li><li>• Recomendar materiais, ferramentas e oportunidades.</li><li>• Iniciar revisões e acompanhamentos com limites configuráveis.</li></ul></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><h3 className="text-sm font-semibold">Sugestões de conversa</h3><div className="mt-3 space-y-2">{["Explique um assunto que estou estudando.", "Monte 5 exercícios de matemática para praticar.", "Ajude-me a organizar a preparação para o IFMG.", "Como posso revisar melhor o conteúdo do Bernoulli?"].map(prompt => <button key={prompt} type="button" onClick={() => setText(prompt)} className="w-full rounded-xl bg-slate-50 p-3 text-left text-xs leading-5 text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">{prompt}</button>)}</div></section>
      <p className="text-[11px] leading-5 text-slate-400">Envio de PDFs, imagens, geração de respostas e mensagens proativas serão habilitados após a implementação do backend e das permissões necessárias.</p>
    </aside>
  </div>;
}
