"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, BookOpen, CalendarDays, Check, ChevronRight,
  CircleHelp, Clock3, GraduationCap, LayoutDashboard, Lightbulb,
  ListChecks, Menu, MessageCircle, Plus, Search, Settings2, Sparkles,
  Target, Trophy, X
} from "lucide-react";

type Task = { id: string; title: string; done: boolean; tag: string };

const initialTasks: Task[] = [
  { id: "a1", title: "Revisar o conteúdo da última aula", done: false, tag: "Escola" },
  { id: "a2", title: "Fazer a revisão diária de inglês", done: false, tag: "Inglês" },
  { id: "a3", title: "Organizar dúvidas para estudar", done: true, tag: "Estudos" }
];

const modules = [
  { icon: BookOpen, title: "9º ano · Bernoulli", desc: "Disciplinas, capítulos, dúvidas e domínio.", href: "#academico", tone: "green" },
  { icon: Target, title: "Centro de estudos", desc: "Exercícios, revisões e caderno de erros.", href: "#centro", tone: "blue" },
  { icon: GraduationCap, title: "Vestibulinhos", desc: "Trilhas para IFMG, CEFET-MG e COLTEC.", href: "#vestibulinhos", tone: "amber" },
  { icon: Trophy, title: "Oportunidades", desc: "Olimpíadas, programas e inscrições.", href: "#oportunidades", tone: "violet" }
];

