"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Bot, Send, Trash2, LockKeyhole, LoaderCircle, Sparkles } from "lucide-react";

type SuggestedCard = { subject: string; front: string; back: string };
type SuggestedError = { subject: string; question: string; mistake: string; correction: string; category?: string };
type Message = { id: string; role: "user" | "assistant"; text: string; createdAt: string; suggestedCards?: SuggestedCard[]; suggestedErrors?: SuggestedError[]; cardsSaved?: boolean; errorsSaved?: boolean };
type ImageAttachment = { name: string; mimeType: string; dataUrl: string };
type Grade = { id: string; institution?: string; subject: string; assessment: string; score: number; max: number; passingScore?: number; date: string };
type StudyLog = { id: string; subject: string; topic: string; minutes: number; confidence: number; date: string };
type Subject = { id: string; name: string; unit: string; chapter: string; pages: string; status: string; notes: string };
type Task = { id: string; title: string; date: string; time: string; category: string; priority: string; done: boolean; notes: string };
const KEY = "central-estudos-tutor-chat-v1";

export default function TutorChat({ grades, logs, subjects, tasks, initialPrompt = "", initialAttachments = [], initialMode = "chat" }: { grades: Grade[]; logs: StudyLog[]; subjects: Subject[]; tasks: Task[]; initialPrompt?: string; initialAttachments?: ImageAttachment[]; initialMode?: "analysis" | "cards" | "chat" }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setMessages(JSON.parse(raw) as Message[]); } catch { /* mantém vazio */ }
    setReady(true);
  }, []);
  useEffect(() => { if (initialPrompt.trim()) setText(initialPrompt); }, [initialPrompt]);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(messages)); }, [messages, ready]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = text.trim();
    if (!prompt || sending) return;
    const now = new Date().toISOString();
    const isPreparedRequest = Boolean(initialPrompt.trim()) && prompt === initialPrompt.trim();
    const responseMode = isPreparedRequest ? initialMode : (/MODO_ANALISE_COMPLETA/.test(prompt) ? "analysis" : /MODO_GERAR_CARTOES/.test(prompt) ? "cards" : "chat");
    const requestAttachments = isPreparedRequest ? initialAttachments.filter(item => item.dataUrl) : [];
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
        body: JSON.stringify({
          messages: [...messages, userMessage].slice(-20).map(({ role, text }) => ({ role, content: text })),
          responseMode,
          attachments: requestAttachments,
          academicContext: {
            grades: grades.slice(0, 60),
            studyLogs: logs.slice(0, 60),
            subjects: subjects.slice(0, 60),
            tasks: tasks.slice(0, 100),
            activeLearning: (() => {
              try {
                return {
                  flashcards: JSON.parse(localStorage.getItem("ce-flashcards-v1") || "[]").slice(0, 100),
                  errorbook: JSON.parse(localStorage.getItem("ce-errorbook-v1") || "[]").slice(0, 100)
                };
              } catch { return { flashcards: [], errorbook: [] }; }
            })(),
            agendaObservations: (() => { try { return JSON.parse(localStorage.getItem("central-estudos-agenda-observations-v1") || "[]").slice(0, 40); } catch { return []; } })(),
            dailyPlanner: (() => { try { return JSON.parse(localStorage.getItem("central-estudos-daily-book-v1") || "{}"); } catch { return {}; } })(),
            currentDate: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
          }
        })
      });
      const payload = await response.json() as { reply?: string; suggestedCards?: SuggestedCard[]; suggestedErrors?: SuggestedError[]; error?: string };
      if (!response.ok || typeof payload.reply !== "string") throw new Error(payload.error || "Não foi possível obter uma resposta.");
      let visibleReply = payload.reply;
      let plannerChanged = false;
      let auditChanged = false;
      const addPattern = /\[AGENDA_ADD:(\d{4}-\d{2}-\d{2})\]([\s\S]*?)\[\/AGENDA_ADD\]/gi;
      const removePattern = /\[AGENDA_REMOVE:(\d{4}-\d{2}-\d{2})\]([\s\S]*?)\[\/AGENDA_REMOVE\]/gi;
      const notePattern = /\[AGENDA_NOTE:(\d{4}-\d{2}-\d{2})\]([\s\S]*?)\[\/AGENDA_NOTE\]/gi;
      try {
        const plannerKey = "central-estudos-daily-book-v1";
        const auditKey = "central-estudos-agenda-observations-v1";
        const planner = JSON.parse(localStorage.getItem(plannerKey) || '{"checks":{},"customItems":{}}');
        const audit = JSON.parse(localStorage.getItem(auditKey) || "[]");
        for (const match of payload.reply.matchAll(addPattern)) {
          const day = match[1], title = match[2].trim().slice(0, 180);
          if (title && day >= "2020-01-01" && day <= "2035-12-31") {
            planner.customItems ||= {};
            planner.customItems[day] ||= [];
            if (!planner.customItems[day].includes(title)) planner.customItems[day].push(title);
            audit.unshift({id:crypto.randomUUID?.() ?? String(Date.now()),date:day,action:"TutorIA adicionou à agenda",item:title,source:"TutorIA"});
            plannerChanged = true;
            auditChanged = true;
          }
        }
        for (const match of payload.reply.matchAll(removePattern)) {
          const day = match[1], title = match[2].trim();
          if (planner.customItems?.[day]?.includes(title)) {
            planner.customItems[day] = planner.customItems[day].filter((item:string) => item !== title);
            audit.unshift({id:crypto.randomUUID?.() ?? String(Date.now()),date:day,action:"TutorIA removeu da agenda",item:title,source:"TutorIA"});
            plannerChanged = true;
            auditChanged = true;
          }
        }
        for (const match of payload.reply.matchAll(notePattern)) {
          const day = match[1], reason = match[2].trim().slice(0, 400);
          if (reason) { audit.unshift({id:crypto.randomUUID?.() ?? String(Date.now()),date:day,action:"justificativa registrada",item:reason,source:"TutorIA"}); auditChanged = true; }
        }
        if (plannerChanged) {
          localStorage.setItem(plannerKey, JSON.stringify(planner));
          window.dispatchEvent(new Event("ce-agenda-ai-change"));
        }
        localStorage.setItem(auditKey, JSON.stringify(audit.slice(0, 200)));
        if (plannerChanged || auditChanged) window.dispatchEvent(new Event("ce-agenda-manual-change"));
        visibleReply = visibleReply.replace(addPattern, "").replace(removePattern, "").replace(notePattern, "").trim();
      } catch { /* a conversa permanece disponível mesmo se uma ação não puder ser salva */ }
      const postItMatch = payload.reply.match(/\[POSTIT:(yellow|blue|pink|green|purple)\]([\s\S]*?)\[\/POSTIT\]/i);
      if (postItMatch?.[2]?.trim()) {
        try {
          const notesKey = "central-estudos-notes-v1";
          const currentNotes = JSON.parse(localStorage.getItem(notesKey) || "[]") as Array<{id:string;text:string;color:string;updatedAt:string}>;
          currentNotes.unshift({ id: crypto.randomUUID?.() ?? String(Date.now()), text: postItMatch[2].trim().slice(0, 500), color: postItMatch[1].toLowerCase(), updatedAt: new Date().toISOString() });
          localStorage.setItem(notesKey, JSON.stringify(currentNotes.slice(0, 100)));
          window.dispatchEvent(new Event("ce-ai-sticky-note"));
          visibleReply = visibleReply.replace(postItMatch[0], "").trim();
        } catch { /* mantém a resposta mesmo se não for possível salvar o post-it */ }
      }
      setMessages(current => [...current, { id: crypto.randomUUID?.() ?? String(Date.now()), role: "assistant", text: visibleReply, createdAt: new Date().toISOString(), suggestedCards: Array.isArray(payload.suggestedCards) ? payload.suggestedCards : [], suggestedErrors: Array.isArray(payload.suggestedErrors) ? payload.suggestedErrors : [] }]);
      setNotice("Resposta recebida do TutorIA.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Falha de conexão com o TutorIA.";
      setNotice(message + " Sua pergunta continua salva neste navegador.");
    } finally { setSending(false); }
  }
  function saveSuggestedCards(messageId: string) {
    const message = messages.find(item => item.id === messageId);
    if (!message?.suggestedCards?.length || message.cardsSaved) return;
    const now = new Date();
    const due = now.getFullYear() + "-" + String(now.getMonth()+1).padStart(2,"0") + "-" + String(now.getDate()).padStart(2,"0");
    let existing: Array<Record<string, unknown>> = [];
    try { const value = JSON.parse(localStorage.getItem("ce-flashcards-v1") || "[]"); if (Array.isArray(value)) existing = value; } catch { existing = []; }
    const additions = message.suggestedCards.filter(card => card.subject?.trim() && card.front?.trim() && card.back?.trim()).map(card => ({ id: crypto.randomUUID?.() ?? String(Date.now())+Math.random(), subject: card.subject.slice(0,100), front: card.front.slice(0,1600), back: card.back.slice(0,2400), due, interval: 0, repetitions: 0, createdAt: due }));
    if (!additions.length) return;
    localStorage.setItem("ce-flashcards-v1", JSON.stringify([...additions, ...existing]));
    window.dispatchEvent(new Event("ce-ai-cards-added"));
    setMessages(current => current.map(item => item.id === messageId ? { ...item, cardsSaved: true } : item));
    setNotice(additions.length + " cartão(ões) adicionados após sua confirmação.");
  }
  function saveSuggestedErrors(messageId: string) {
    const message = messages.find(item => item.id === messageId);
    if (!message?.suggestedErrors?.length || message.errorsSaved) return;
    const createdAt = new Date().toISOString();
    let existing: Array<Record<string, unknown>> = [];
    try { const value = JSON.parse(localStorage.getItem("ce-errorbook-v1") || "[]"); if (Array.isArray(value)) existing = value; } catch { existing = []; }
    const additions = message.suggestedErrors.filter(item => item.subject?.trim() && item.question?.trim() && item.mistake?.trim() && item.correction?.trim()).map(item => ({ id: crypto.randomUUID?.() ?? String(Date.now())+Math.random(), subject: item.subject.slice(0,100), question: item.question.slice(0,500), mistake: item.mistake.slice(0,1800), correction: item.correction.slice(0,1800), done: false, category: item.category || "Identificado pela TutorIA", status: "Precisa revisar", createdAt }));
    if (!additions.length) return;
    localStorage.setItem("ce-errorbook-v1", JSON.stringify([...additions, ...existing]));
    window.dispatchEvent(new Event("ce-ai-errors-added"));
    setMessages(current => current.map(item => item.id === messageId ? { ...item, errorsSaved: true } : item));
    setNotice(additions.length + " registro(s) de erro adicionados após sua confirmação.");
  }
  function clear() {
    if (!window.confirm("Apagar o histórico deste chat neste navegador?")) return;
    setMessages([]); setNotice("Histórico local apagado.");
  }

  return <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
    <section className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"><Bot size={21}/></div><div><h2 className="font-semibold">Tutor de Estudos</h2><p className="text-xs text-slate-500">{process.env.NEXT_PUBLIC_ASSISTANT_API_URL ? "Chat pessoal · backend configurado" : "Chat pessoal · conexão pendente"}</p></div></div><button type="button" onClick={clear} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" title="Apagar conversa"><Trash2 size={16}/></button></header>
      <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4 dark:bg-slate-950/40">
        <div className="flex gap-3"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white"><Bot size={16}/></div><div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><p className="font-semibold">Olá! Este será seu espaço de tutoria.</p><p className="mt-1">Peça explicações, exercícios, revisões e organização da rotina. Conte compromissos, motivos de faltas e mudanças desejadas na agenda. A TutorIA deverá considerar também as alterações feitas manualmente e registrar observações sem desfazer suas escolhas.</p><p className="mt-2 text-xs text-amber-700 dark:text-amber-300">{process.env.NEXT_PUBLIC_ASSISTANT_API_URL ? "As respostas dependem da disponibilidade do serviço conectado." : "A conexão com a IA ainda não está configurada. As mensagens ficam salvas neste navegador."}</p></div></div>
        {messages.map(message => <div key={message.id} className={"flex gap-3 " + (message.role === "user" ? "justify-end" : "")}>{message.role === "assistant" && <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white"><Bot size={16}/></div>}<div className={"max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 " + (message.role === "user" ? "rounded-tr-sm bg-emerald-800 text-white" : "rounded-tl-sm border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200")}>{message.text}
          {message.suggestedCards && message.suggestedCards.length > 0 && <div className="mt-3 space-y-2 border-t border-slate-200 pt-3"><p className="text-xs font-semibold">Cartões sugeridos para sua conferência</p>{message.suggestedCards.map((card,index)=><div key={index} className="rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800"><p className="font-semibold text-emerald-800 dark:text-emerald-200">{card.subject}</p><p className="mt-1"><strong>Pergunta:</strong> {card.front}</p><p className="mt-1 whitespace-pre-wrap"><strong>Resposta:</strong> {card.back}</p></div>)}<button type="button" disabled={message.cardsSaved} onClick={()=>saveSuggestedCards(message.id)} className="rounded-lg bg-emerald-800 px-3 py-2 text-xs font-semibold text-white disabled:opacity-60">{message.cardsSaved ? "Cartões salvos" : "Conferi: adicionar cartões"}</button></div>}
          {message.suggestedErrors && message.suggestedErrors.length > 0 && <div className="mt-3 space-y-2 border-t border-slate-200 pt-3"><p className="text-xs font-semibold">Erros identificados para sua conferência</p>{message.suggestedErrors.map((item,index)=><div key={index} className="rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800"><p className="font-semibold text-emerald-800 dark:text-emerald-200">{item.subject} · {item.category || "Categoria a revisar"}</p><p className="mt-1"><strong>Questão:</strong> {item.question}</p><p className="mt-1"><strong>Raciocínio:</strong> {item.mistake}</p><p className="mt-1"><strong>Correção:</strong> {item.correction}</p></div>)}<button type="button" disabled={message.errorsSaved} onClick={()=>saveSuggestedErrors(message.id)} className="rounded-lg border border-emerald-800 px-3 py-2 text-xs font-semibold text-emerald-900 disabled:opacity-60">{message.errorsSaved ? "Erros salvos" : "Conferi: registrar erros"}</button></div>}
        </div></div>)}
      </div>
      <form onSubmit={send} className="border-t border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"><div className="flex items-end gap-2"><textarea value={text} onChange={e => setText(e.target.value)} rows={2} maxLength={2000} placeholder="Peça uma explicação, ajuste a rotina, registre um compromisso ou conte por que algo não foi realizado..." className="min-h-12 flex-1 resize-y rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-white"/><button disabled={!text.trim() || sending} className="flex h-11 items-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">{sending ? <LoaderCircle size={15} className="animate-spin"/> : <Send size={15}/>} {sending ? "Enviando" : "Enviar"}</button></div><div className="mt-2 flex items-center justify-between gap-2"><span className="text-[11px] text-slate-400">Até 2.000 caracteres · histórico local neste dispositivo</span><span className="inline-flex items-center gap-1 text-[11px] text-slate-400"><LockKeyhole size={12}/> {process.env.NEXT_PUBLIC_ASSISTANT_API_URL ? "Conexão protegida pelo backend" : "Sem conexão externa"}</span></div></form>
      {notice && <p role="status" className="px-4 pb-3 text-xs text-slate-500">{notice}</p>}
    </section>
    <aside className="space-y-4">
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40"><div className="flex items-center gap-2 text-amber-900 dark:text-amber-200"><LockKeyhole size={16}/><h3 className="text-sm font-semibold">Conexão e dados acadêmicos</h3></div><p className="mt-2 text-xs leading-5 text-amber-900/80 dark:text-amber-100/80">Quando o backend estiver configurado, a conversa enviará à IA as notas, sessões de estudo e conteúdos cadastrados para personalizar as explicações. A chave Groq fica somente no servidor. Não inclua informações pessoais desnecessárias.</p><p className="mt-2 text-xs text-amber-900/80 dark:text-amber-100/80">{grades.length} avaliações · {logs.length} sessões · {subjects.length} conteúdos disponíveis para análise.</p></section>
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30"><div className="flex items-center gap-2"><Bot size={16} className="text-emerald-800 dark:text-emerald-200"/><h3 className="text-sm font-semibold">Leitura do seu desempenho</h3></div><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">A TutorIA considera as notas por disciplina, a nota máxima, a média mínima quando informada, a evolução entre avaliações e o domínio percebido nas sessões de estudo. Ela usa esses sinais para ajustar o nível das explicações, escolher exercícios e recomendar revisões.</p><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">{tasks.length} compromissos na agenda; {(() => { try { return JSON.parse(localStorage.getItem("central-estudos-agenda-observations-v1") || "[]").length; } catch { return 0; } })()} alterações manuais registradas para análise quando a IA estiver conectada.</p><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">Uma nota isolada não comprova domínio. Quando houver poucos registros ou uma matéria sem nota identificada, a TutorIA deve dizer que ainda não há dados suficientes, em vez de inventar uma conclusão.</p></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><h3 className="text-sm font-semibold">Sugestões de conversa</h3><div className="mt-3 space-y-2">{["Explique um assunto que estou estudando.", "Monte 5 exercícios de matemática para praticar.", "Ajude-me a organizar a preparação para o IFMG.", "Como posso revisar melhor o conteúdo do Bernoulli?"].map(prompt => <button key={prompt} type="button" onClick={() => setText(prompt)} className="w-full rounded-xl bg-slate-50 p-3 text-left text-xs leading-5 text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">{prompt}</button>)}</div></section>
      <p className="text-[11px] leading-5 text-slate-400">As alterações manuais da agenda ficam registradas localmente e são enviadas como contexto quando você conversa com a TutorIA. Análise automática em tempo real, ajustes automáticos de rotina e post-its proativos dependem do backend e das permissões ainda não ativados.</p>
    </aside>
  </div>;
}
