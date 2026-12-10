"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Bot, Send, Paperclip, Trash2, Sparkles, LockKeyhole } from "lucide-react";

type Message = { id: string; role: "user" | "assistant"; text: string; createdAt: string };
const KEY = "central-estudos-tutor-chat-v1";

export default function TutorChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setMessages(JSON.parse(raw) as Message[]); } catch { /* mantém vazio */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(messages)); }, [messages, ready]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) return;
    const now = new Date().toISOString();
    const userMessage: Message = { id: crypto.randomUUID?.() ?? String(Date.now()), role: "user", text: text.trim(), createdAt: now };
    const systemMessage: Message = { id: String(Date.now()) + "-status", role: "assistant", text: "Sua mensagem foi salva neste navegador. O serviço de IA ainda não está conectado, então não consigo analisar nem responder à dúvida por enquanto. Quando a integração segura estiver pronta, este chat passará a usar o contexto dos seus estudos.", createdAt: now };
    setMessages(current => [...current, userMessage, systemMessage]);
    setText("");
    setNotice("Conversa salva localmente; nenhuma mensagem foi enviada a um serviço externo.");
  }
  function clear() {
    if (!window.confirm("Apagar o histórico deste chat neste navegador?")) return;
    setMessages([]); setNotice("Histórico local apagado.");
  }

  return <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
    <section className="flex min-h-[620px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"><Bot size={21}/></div><div><h2 className="font-semibold">Tutor de Estudos</h2><p className="text-xs text-slate-500">Chat pessoal · integração em preparação</p></div></div><button type="button" onClick={clear} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" title="Apagar conversa"><Trash2 size={16}/></button></header>
      <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4 dark:bg-slate-950/40">
        <div className="flex gap-3"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white"><Bot size={16}/></div><div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><p className="font-semibold">Olá! Este será seu espaço de tutoria.</p><p className="mt-1">Aqui você poderá pedir explicações, exercícios, revisões e ajuda com o planejamento. Também será o canal para conversas iniciadas pelo tutor.</p><p className="mt-2 text-xs text-amber-700 dark:text-amber-300">A conexão com a IA ainda não está ativa. Por enquanto, as mensagens ficam apenas salvas neste navegador.</p></div></div>
        {messages.map(message => <div key={message.id} className={"flex gap-3 " + (message.role === "user" ? "justify-end" : "")}>{message.role === "assistant" && <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white"><Bot size={16}/></div>}<div className={"max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 " + (message.role === "user" ? "rounded-tr-sm bg-emerald-800 text-white" : "rounded-tl-sm border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200")}>{message.text}</div></div>)}
      </div>
      <form onSubmit={send} className="border-t border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"><div className="flex items-end gap-2"><textarea value={text} onChange={e => setText(e.target.value)} rows={2} maxLength={2000} placeholder="Escreva sua dúvida ou o que deseja estudar..." className="min-h-12 flex-1 resize-y rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-white"/><button disabled={!text.trim()} className="flex h-11 items-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"><Send size={15}/> Enviar</button></div><div className="mt-2 flex items-center justify-between gap-2"><span className="text-[11px] text-slate-400">Até 2.000 caracteres · armazenamento local</span><span className="inline-flex items-center gap-1 text-[11px] text-slate-400"><LockKeyhole size={12}/> Não enviado à IA</span></div></form>
      {notice && <p role="status" className="px-4 pb-3 text-xs text-slate-500">{notice}</p>}
    </section>
    <aside className="space-y-4">
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40"><div className="flex items-center gap-2 text-amber-900 dark:text-amber-200"><LockKeyhole size={16}/><h3 className="text-sm font-semibold">Integração pendente</h3></div><p className="mt-2 text-xs leading-5 text-amber-900/80 dark:text-amber-100/80">O chat já tem interface e histórico local, mas ainda não conversa com um modelo de IA. A chave do provedor deverá ficar em um backend privado, nunca no código público do site.</p></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><div className="flex items-center gap-2"><Sparkles size={16} className="text-emerald-700"/><h3 className="text-sm font-semibold">O que o tutor deverá fazer</h3></div><ul className="mt-3 space-y-2 text-xs leading-5 text-slate-600 dark:text-slate-300"><li>• Explicar conteúdos do 9º ano com exemplos.</li><li>• Criar exercícios, quizzes e flashcards originais.</li><li>• Corrigir respostas e identificar erros recorrentes.</li><li>• Relacionar dúvidas ao Bernoulli e às trilhas de seleção.</li><li>• Recomendar materiais, ferramentas e oportunidades.</li><li>• Iniciar revisões e acompanhamentos com limites configuráveis.</li></ul></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"><h3 className="text-sm font-semibold">Sugestões de conversa</h3><div className="mt-3 space-y-2">{["Explique um assunto que estou estudando.", "Monte 5 exercícios de matemática para praticar.", "Ajude-me a organizar a preparação para o IFMG.", "Como posso revisar melhor o conteúdo do Bernoulli?"].map(prompt => <button key={prompt} type="button" onClick={() => setText(prompt)} className="w-full rounded-xl bg-slate-50 p-3 text-left text-xs leading-5 text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">{prompt}</button>)}</div></section>
      <p className="text-[11px] leading-5 text-slate-400">Envio de PDFs, imagens, geração de respostas e mensagens proativas serão habilitados após a implementação do backend e das permissões necessárias.</p>
    </aside>
  </div>;
}