const nav = [
  { label: "Visão geral", icon: LayoutDashboard, href: "#inicio" },
  { label: "Agenda", icon: CalendarDays, href: "#agenda" },
  { label: "9º ano / Bernoulli", icon: BookOpen, href: "#academico" },
  { label: "Centro de estudos", icon: Target, href: "#centro" },
  { label: "Vestibulinhos", icon: GraduationCap, href: "#vestibulinhos" },
  { label: "Oportunidades", icon: Trophy, href: "#oportunidades" },
  { label: "Notas e desempenho", icon: Activity, href: "#desempenho" }
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [adding, setAdding] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("central-estudos-tasks");
      if (saved) setTasks(JSON.parse(saved) as Task[]);
    } catch { /* Mantém a lista inicial se o armazenamento estiver indisponível. */ }
  }, []);

  useEffect(() => {
    localStorage.setItem("central-estudos-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completed = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);
  const filteredTasks = tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase()));

  function addTask() {
    const title = newTask.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: crypto.randomUUID(), title, done: false, tag: "Pessoal" }]);
    setNewTask("");
    setAdding(false);
  }

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  const today = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

  return (
    <div className="min-h-screen bg-paper">
      {menuOpen && <button aria-label="Fechar menu" className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={() => setMenuOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-line bg-white px-5 py-6 transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-10 flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest text-white"><GraduationCap size={22} /></div>
          <div><p className="text-[15px] font-semibold tracking-tight text-ink">Central de Estudos</p><p className="mt-0.5 text-xs text-muted">Seu espaço de aprendizagem</p></div>
          <button className="ml-auto rounded-lg p-1 text-muted lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Fechar"><X size={18}/></button>
        </div>
        <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">Workspace</p>
        <nav className="space-y-1">
          {nav.map((item, index) => {
            const Icon = item.icon;
            return <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition ${index === 0 ? "bg-mint font-semibold text-forest" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`}><Icon size={17}/>{item.label}{index === 0 && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-forest"/>}</a>;
          })}
        </nav>
        <div className="mt-9 border-t border-line pt-5">
          <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">Acompanhamento</p>
          <a href="#relatorios" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-slate-600 hover:bg-slate-50"><ListChecks size={17}/>Relatórios</a>
          <a href="#assistente" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-slate-600 hover:bg-slate-50"><MessageCircle size={17}/>Assistente IA</a>
        </div>
        <div className="mt-auto rounded-2xl bg-[#f4f7f3] p-4">
          <div className="mb-2 flex items-center gap-2 text-forest"><Lightbulb size={16}/><span className="text-xs font-semibold">Uma etapa de cada vez</span></div>
          <p className="text-xs leading-5 text-slate-500">Consistência e compreensão valem mais do que estudar por horas sem direção.</p>
        </div>
        <button className="mt-4 flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] text-slate-500 hover:bg-slate-50"><Settings2 size={17}/>Configurações</button>
      </aside>

      <main className="min-h-screen lg:pl-[258px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-line bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Abrir menu"><Menu size={20}/></button>
            <div><p className="text-xs capitalize text-muted">{today}</p><p className="text-sm font-semibold text-ink">Visão geral</p></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 sm:flex"><Search size={15} className="text-slate-400"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar tarefa..." className="w-32 bg-transparent text-xs outline-none placeholder:text-slate-400"/></div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-xs font-semibold text-forest">CE</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-9 md:py-10">
          <section id="inicio" className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="mb-2 text-xs font-semibold uppercase tracking-[.15em] text-forest">Seu painel acadêmico</p><h1 className="text-[27px] font-semibold tracking-tight text-ink md:text-[32px]">Aprender com direção.</h1><p className="mt-2 max-w-xl text-sm leading-6 text-muted">Organize sua rotina, acompanhe o que está aprendendo e transforme cada dúvida em um próximo passo.</p></div>
            <a href="#agenda" className="inline-flex w-fit items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#18563c]">Ver minha agenda <ArrowUpRight size={15}/></a>
          </section>

          <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-4 flex items-center justify-between"><span className="text-xs text-muted">Tarefas concluídas</span><span className="rounded-lg bg-mint p-2 text-forest"><Check size={16}/></span></div><div className="flex items-end gap-2"><span className="text-3xl font-semibold tracking-tight text-ink">{completed}</span><span className="pb-1 text-xs text-muted">de {tasks.length} registradas</span></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-forest transition-all" style={{width: tasks.length ? `${completed / tasks.length * 100}%` : "0%"}}/></div></div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-4 flex items-center justify-between"><span className="text-xs text-muted">Foco principal</span><span className="rounded-lg bg-blue-50 p-2 text-blue-700"><BookOpen size={16}/></span></div><p className="text-xl font-semibold tracking-tight text-ink">9º ano</p><p className="mt-1 text-xs text-muted">Material Bernoulli</p><p className="mt-4 text-[11px] text-slate-400">Conteúdos serão cadastrados com seus materiais.</p></div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-4 flex items-center justify-between"><span className="text-xs text-muted">Próximo objetivo</span><span className="rounded-lg bg-amber-50 p-2 text-amber-700"><Target size={16}/></span></div><p className="text-xl font-semibold tracking-tight text-ink">IFMG</p><p className="mt-1 text-xs text-muted">Prioridade de preparação</p><p className="mt-4 text-[11px] text-slate-400">Trilha específica será estruturada.</p></div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-4 flex items-center justify-between"><span className="text-xs text-muted">Ritmo de aprendizagem</span><span className="rounded-lg bg-violet-50 p-2 text-violet-700"><Activity size={16}/></span></div><p className="text-xl font-semibold tracking-tight text-ink">Em construção</p><p className="mt-1 text-xs text-muted">Sem indicadores inventados</p><p className="mt-4 text-[11px] text-slate-400">A evolução aparecerá com seus registros.</p></div>
          </section>

          <section className="mb-7 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
            <div id="agenda" className="rounded-2xl border border-line bg-white p-5 shadow-soft md:p-6">
              <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-semibold text-ink">Minhas tarefas</h2><p className="mt-1 text-xs text-muted">Uma lista simples para começar a organizar o dia.</p></div><button onClick={() => setAdding(true)} className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-forest hover:bg-mint"><Plus size={14}/>Adicionar</button></div>
              {adding && <form onSubmit={(e) => {e.preventDefault(); addTask();}} className="mb-4 flex gap-2"><input autoFocus value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="O que precisa ser feito?" className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-forest"/><button className="rounded-lg bg-forest px-3 text-xs font-semibold text-white">Salvar</button><button type="button" onClick={() => setAdding(false)} className="rounded-lg px-2 text-slate-400"><X size={17}/></button></form>}
              <div className="space-y-1">{filteredTasks.map((task) => <div key={task.id} className="group flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-slate-50"><button onClick={() => toggleTask(task.id)} aria-label={task.done ? "Marcar como pendente" : "Concluir tarefa"} className={`flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-md border transition ${task.done ? "border-forest bg-forest text-white" : "border-slate-300 hover:border-forest"}`}>{task.done && <Check size={13}/>}</button><span className={`flex-1 text-[13px] ${task.done ? "text-slate-400 line-through" : "text-slate-700"}`}>{task.title}</span><span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-500">{task.tag}</span></div>)}</div>
              {filteredTasks.length === 0 && <p className="py-8 text-center text-xs text-muted">Nenhuma tarefa encontrada.</p>}
              <p className="mt-4 border-t border-line pt-4 text-[11px] text-slate-400">As tarefas desta versão ficam salvas neste navegador. A sincronização entre dispositivos virá com o banco de dados.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft md:p-6">
              <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-semibold text-ink">Atalhos de aprendizagem</h2><p className="mt-1 text-xs text-muted">Acesse seus principais espaços.</p></div><Sparkles size={17} className="text-forest"/></div>
              <div className="space-y-3">
                {modules.map((module) => {const Icon = module.icon; return <a key={module.title} href={module.href} className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-[#c7d9cb] hover:bg-[#fbfdfb]"><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${module.tone === "green" ? "bg-mint text-forest" : module.tone === "blue" ? "bg-blue-50 text-blue-700" : module.tone === "amber" ? "bg-amber-50 text-amber-700" : "bg-violet-50 text-violet-700"}`}><Icon size={17}/></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-ink">{module.title}</span><span className="mt-1 block text-[11px] text-muted">{module.desc}</span></span><ChevronRight size={16} className="text-slate-300"/></a>;})}
              </div>
            </div>
          </section>

          <section className="mb-7 grid gap-4 md:grid-cols-2">
            <div id="academico" className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-3 flex items-center gap-2 text-forest"><BookOpen size={17}/><h2 className="text-sm font-semibold text-ink">Acompanhamento Bernoulli</h2></div><p className="text-xs leading-5 text-muted">O espaço acadêmico será organizado por disciplina, unidade, capítulo, páginas, tarefas, avaliações e dúvidas. O conteúdo será preenchido a partir do material real.</p><div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-500"><Clock3 size={12}/> Próxima etapa de desenvolvimento</div></div>
            <div id="vestibulinhos" className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-3 flex items-center gap-2 text-amber-700"><GraduationCap size={17}/><h2 className="text-sm font-semibold text-ink">Trilhas de seleção</h2></div><div className="flex flex-wrap gap-2">{["IFMG · prioridade máxima","CEFET-MG","COLTEC"].map((name) => <span key={name} className="rounded-lg border border-line bg-white px-3 py-2 text-[11px] font-medium text-slate-600">{name}</span>)}</div><p className="mt-4 text-xs leading-5 text-muted">Cada instituição terá seu próprio edital, conteúdos, provas anteriores e plano de preparação.</p></div>
            <div id="oportunidades" className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-3 flex items-center gap-2 text-violet-700"><Trophy size={17}/><h2 className="text-sm font-semibold text-ink">Oportunidades</h2></div><p className="text-xs leading-5 text-muted">Olimpíadas, programas educacionais, debates e atividades complementares. Requisitos e prazos deverão ser conferidos em fontes oficiais.</p></div>
            <div id="desempenho" className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="mb-3 flex items-center gap-2 text-blue-700"><Activity size={17}/><h2 className="text-sm font-semibold text-ink">Notas e desempenho</h2></div><p className="text-xs leading-5 text-muted">Notas, médias e indicadores só serão calculados depois que os resultados, pesos e critérios reais forem cadastrados.</p></div>
          </section>

          <section id="assistente" className="mb-7 rounded-2xl bg-[#173c2b] p-6 text-white md:p-7">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div className="max-w-xl"><div className="mb-3 flex items-center gap-2 text-[#b9dbc4]"><Sparkles size={17}/><span className="text-[10px] font-semibold uppercase tracking-[.16em]">Tutor inteligente</span></div><h2 className="text-xl font-semibold tracking-tight">Entender vem antes de memorizar.</h2><p className="mt-2 text-xs leading-5 text-white/65">O assistente poderá explicar conteúdos, propor exercícios, analisar erros e ajudar a planejar revisões. A conexão com a IA depende da configuração segura da chave.</p></div><div className="flex items-center gap-2 self-start rounded-xl border border-white/15 px-3 py-2 text-[11px] text-white/75"><CircleHelp size={14}/> Configuração pendente</div></div>
          </section>

          <footer id="relatorios" className="flex flex-col justify-between gap-2 border-t border-line py-5 text-[10px] text-slate-400 sm:flex-row"><span>Central de Estudos · Versão inicial 0.1.0</span><span>Seus dados acadêmicos devem permanecer privados.</span></footer>
        </div>
      </main>
    </div>
  );
}
