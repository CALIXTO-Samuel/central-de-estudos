"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Sparkles, Trash2, Pencil, X, Check, GripVertical, ArrowRight } from "lucide-react";

type Status = "Ideias" | "A fazer" | "Em andamento" | "Concluído";
type Card = { id: string; title: string; description: string; color: string; status: Status; tag: string; reason: string; createdAt: string };
type Signals = { pendingTasks: number; reviewTopics: number; studiedSessions: number; opportunities: number };

const KEY = "central-estudos-board-v2";
const colors = [
  { id: "yellow", label: "Amarelo", css: "bg-amber-200 text-amber-950 border-amber-300" },
  { id: "blue", label: "Azul", css: "bg-sky-200 text-sky-950 border-sky-300" },
  { id: "pink", label: "Rosa", css: "bg-pink-200 text-pink-950 border-pink-300" },
  { id: "green", label: "Verde", css: "bg-emerald-200 text-emerald-950 border-emerald-300" },
  { id: "purple", label: "Lilás", css: "bg-violet-200 text-violet-950 border-violet-300" }
];
const columns: Status[] = ["Ideias", "A fazer", "Em andamento", "Concluído"];
const id = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random();
const starter: Card[] = [
  { id: "welcome-1", title: "Organizar os conteúdos do Bernoulli", description: "Cadastre as disciplinas, unidades e capítulos que está estudando para conectar o quadro ao seu currículo.", color: "yellow", status: "A fazer", tag: "Planejamento", reason: "É a base para relacionar revisões e materiais aos assuntos reais.", createdAt: new Date().toISOString() },
  { id: "welcome-2", title: "Montar uma trilha inicial para o IFMG", description: "Reunir edital quando publicado, conteúdos, provas anteriores e diagnóstico por disciplina.", color: "blue", status: "Ideias", tag: "IFMG", reason: "O IFMG é a prioridade principal entre os processos seletivos.", createdAt: new Date().toISOString() },
  { id: "welcome-3", title: "Manter a prática diária de inglês", description: "Fazer a atividade diária no Duolingo e complementar com escuta ou leitura quando couber na rotina.", color: "pink", status: "Ideias", tag: "Inglês", reason: "A constância é mais útil que acumular sessões longas.", createdAt: new Date().toISOString() }
];

