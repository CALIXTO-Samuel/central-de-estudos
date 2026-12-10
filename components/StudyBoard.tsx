"use client";

import { useEffect, useMemo, useState, type DragEvent, type FormEvent } from "react";
import { Plus, Sparkles, Trash2, Pencil, Check, Grip, CalendarDays, CircleCheck, Circle } from "lucide-react";

type Status = "A fazer" | "Em andamento" | "Concluído";
type Priority = "Baixa" | "Média" | "Alta";
type Card = {
  id: string; title: string; description: string; color: string; status: Status;
  tag: string; reason: string; createdAt: string; dueDate?: string;
  priority?: Priority; x?: number; y?: number;
};
type Signals = { pendingTasks: number; reviewTopics: number; studiedSessions: number; opportunities: number };

const KEY = "central-estudos-board-v3";
const colors = [
  { id: "yellow", label: "Amarelo", css: "bg-amber-200 text-amber-950 border-amber-300" },
  { id: "blue", label: "Azul", css: "bg-sky-200 text-sky-950 border-sky-300" },
  { id: "pink", label: "Rosa", css: "bg-pink-200 text-pink-950 border-pink-300" },
  { id: "green", label: "Verde", css: "bg-emerald-200 text-emerald-950 border-emerald-300" },
  { id: "purple", label: "Lilás", css: "bg-violet-200 text-violet-950 border-violet-300" }
];
const statuses: Status[] = ["A fazer", "Em andamento", "Concluído"];
const priorities: Priority[] = ["Baixa", "Média", "Alta"];
const makeId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random();

const starter: Card[] = [
  { id: "starter-1", title: "Revisar matemática", description: "Escolher um assunto do Bernoulli e resolver alguns exercícios.", color: "yellow", status: "A fazer", tag: "Matemática", reason: "Tarefa de exemplo: edite ou exclua.", createdAt: new Date().toISOString(), priority: "Alta", x: 36, y: 34 },
  { id: "starter-2", title: "Praticar inglês", description: "Fazer a atividade diária no Duolingo.", color: "pink", status: "Em andamento", tag: "Inglês", reason: "Tarefa de exemplo: edite ou exclua.", createdAt: new Date().toISOString(), priority: "Média", x: 224, y: 62 },
  { id: "starter-3", title: "Preparação IFMG", description: "Separar uma prova anterior para conhecer o formato.", color: "blue", status: "A fazer", tag: "IFMG", reason: "Tarefa de exemplo: edite ou exclua.", createdAt: new Date().toISOString(), priority: "Alta", x: 412, y: 28 }
];

export default function StudyBoard({ signals }: { signals: Signals }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<Priority>("Média");
  const [color, setColor] = useState("yellow");
  const [filter, setFilter] = useState("Todas");
  const [editing, setEditing] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY) ?? localStorage.getItem("central-estudos-board-v2");
      if (raw) {
        const parsed = JSON.parse(raw) as Card[];
        setCards(parsed.map((card, index) => ({
          ...card,
          x: typeof card.x === "number" ? card.x : 28 + (index % 5) * 188,
          y: typeof card.y === "number" ? card.y : 28 + Math.floor(index / 5) * 158,
          priority: card.priority ?? "Média",
          status: card.status === "Concluído" ? "Concluído" : card.status === "Em andamento" ? "Em andamento" : "A fazer"
        })));
      } else setCards(starter);
    } catch { setCards(starter); }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(cards)); }, [cards, loaded]);

  const visible = useMemo(() => cards.filter(card =>
    filter === "Todas" || (filter === "Atrasadas" ? !!card.dueDate && card.dueDate < new Date().toISOString().slice(0, 10) && card.status !== "Concluído" : card.status === filter)
  ), [cards, filter]);
  const completed = cards.filter(card => card.status === "Concluído").length;

  function addCard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    const index = cards.length;
    setCards(current => [...current, {
      id: makeId(), title: title.trim(), description: description.trim(), color, status: "A fazer",
      tag: "Tarefa", reason: "Criada por você.", createdAt: new Date().toISOString(),
      dueDate: dueDate || undefined, priority, x: 26 + (index % 5) * 188, y: 28 + (Math.floor(index / 5) % 3) * 156
    }]);
    setTitle(""); setDescription(""); setDueDate(""); setPriority("Média");
    setNotice("Tarefa adicionada ao mural.");
  }

  function updateCard(cardId: string, patch: Partial<Card>) {
    setCards(current => current.map(card => card.id === cardId ? { ...card, ...patch } : card));
  }
  function addSuggestions() {
    const suggestions: Card[] = [];
    if (signals.reviewTopics > 0) suggestions.push({ id: makeId(), title: "Revisar conteúdo", description: "Escolha um assunto do Bernoulli marcado para reforço e faça uma revisão curta.", color: "yellow", status: "A fazer", tag: "Revisão", reason: "Há conteúdos cadastrados que precisam de revisão.", createdAt: new Date().toISOString(), priority: "Alta" });
    if (signals.pendingTasks > 0) suggestions.push({ id: makeId(), title: "Organizar pendências", description: "Confira os prazos e escolha a próxima tarefa possível.", color: "pink", status: "A fazer", tag: "Planejamento", reason: "Existem tarefas não concluídas na agenda.", createdAt: new Date().toISOString(), priority: "Média" });
    if (signals.studiedSessions === 0) suggestions.push({ id: makeId(), title: "Registrar estudo", description: "Depois da próxima sessão, registre assunto, duração e domínio percebido.", color: "green", status: "A fazer", tag: "Hábitos", reason: "Ainda não há sessões de estudo registradas.", createdAt: new Date().toISOString(), priority: "Baixa" });
    if (signals.opportunities > 0) suggestions.push({ id: makeId(), title: "Conferir oportunidades", description: "Verifique a fonte oficial, a idade, a série e os prazos.", color: "blue", status: "A fazer", tag: "Oportunidades", reason: "Há oportunidades cadastradas para acompanhar.", createdAt: new Date().toISOString(), priority: "Média" });
    if (!suggestions.length) suggestions.push({ id: makeId(), title: "Definir próxima tarefa", description: "Adicione uma tarefa concreta do seu planejamento.", color: "purple", status: "A fazer", tag: "Planejamento", reason: "Ainda há poucos registros para personalizar sugestões.", createdAt: new Date().toISOString(), priority: "Baixa" });
    setCards(current => [...current, ...suggestions.filter(item => !current.some(card => card.title === item.title))].map((card, index) => ({
      ...card, x: typeof card.x === "number" ? card.x : 24 + (index % 5) * 188,
      y: typeof card.y === "number" ? card.y : 26 + (Math.floor(index / 5) % 3) * 156
    })));
    setNotice("Sugestões locais adicionadas. Elas usam seus registros e ainda não são recomendações de IA.");
  }

  function dropCard(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const raw = event.dataTransfer.getData("text/plain");
    if (!raw) return;
    const board = event.currentTarget.getBoundingClientRect();
    const x = Math.max(12, Math.min(1100 - 178, event.clientX - board.left - 78));
    const y = Math.max(12, Math.min(700 - 142, event.clientY - board.top - 54));
    updateCard(raw, { x, y });
  }
  function dragStart(event: DragEvent<HTMLElement>, cardId: string) {
    event.dataTransfer.setData("text/plain", cardId);
    event.dataTransfer.effectAllowed = "move";
  }
  function removeCard(cardId: string) {
    setCards(current => current.filter(card => card.id !== cardId));
    if (editing === cardId) setEditing(null);
  }

  return <div className="space-y-4">
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2"><Grip size={18} className="text-emerald-700"/><h2 className="font-semibold">Mural de tarefas</h2></div>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">Um quadro grande e livre, como um planner de parede. Os post-its são pequenos: arraste-os e distribua suas tarefas pelo espaço.</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500"><span>{cards.length} tarefas</span><span>{completed} concluídas</span><button type="button" onClick={addSuggestions} className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-900"><Sparkles size={15}/> Sugestões</button></div>
      </div>
      <form onSubmit={addCard} className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-[1.1fr_1.4fr_160px_130px_130px_auto]">
        <input className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" placeholder="Nova tarefa..." value={title} onChange={e => setTitle(e.target.value)} maxLength={70} required/>
        <input className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" placeholder="Detalhes (opcional)" value={description} onChange={e => setDescription(e.target.value)} maxLength={150}/>
        <input aria-label="Prazo" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"/>
        <select aria-label="Prioridade" value={priority} onChange={e => setPriority(e.target.value as Priority)} className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">{priorities.map(p => <option key={p}>{p}</option>)}</select>
        <select aria-label="Cor do post-it" value={color} onChange={e => setColor(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">{colors.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"><Plus size={16}/> Criar</button>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">Mostrar:</span>
        {["Todas", ...statuses, "Atrasadas"].map(item => <button type="button" key={item} onClick={() => setFilter(item)} className={"rounded-full px-3 py-1.5 text-xs " + (filter === item ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>{item}</button>)}
      </div>
    </section>

    <section className="overflow-x-auto rounded-2xl border border-slate-300 bg-[#e9e6df] p-2 shadow-inner dark:border-slate-700 dark:bg-[#252a30]">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-2 pt-1 text-xs text-slate-600 dark:text-slate-300">
        <span>QUADRO · PLANEJAMENTO PESSOAL</span><span>Arraste os post-its para reposicioná-los</span>
      </div>
      <div onDragOver={event => event.preventDefault()} onDrop={dropCard} className="relative h-[700px] min-w-[1100px] overflow-hidden rounded-xl border border-slate-300/80 bg-[#f7f5ef] shadow-inner dark:border-slate-600 dark:bg-[#343a40]" style={{ backgroundImage: "radial-gradient(#c8c4b9 0.8px, transparent 0.8px)", backgroundSize: "18px 18px" }}>
        {visible.map(card => {
          const selectedColor = colors.find(c => c.id === card.color) ?? colors[0];
          const overdue = !!card.dueDate && card.dueDate < new Date().toISOString().slice(0, 10) && card.status !== "Concluído";
          return <article key={card.id} draggable={!editing || editing !== card.id} onDragStart={event => dragStart(event, card.id)} className={"absolute flex h-[132px] w-[158px] flex-col border p-2.5 shadow-md transition-shadow hover:z-20 hover:shadow-xl " + selectedColor.css + (card.status === "Concluído" ? " opacity-65" : "")} style={{ left: card.x ?? 24, top: card.y ?? 24, transform: "rotate(-1deg)" }}>
            {editing === card.id ? <div className="flex h-full flex-col gap-1.5">
              <input aria-label="Título" value={card.title} onChange={e => updateCard(card.id, { title: e.target.value })} className="w-full rounded border border-black/10 bg-white/70 px-1.5 py-1 text-xs font-semibold text-slate-900"/>
              <textarea aria-label="Detalhes" value={card.description} onChange={e => updateCard(card.id, { description: e.target.value })} rows={2} className="min-h-0 w-full flex-1 resize-none rounded border border-black/10 bg-white/70 px-1.5 py-1 text-[10px] text-slate-900"/>
              <div className="flex items-center justify-between gap-1"><select aria-label="Situação" value={card.status} onChange={e => updateCard(card.id, { status: e.target.value as Status })} className="min-w-0 rounded bg-white/70 px-1 py-0.5 text-[9px] text-slate-900">{statuses.map(s => <option key={s}>{s}</option>)}</select><button type="button" onClick={() => setEditing(null)} className="rounded bg-black/10 p-1" title="Salvar"><Check size={12}/></button></div>
            </div> : <>
              <div className="flex items-start justify-between gap-1">
                <span className="line-clamp-1 text-[9px] font-bold uppercase tracking-wide opacity-55">{card.tag}</span>
                <div className="flex shrink-0 gap-0.5">
                  <button type="button" title="Editar post-it" onClick={() => setEditing(card.id)} className="rounded p-0.5 hover:bg-black/10"><Pencil size={11}/></button>
                  <button type="button" title="Excluir post-it" onClick={() => removeCard(card.id)} className="rounded p-0.5 hover:bg-black/10"><Trash2 size={11}/></button>
                </div>
              </div>
              <h3 className={"mt-1 line-clamp-2 text-[12px] font-bold leading-4 " + (card.status === "Concluído" ? "line-through" : "")}>{card.title}</h3>
              {card.description && <p className="mt-1 line-clamp-2 text-[10px] leading-3.5 opacity-75">{card.description}</p>}
              <div className="mt-auto flex items-center justify-between gap-1 border-t border-black/10 pt-1.5">
                <span className={"text-[9px] font-semibold " + (overdue ? "text-red-700" : "opacity-65")}>{card.dueDate ? new Date(card.dueDate + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) : "Sem prazo"}</span>
                <span className="text-[8px] font-bold uppercase opacity-60">{card.priority ?? "Média"}</span>
                <button type="button" title={card.status === "Concluído" ? "Reabrir tarefa" : "Concluir tarefa"} onClick={() => updateCard(card.id, { status: card.status === "Concluído" ? "A fazer" : "Concluído" })} className="rounded p-0.5 hover:bg-black/10">{card.status === "Concluído" ? <CircleCheck size={13}/> : <Circle size={13}/>}</button>
              </div>
            </>}
          </article>;
        })}
        {visible.length === 0 && <div className="absolute inset-0 flex items-center justify-center"><p className="rounded-xl border border-dashed border-slate-400 bg-white/70 px-5 py-4 text-sm text-slate-500">Nenhuma tarefa neste filtro. Crie uma tarefa acima.</p></div>}
      </div>
    </section>
    <p className="text-xs leading-5 text-slate-500">Os post-its são tarefas pequenas em um quadro livre e amplo. As posições e alterações ficam salvas neste navegador. As sugestões ainda são regras locais, não recomendações geradas por IA.</p>
    {notice && <p role="status" className="text-xs text-emerald-700 dark:text-emerald-300">{notice}</p>}
  </div>;
}