export default function StudyBoard({ signals }: { signals: Signals }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("yellow");
  const [filter, setFilter] = useState("Todos");
  const [editing, setEditing] = useState<string | null>(null);
  const [dragged, setDragged] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setCards(raw ? JSON.parse(raw) as Card[] : starter);
    } catch { setCards(starter); }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(cards)); }, [cards, loaded]);

  const visible = useMemo(() => cards.filter(card => filter === "Todos" || card.tag === filter), [cards, filter]);
  const tags = Array.from(new Set(cards.map(card => card.tag))).sort();

  function addCard(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    setCards(current => [{ id: id(), title: title.trim(), description: description.trim(), color, status: "A fazer", tag: "Pessoal", reason: "Criado por você.", createdAt: new Date().toISOString() }, ...current]);
    setTitle(""); setDescription(""); setNotice("Cartão adicionado ao quadro.");
  }
  function updateCard(cardId: string, patch: Partial<Card>) {
    setCards(current => current.map(card => card.id === cardId ? { ...card, ...patch } : card));
  }
  function addSuggestions() {
    const suggestions: Card[] = [];
    if (signals.reviewTopics > 0) suggestions.push({ id: id(), title: "Revisar conteúdos que precisam de reforço", description: "Abra seus conteúdos do Bernoulli marcados como 'Precisa revisar' e escolha um assunto para retomar.", color: "yellow", status: "A fazer", tag: "Revisão", reason: "Há conteúdos cadastrados que você marcou para revisar.", createdAt: new Date().toISOString() });
    if (signals.pendingTasks > 0) suggestions.push({ id: id(), title: "Conferir as tarefas pendentes", description: "Revise as datas e escolha uma próxima tarefa realista. Reorganize o que estiver acumulado.", color: "pink", status: "Ideias", tag: "Planejamento", reason: "Existem tarefas ainda não concluídas no seu registro.", createdAt: new Date().toISOString() });
    if (signals.studiedSessions === 0) suggestions.push({ id: id(), title: "Registrar a primeira sessão de estudo", description: "Depois de estudar, registre disciplina, assunto, duração e como percebeu seu domínio.", color: "green", status: "Ideias", tag: "Hábitos", reason: "Ainda não há sessões registradas; o registro ajuda a acompanhar sua evolução.", createdAt: new Date().toISOString() });
    if (signals.opportunities > 0) suggestions.push({ id: id(), title: "Verificar uma oportunidade prioritária", description: "Consulte a fonte oficial e confirme idade, série, calendário e requisitos antes de planejar a participação.", color: "blue", status: "Ideias", tag: "Oportunidades", reason: "Há oportunidades cadastradas para acompanhar.", createdAt: new Date().toISOString() });
    if (!suggestions.length) suggestions.push({ id: id(), title: "Escolher o próximo conteúdo de estudo", description: "Cadastre um capítulo real do Bernoulli ou uma habilidade que queira desenvolver.", color: "purple", status: "Ideias", tag: "Aprendizagem", reason: "Ainda há poucos registros para personalizar sugestões com segurança.", createdAt: new Date().toISOString() });
    setCards(current => [...suggestions.filter(item => !current.some(card => card.title === item.title)), ...current]);
    setNotice("Sugestões locais criadas a partir dos seus registros. Ainda não são recomendações de IA.");
  }
  function moveCard(cardId: string, status: Status) { updateCard(cardId, { status }); setDragged(null); }
  function deleteCard(cardId: string) { setCards(current => current.filter(card => card.id !== cardId)); }

  return <div className="space-y-5">
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><div className="flex items-center gap-2"><Sparkles size={18} className="text-emerald-700"/><h2 className="font-semibold">Quadro de aprendizagem</h2></div><p className="mt-1 max-w-2xl text-sm text-slate-500">Um espaço visual para organizar ideias, estudos, projetos e oportunidades. Arraste os cartões entre as colunas para acompanhar o andamento.</p></div>
        <button type="button" onClick={addSuggestions} className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-900"><Sparkles size={15}/> Sugerir próximos passos</button>
      </div>
      <form onSubmit={addCard} className="mt-5 grid gap-2 lg:grid-cols-[1fr_1.3fr_140px_auto]">
        <input className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" placeholder="Título do post-it" value={title} onChange={e => setTitle(e.target.value)} maxLength={90} required/>
        <input className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" placeholder="Detalhes ou próximo passo (opcional)" value={description} onChange={e => setDescription(e.target.value)} maxLength={260}/>
        <select className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950" value={color} onChange={e => setColor(e.target.value)}>{colors.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"><Plus size={16}/> Adicionar</button>
      </form>
      <div className="mt-4 flex flex-wrap items-center gap-2"><span className="text-xs text-slate-500">Filtrar:</span><button type="button" onClick={() => setFilter("Todos")} className={"rounded-full px-3 py-1 text-xs " + (filter === "Todos" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>Todos</button>{tags.map(tag => <button type="button" key={tag} onClick={() => setFilter(tag)} className={"rounded-full px-3 py-1 text-xs " + (filter === tag ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>{tag}</button>)}</div>
    </section>
    <div className="grid gap-4 xl:grid-cols-4">
      {columns.map(column => <section key={column} onDragOver={e => e.preventDefault()} onDrop={() => dragged && moveCard(dragged, column)} className="min-h-[330px] rounded-2xl border border-slate-200 bg-slate-100/70 p-3 dark:border-slate-700 dark:bg-slate-900/60">
        <div className="mb-3 flex items-center justify-between px-1"><h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{column}</h3><span className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800">{visible.filter(c => c.status === column).length}</span></div>
        <div className="space-y-3">
          {visible.filter(card => card.status === column).map(card => {
            const selectedColor = colors.find(c => c.id === card.color) ?? colors[0];
            return <article key={card.id} draggable onDragStart={() => setDragged(card.id)} onDragEnd={() => setDragged(null)} className={"rounded-xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md " + selectedColor.css + (dragged === card.id ? " opacity-40" : "")}>
              <div className="mb-2 flex items-center justify-between gap-2"><span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide opacity-60"><GripVertical size={12}/> {card.tag}</span><div className="flex gap-1"><button type="button" title="Editar" onClick={() => setEditing(editing === card.id ? null : card.id)} className="rounded-md p-1 hover:bg-black/10"><Pencil size={13}/></button><button type="button" title="Excluir" onClick={() => deleteCard(card.id)} className="rounded-md p-1 hover:bg-black/10"><Trash2 size={13}/></button></div></div>
              {editing === card.id ? <div className="space-y-2"><input value={card.title} onChange={e => updateCard(card.id, { title: e.target.value })} className="w-full rounded-lg border border-black/10 bg-white/60 px-2 py-1.5 text-sm font-semibold text-slate-900"/><textarea value={card.description} onChange={e => updateCard(card.id, { description: e.target.value })} className="w-full rounded-lg border border-black/10 bg-white/60 px-2 py-1.5 text-xs text-slate-900" rows={3}/><div className="flex items-center justify-between"><select value={card.color} onChange={e => updateCard(card.id, { color: e.target.value })} className="rounded-md bg-white/70 p-1 text-xs text-slate-900">{colors.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select><button type="button" onClick={() => setEditing(null)} className="rounded-lg bg-black/10 p-1.5"><Check size={14}/></button></div></div> : <><h4 className="text-sm font-semibold leading-5">{card.title}</h4>{card.description && <p className="mt-2 text-xs leading-5 opacity-80">{card.description}</p>}<p className="mt-3 border-t border-black/10 pt-2 text-[10px] leading-4 opacity-65">Por que está aqui: {card.reason}</p><div className="mt-3 flex items-center justify-between gap-2"><select aria-label="Mover cartão" value={card.status} onChange={e => moveCard(card.id, e.target.value as Status)} className="max-w-full rounded-lg border border-black/10 bg-white/60 px-2 py-1 text-xs text-slate-900">{columns.map(c => <option key={c}>{c}</option>)}</select><ArrowRight size={13} className="opacity-50"/></div></>}
            </article>;
          })}
          {!visible.some(card => card.status === column) && <div className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-xs text-slate-400 dark:border-slate-700">Solte cartões aqui</div>}
        </div>
      </section>)}
    </div>
    <p className="text-xs leading-5 text-slate-500">Seus cartões ficam salvos neste navegador. As sugestões automáticas atuais usam apenas os registros locais; a personalização por IA será ativada quando o serviço seguro do tutor estiver conectado.</p>
    {notice && <p role="status" className="text-xs text-emerald-700 dark:text-emerald-300">{notice}</p>}
  </div>;
}
