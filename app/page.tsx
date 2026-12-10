"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";

type Task = { id: string; title: string; date: string; time: string; category: string; priority: string; done: boolean; notes: string };
type Subject = { id: string; name: string; unit: string; chapter: string; pages: string; status: string; notes: string };
type Opportunity = { id: string; name: string; type: string; priority: string; status: string; deadline: string; eligibility: string; source: string; notes: string };
type Grade = { id: string; subject: string; assessment: string; score: number; max: number; date: string };
type StudyLog = { id: string; subject: string; topic: string; minutes: number; confidence: number; date: string };
type StickyNote = { id: string; text: string; color: string; updatedAt: string };
type AppData = { tasks: Task[]; subjects: Subject[]; opportunities: Opportunity[]; grades: Grade[]; logs: StudyLog[] };

const STORAGE_KEY = "central-estudos-data-v1";
const NOTES_KEY = "central-estudos-notes-v1";
const THEME_KEY = "central-estudos-theme-v1";
const noteColors = [{ name: "Amarelo", value: "yellow" }, { name: "Azul", value: "blue" }, { name: "Rosa", value: "pink" }, { name: "Verde", value: "green" }, { name: "Lilás", value: "purple" }];
const today = () => {
  const date = new Date();
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
};
const makeId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random();
const emptyData: AppData = { tasks: [], subjects: [], opportunities: [], grades: [], logs: [] };
const defaultOpportunities: Opportunity[] = [
  { id: "ifmg", name: "Processo seletivo IFMG", type: "Ensino médio", priority: "Máxima", status: "Monitorar", deadline: "", eligibility: "Conferir edital vigente, campus e requisitos.", source: "https://www.ifmg.edu.br/portal/processo-seletivo", notes: "Prioridade principal de preparação." },
  { id: "cefet", name: "Processo seletivo CEFET-MG", type: "Ensino médio", priority: "Alta", status: "Monitorar", deadline: "", eligibility: "Conferir edital vigente.", source: "https://www.cefetmg.br", notes: "Manter trilha de preparação própria." },
  { id: "coltec", name: "COLTEC / UFMG", type: "Ensino médio", priority: "Alta", status: "Monitorar", deadline: "", eligibility: "Conferir edital vigente.", source: "https://www.coltec.ufmg.br", notes: "Manter trilha de preparação própria." },
  { id: "obmep", name: "OBMEP", type: "Olimpíada", priority: "Alta", status: "Monitorar", deadline: "", eligibility: "Confirmar inscrição e regras com a escola.", source: "https://www.obmep.org.br", notes: "Matemática." },
  { id: "obi", name: "Olimpíada Brasileira de Informática", type: "Olimpíada", priority: "Alta", status: "Monitorar", deadline: "", eligibility: "Conferir modalidade e regulamento.", source: "https://olimpiada.ic.unicamp.br", notes: "Programação e raciocínio computacional." },
  { id: "onhb", name: "Olimpíada Nacional em História do Brasil", type: "Olimpíada", priority: "Média", status: "Monitorar", deadline: "", eligibility: "Conferir regras e inscrição em equipe.", source: "https://www.olimpiadadehistoria.com.br", notes: "História." },
  { id: "obg", name: "Olimpíada Brasileira de Geografia", type: "Olimpíada", priority: "Média", status: "Monitorar", deadline: "", eligibility: "Conferir regulamento vigente.", source: "https://obgeografia.com.br", notes: "Geografia." },
  { id: "oba", name: "Olimpíada Brasileira de Astronomia", type: "Olimpíada", priority: "Complementar", status: "Monitorar", deadline: "", eligibility: "Confirmar inscrição pela escola.", source: "https://www.oba.org.br", notes: "Astronomia e ciências espaciais." },
  { id: "obafog", name: "OBAFOG", type: "Olimpíada", priority: "Complementar", status: "Monitorar", deadline: "", eligibility: "Conferir regulamento e participação escolar.", source: "https://www.oba.org.br", notes: "Foguetes educacionais; seguir as regras e a supervisão escolar." },
  { id: "obl", name: "Olimpíada Brasileira de Linguística", type: "Olimpíada", priority: "Complementar", status: "Monitorar", deadline: "", eligibility: "Conferir faixa escolar e regulamento.", source: "https://obling.org", notes: "Linguagem e padrões." },
  { id: "bolsa", name: "Bolsa Talento / Melhores Oportunidades ISMART", type: "Programa", priority: "Alta", status: "Monitorar", deadline: "", eligibility: "Conferir escolas parceiras, série, idade e edital.", source: "https://www.ismart.org.br", notes: "A elegibilidade muda conforme a edição." },
  { id: "behring", name: "Behring Academy", type: "Programa", priority: "Média", status: "Monitorar", deadline: "", eligibility: "Verificar elegibilidade para o 9º ano.", source: "https://behringacademy.com", notes: "Sprint Behring já concluída; acompanhar futuras oportunidades." },
  { id: "liga", name: "Desafio Liga Jovem Sebrae", type: "Programa", priority: "Média", status: "Monitorar", deadline: "", eligibility: "Conferir faixa etária e regulamento.", source: "https://www.desafioligajovem.com.br", notes: "Empreendedorismo e inovação." },
  { id: "bemyeyes", name: "Be My Eyes — conhecer o projeto", type: "Voluntariado", priority: "Baixa", status: "Monitorar", deadline: "", eligibility: "Somente conhecer; verificar a idade mínima oficial antes de qualquer cadastro.", source: "https://www.bemyeyes.com", notes: "Não realizar cadastro ou participação antes de cumprir os termos de idade." },
  { id: "debate", name: "Simulação / debate", type: "Debate", priority: "Alta", status: "Prevista", deadline: "2027-05-01", eligibility: "Participação prevista para maio de 2027.", source: "", notes: "Registrar preparação e participação." }
];
const tabs = ["Início", "Agenda", "9º ano · Bernoulli", "Centro de estudos", "Materiais e recursos", "Vestibulinhos", "Oportunidades", "Notas", "Relatórios", "Tutor IA", "Configurações"];
const panel = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const input = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-700";
const primary = "rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900";
const secondary = "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50";
const dateLabel = (value: string) => value ? new Date(value + "T12:00:00").toLocaleDateString("pt-BR") : "Sem data";

type LearningResource = { name: string; area: string; use: string; url: string; cost: string };
const learningResources: LearningResource[] = [
  { name: "Khan Academy", area: "Matemática e ciências", use: "Aulas, explicações e exercícios com prática progressiva.", url: "https://pt.khanacademy.org/", cost: "Gratuito" },
  { name: "Portal da OBMEP", area: "Matemática", use: "Videoaulas, material teórico e problemas para aprofundamento.", url: "https://portaldaobmep.impa.br/", cost: "Gratuito" },
  { name: "OBI — materiais e provas", area: "Informática", use: "Problemas de lógica e programação de edições anteriores.", url: "https://olimpiada.ic.unicamp.br/", cost: "Gratuito" },
  { name: "PhET", area: "Ciências", use: "Simulações interativas de física, química, biologia e matemática.", url: "https://phet.colorado.edu/pt_BR/", cost: "Gratuito" },
  { name: "GeoGebra", area: "Matemática", use: "Explorar geometria, funções, gráficos e construções.", url: "https://www.geogebra.org/", cost: "Gratuito" },
  { name: "Toda Matéria", area: "Humanidades e ciências", use: "Consultar explicações introdutórias e revisar conceitos; conferir com o material escolar.", url: "https://www.todamateria.com.br/", cost: "Gratuito" },
  { name: "BBC Learning English", area: "Inglês", use: "Praticar compreensão oral, vocabulário e pronúncia.", url: "https://www.bbc.co.uk/learningenglish", cost: "Gratuito" },
  { name: "British Council LearnEnglish", area: "Inglês", use: "Atividades por nível para leitura, escuta, gramática e vocabulário.", url: "https://learnenglish.britishcouncil.org/", cost: "Gratuito" },
  { name: "Duolingo", area: "Inglês", use: "Manter a prática diária de vocabulário e estruturas.", url: "https://www.duolingo.com/", cost: "Plano gratuito e opções pagas" }
];
const studyKit = [
  { name: "Caderno ou fichário", why: "Registrar explicações próprias, resoluções e dúvidas." },
  { name: "Canetas e lápis", why: "Material básico para anotações e exercícios." },
  { name: "Régua e materiais de geometria", why: "Úteis quando a atividade exigir construções e medidas." },
  { name: "Cartões de revisão", why: "Podem ser feitos com papel que você já tem; não é necessário comprar um aplicativo." },
  { name: "Fones de ouvido", why: "Opcionais, para aulas e atividades de escuta quando o ambiente permitir." }
];


export default function Home() {
  const [data, setData] = useState<AppData>(emptyData);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("Início");
  const [notice, setNotice] = useState("");
  const [report, setReport] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState(today());
  const [taskTime, setTaskTime] = useState("");
  const [taskCategory, setTaskCategory] = useState("Estudos");
  const [taskPriority, setTaskPriority] = useState("Normal");
  const [subjectName, setSubjectName] = useState("");
  const [subjectUnit, setSubjectUnit] = useState("");
  const [subjectChapter, setSubjectChapter] = useState("");
  const [subjectPages, setSubjectPages] = useState("");
  const [gradeSubject, setGradeSubject] = useState("");
  const [gradeName, setGradeName] = useState("");
  const [gradeScore, setGradeScore] = useState("");
  const [gradeMax, setGradeMax] = useState("10");
  const [logSubject, setLogSubject] = useState("");
  const [logTopic, setLogTopic] = useState("");
  const [logMinutes, setLogMinutes] = useState("30");
  const [logConfidence, setLogConfidence] = useState("3");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([]);
  const [newStickyText, setNewStickyText] = useState("");
  const [newStickyColor, setNewStickyColor] = useState("yellow");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AppData>;
        setData({
          tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
          subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
          opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : defaultOpportunities,
          grades: Array.isArray(parsed.grades) ? parsed.grades : [],
          logs: Array.isArray(parsed.logs) ? parsed.logs : []
        });
      } else {
        setData({ ...emptyData, opportunities: defaultOpportunities });
      }
    } catch {
      setData({ ...emptyData, opportunities: defaultOpportunities });
    }
    try {
      const savedNotes = localStorage.getItem(NOTES_KEY);
      if (savedNotes) setStickyNotes(JSON.parse(savedNotes) as StickyNote[]);
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    } catch { /* mantém os padrões locais */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(NOTES_KEY, JSON.stringify(stickyNotes));
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [stickyNotes, theme, ready]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const completedTasks = data.tasks.filter(item => item.done).length;
  const minutesStudied = data.logs.reduce((sum, item) => sum + item.minutes, 0);
  const average = data.grades.length
    ? Math.round(data.grades.reduce((sum, item) => sum + item.score / item.max * 100, 0) / data.grades.length)
    : null;
  const todayTasks = data.tasks.filter(item => item.date === today());
  const upcoming = data.tasks.filter(item => !item.done && item.date >= today()).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!taskTitle.trim()) return;
    const task: Task = { id: makeId(), title: taskTitle.trim(), date: taskDate, time: taskTime, category: taskCategory, priority: taskPriority, done: false, notes: "" };
    setData(current => ({ ...current, tasks: [task, ...current.tasks] }));
    setTaskTitle("");
    setNotice("Tarefa adicionada.");
  }

  function addSubject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!subjectName.trim()) return;
    const subject: Subject = { id: makeId(), name: subjectName.trim(), unit: subjectUnit, chapter: subjectChapter, pages: subjectPages, status: "Não iniciado", notes: "" };
    setData(current => ({ ...current, subjects: [subject, ...current.subjects] }));
    setSubjectName("");
    setSubjectUnit("");
    setSubjectChapter("");
    setSubjectPages("");
    setNotice("Conteúdo registrado.");
  }

  function addGrade(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const score = Number(gradeScore);
    const max = Number(gradeMax);
    if (!gradeSubject.trim() || !gradeName.trim() || !Number.isFinite(score) || !Number.isFinite(max) || max <= 0 || score < 0 || score > max) return;
    const grade: Grade = { id: makeId(), subject: gradeSubject.trim(), assessment: gradeName.trim(), score, max, date: today() };
    setData(current => ({ ...current, grades: [grade, ...current.grades] }));
    setGradeName("");
    setGradeScore("");
    setNotice("Avaliação registrada.");
  }

  function addLog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!logSubject.trim() || !logTopic.trim() || Number(logMinutes) <= 0) return;
    const log: StudyLog = { id: makeId(), subject: logSubject.trim(), topic: logTopic.trim(), minutes: Number(logMinutes), confidence: Number(logConfidence), date: today() };
    setData(current => ({ ...current, logs: [log, ...current.logs] }));
    setLogTopic("");
    setNotice("Sessão de estudo registrada.");
  }

  function deleteItem(kind: keyof AppData, id: string) {
    setData(current => ({ ...current, [kind]: current[kind].filter((item: { id: string }) => item.id !== id) }));
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "central-de-estudos-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Backup exportado.");
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as AppData;
      if (!Array.isArray(parsed.tasks) || !Array.isArray(parsed.subjects) || !Array.isArray(parsed.opportunities) || !Array.isArray(parsed.grades) || !Array.isArray(parsed.logs)) throw new Error("Arquivo inválido");
      setData(parsed);
      setNotice("Backup importado.");
    } catch {
      setNotice("Não foi possível importar esse arquivo.");
    }
    event.target.value = "";
  }

  function createReport() {
    const lines = [
      "RELATÓRIO DE ESTUDOS",
      dateLabel(today()),
      "",
      "TAREFAS",
      ...data.tasks.map(item => (item.done ? "[x] " : "[ ] ") + item.title + " — " + item.category + " — " + dateLabel(item.date)),
      "",
      "SESSÕES DE ESTUDO",
      ...data.logs.map(item => item.subject + " — " + item.topic + " — " + item.minutes + " min — domínio " + item.confidence + "/5"),
      "",
      "AVALIAÇÕES",
      ...data.grades.map(item => item.subject + " — " + item.assessment + ": " + item.score + "/" + item.max),
      "",
      "OPORTUNIDADES",
      ...data.opportunities.map(item => item.name + " — " + item.status)
    ];
    setReport(lines.join("\n"));
  }

  function addStickyNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newStickyText.trim()) return;
    setStickyNotes(current => [{ id: makeId(), text: newStickyText.trim(), color: newStickyColor, updatedAt: new Date().toISOString() }, ...current]);
    setNewStickyText("");
    setNotice("Lembrete adicionado ao mural.");
  }

  function updateStickyNote(id: string, text: string) {
    setStickyNotes(current => current.map(note => note.id === id ? { ...note, text, updatedAt: new Date().toISOString() } : note));
  }

  function changeOpportunity(id: string, status: string) {
    setData(current => ({ ...current, opportunities: current.opportunities.map(item => item.id === id ? { ...item, status } : item) }));
  }

  const filteredTasks = data.tasks.filter(item => (item.title + " " + item.category).toLowerCase().includes(search.toLowerCase()));
  const filteredSubjects = data.subjects.filter(item => (item.name + " " + item.chapter + " " + item.unit).toLowerCase().includes(search.toLowerCase()));
  const filteredOpportunities = data.opportunities.filter(item => (item.name + " " + item.type).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#f6f8f5] text-slate-800 lg:flex">
      <aside className="w-full border-b border-slate-200 bg-white p-4 lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-lg font-bold text-white">CE</div>
          <div><p className="font-bold text-slate-900">Central de Estudos</p><p className="text-xs text-slate-500">Organização e aprendizagem</p></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-1">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActive(tab)} className={"shrink-0 rounded-xl px-3 py-2.5 text-left text-sm transition lg:w-full " + (active === tab ? "bg-emerald-50 font-semibold text-emerald-900" : "text-slate-600 hover:bg-slate-50")}>{tab}</button>
          ))}
        </nav>
        <div className="mt-6 hidden rounded-xl bg-emerald-50 p-4 text-xs leading-5 text-emerald-900 lg:block">Registre o que estudou, identifique dúvidas e use seus resultados para decidir o próximo passo.</div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:ml-64 lg:p-9">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-xs capitalize text-slate-400">{new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" }).format(new Date())}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{active}</h1></div>
          <div className="flex flex-wrap items-center gap-2"><input className={input + " max-w-xs"} placeholder="Buscar nesta seção" value={search} onChange={event => setSearch(event.target.value)} /><button type="button" className={secondary} onClick={() => setTheme(current => current === "light" ? "dark" : "light")} aria-label="Alternar tema">{theme === "light" ? "Modo escuro" : "Modo claro"}</button></div>
        </header>

        {!ready && <div className={panel}>Carregando seus registros...</div>}

        {ready && active === "Início" && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-emerald-900 p-6 text-white sm:p-8"><p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Painel acadêmico</p><h2 className="mt-2 text-3xl font-semibold">Aprender com direção.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-emerald-100">Sua rotina, seus estudos e seus próximos objetivos em um só lugar.</p></section>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[["Tarefas concluídas", completedTasks + "/" + data.tasks.length], ["Tarefas de hoje", String(todayTasks.length)], ["Tempo estudado", Math.floor(minutesStudied / 60) + "h " + minutesStudied % 60 + "min"], ["Média simples", average === null ? "—" : average + "%"]].map(item => <div className={panel} key={item[0]}><p className="text-xs text-slate-500">{item[0]}</p><p className="mt-2 text-2xl font-semibold text-slate-900">{item[1]}</p></div>)}
            </div>
            <section className={panel}><h2 className="font-semibold">Próximas tarefas</h2>{upcoming.length ? <div className="mt-3 space-y-2">{upcoming.map(item => <div key={item.id} className="flex flex-wrap justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm"><span>{item.title}</span><span className="text-xs text-slate-500">{dateLabel(item.date)} {item.time}</span></div>)}</div> : <p className="mt-3 text-sm text-slate-500">Nenhuma tarefa futura registrada.</p>}</section>
            <section className={panel}>
              <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold">Mural de post-its</h2><p className="mt-1 text-xs text-slate-500">Anote ideias, dúvidas e lembretes rápidos. Clique no texto para editar.</p></div><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">{stickyNotes.length} {stickyNotes.length === 1 ? "nota" : "notas"}</span></div>
              <form onSubmit={addStickyNote} className="mt-4 grid gap-2 sm:grid-cols-[1fr_150px_auto]"><input className={input} placeholder="Escreva um lembrete..." value={newStickyText} onChange={event => setNewStickyText(event.target.value)} maxLength={280} /><select className={input} value={newStickyColor} onChange={event => setNewStickyColor(event.target.value)}>{noteColors.map(color => <option key={color.value} value={color.value}>{color.name}</option>)}</select><button className={primary}>Adicionar post-it</button></form>
              {stickyNotes.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{stickyNotes.map(note => <article key={note.id} className={"sticky-note sticky-" + note.color + " rounded-xl p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"}><div className="mb-2 flex items-center justify-between gap-2"><span className="text-[10px] font-semibold uppercase tracking-wider opacity-60">Lembrete</span><button type="button" className="rounded-lg px-2 py-1 text-xs opacity-70 hover:opacity-100" onClick={() => setStickyNotes(current => current.filter(item => item.id !== note.id))} aria-label="Excluir post-it">Excluir</button></div><textarea aria-label="Editar post-it" className="min-h-24 w-full resize-y bg-transparent text-sm leading-6 outline-none placeholder:opacity-50" value={note.text} onChange={event => updateStickyNote(note.id, event.target.value)} maxLength={280} placeholder="Escreva aqui..." /><div className="mt-2 flex flex-wrap gap-1">{noteColors.map(color => <button key={color.value} type="button" aria-label={"Mudar cor para " + color.name} title={color.name} onClick={() => setStickyNotes(current => current.map(item => item.id === note.id ? { ...item, color: color.value } : item))} className={"h-4 w-4 rounded-full border " + (note.color === color.value ? "ring-2 ring-offset-2 ring-slate-500" : "border-black/10")} style={{ backgroundColor: ({ yellow: "#fef08a", blue: "#bfdbfe", pink: "#fbcfe8", green: "#bbf7d0", purple: "#ddd6fe" } as Record<string,string>)[color.value] }} />)}</div></article>)}</div> : <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">Seu mural está vazio. Crie o primeiro post-it acima.</div>}
            </section>
          </div>
        )}

        {ready && active === "Agenda" && (
          <div className="space-y-5">
            <section className={panel}><h2 className="mb-4 font-semibold">Adicionar tarefa</h2><form onSubmit={addTask} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <input required className={input + " sm:col-span-2 xl:col-span-3"} placeholder="O que precisa fazer?" value={taskTitle} onChange={event => setTaskTitle(event.target.value)} />
              <input type="date" className={input} value={taskDate} onChange={event => setTaskDate(event.target.value)} />
              <input type="time" className={input} value={taskTime} onChange={event => setTaskTime(event.target.value)} />
              <select className={input} value={taskCategory} onChange={event => setTaskCategory(event.target.value)}>{["Estudos", "Escola", "ISMART", "Inglês", "Vestibulinho", "Pessoal"].map(item => <option key={item}>{item}</option>)}</select>
              <select className={input} value={taskPriority} onChange={event => setTaskPriority(event.target.value)}>{["Baixa", "Normal", "Alta"].map(item => <option key={item}>{item}</option>)}</select>
              <button className={primary}>Adicionar tarefa</button>
            </form></section>
            <section className={panel}><h2 className="mb-3 font-semibold">Lista de tarefas</h2>{filteredTasks.length ? <div className="space-y-2">{filteredTasks.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map(item => <div key={item.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3"><input aria-label="Concluída" type="checkbox" checked={item.done} onChange={event => setData(current => ({ ...current, tasks: current.tasks.map(task => task.id === item.id ? { ...task, done: event.target.checked } : task) }))} /><div className="min-w-0 flex-1"><p className={"text-sm font-medium " + (item.done ? "text-slate-400 line-through" : "text-slate-800")}>{item.title}</p><p className="mt-1 text-xs text-slate-500">{dateLabel(item.date)} {item.time} · {item.category} · prioridade {item.priority}</p></div><button className="text-xs text-rose-600" onClick={() => deleteItem("tasks", item.id)}>Excluir</button></div>)}</div> : <p className="text-sm text-slate-500">Nenhuma tarefa cadastrada.</p>}</section>
            <Routine />
          </div>
        )}

        {ready && active === "9º ano · Bernoulli" && (
          <div className="space-y-5">
            <section className={panel}><h2 className="mb-2 font-semibold">Registrar conteúdo do Bernoulli</h2><p className="mb-4 text-xs text-slate-500">Use os nomes, unidades, capítulos e páginas do seu material real. O sistema não inventa a sequência do livro.</p><form onSubmit={addSubject} className="grid gap-3 sm:grid-cols-2"><input required className={input} placeholder="Disciplina" value={subjectName} onChange={event => setSubjectName(event.target.value)} /><input className={input} placeholder="Unidade" value={subjectUnit} onChange={event => setSubjectUnit(event.target.value)} /><input className={input} placeholder="Capítulo" value={subjectChapter} onChange={event => setSubjectChapter(event.target.value)} /><input className={input} placeholder="Páginas" value={subjectPages} onChange={event => setSubjectPages(event.target.value)} /><button className={primary + " sm:col-span-2"}>Salvar conteúdo</button></form></section>
            <section className={panel}><h2 className="mb-3 font-semibold">Conteúdos registrados</h2>{filteredSubjects.length ? <div className="grid gap-3 md:grid-cols-2">{filteredSubjects.map(item => <article key={item.id} className="rounded-xl border border-slate-100 p-4"><div className="flex justify-between gap-2"><h3 className="font-semibold">{item.name}</h3><button className="text-xs text-rose-600" onClick={() => deleteItem("subjects", item.id)}>Excluir</button></div><p className="mt-1 text-xs text-slate-500">{item.unit} {item.chapter} {item.pages ? "· páginas " + item.pages : ""}</p><select className={input + " mt-3"} value={item.status} onChange={event => setData(current => ({ ...current, subjects: current.subjects.map(subject => subject.id === item.id ? { ...subject, status: event.target.value } : subject) }))}>{["Não iniciado", "Em estudo", "Precisa revisar", "Concluído"].map(status => <option key={status}>{status}</option>)}</select></article>)}</div> : <p className="text-sm text-slate-500">Adicione o primeiro conteúdo para começar.</p>}</section>
          </div>
        )}

        {ready && active === "Centro de estudos" && (
          <div className="space-y-5">
            <section className={panel}><h2 className="mb-4 font-semibold">Registrar sessão de estudo</h2><form onSubmit={addLog} className="grid gap-3 sm:grid-cols-2"><input required className={input} placeholder="Disciplina" value={logSubject} onChange={event => setLogSubject(event.target.value)} /><input required className={input} placeholder="Assunto estudado" value={logTopic} onChange={event => setLogTopic(event.target.value)} /><input required type="number" min="1" className={input} placeholder="Minutos" value={logMinutes} onChange={event => setLogMinutes(event.target.value)} /><select className={input} value={logConfidence} onChange={event => setLogConfidence(event.target.value)}>{["1", "2", "3", "4", "5"].map(value => <option key={value} value={value}>Domínio percebido: {value}/5</option>)}</select><button className={primary + " sm:col-span-2"}>Registrar sessão</button></form></section>
            <section className={panel}><h2 className="font-semibold">Caderno de estudos</h2><p className="mt-1 text-xs text-slate-500">{data.logs.length} sessões · {minutesStudied} minutos registrados</p>{data.logs.map(item => <div key={item.id} className="mt-3 flex justify-between gap-3 rounded-xl bg-slate-50 p-3"><div><p className="text-sm font-medium">{item.topic}</p><p className="mt-1 text-xs text-slate-500">{item.subject} · {dateLabel(item.date)} · {item.minutes} min · domínio {item.confidence}/5</p></div><button className="text-xs text-rose-600" onClick={() => deleteItem("logs", item.id)}>Excluir</button></div>)}</section>
            <section className={panel}><h2 className="font-semibold">Ciclo de aprendizagem</h2><div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{["Preparar: identificar pré-requisitos", "Compreender: estudar conceitos e exemplos", "Praticar: resolver exercícios", "Revisar: explicar e corrigir erros"].map((item, index) => <div className="rounded-xl bg-slate-50 p-4" key={item}><p className="text-sm font-semibold text-emerald-900">Etapa {index + 1}</p><p className="mt-2 text-xs leading-5 text-slate-600">{item}</p></div>)}</div></section>
          </div>
        )}


        {ready && active === "Materiais e recursos" && (
          <div className="space-y-5">
            <section className={panel}>
              <h2 className="font-semibold">Biblioteca de aprendizagem</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">Recursos para estudar de verdade: aprender um conceito, praticar, conferir erros e revisar. Comece pelo Bernoulli e use estas plataformas como complemento.</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {learningResources.map(resource => <article key={resource.name} className="flex flex-col rounded-xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-2"><h3 className="font-semibold">{resource.name}</h3><span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-900">{resource.cost}</span></div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{resource.area}</p>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{resource.use}</p>
                  <a className="mt-4 inline-flex text-sm font-semibold text-emerald-800 underline" href={resource.url} target="_blank" rel="noreferrer">Abrir plataforma</a>
                </article>)}
              </div>
            </section>
            <section className={panel}>
              <h2 className="font-semibold">O que vale a pena ter</h2>
              <p className="mt-1 text-sm text-slate-500">Lista econômica. Não compre tudo automaticamente: aproveite o que já tem e só adquira algo se houver uma necessidade real.</p>
              <div className="mt-3 space-y-2">{studyKit.map(item => <div key={item.name} className="rounded-xl bg-slate-50 p-3"><p className="text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs leading-5 text-slate-600">{item.why}</p></div>)}</div>
            </section>
            <section className={panel}>
              <h2 className="font-semibold">Onde estudar</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {[["Em casa","Para estudo concentrado, revisão, leitura e exercícios. Deixe o material da sessão separado e reduza distrações."],["Na escola ou ISMART","Aproveite espaços autorizados, biblioteca, professores e momentos de orientação para tirar dúvidas."],["Biblioteca pública","Boa opção para leitura e estudo em ambiente silencioso. Confira endereço, horários, regras e necessidade de acompanhamento antes de ir."]].map(place => <article key={place[0]} className="rounded-xl bg-slate-50 p-4"><h3 className="font-semibold">{place[0]}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{place[1]}</p></article>)}
              </div>
              <p className="mt-3 text-xs text-slate-500">Ainda não há uma busca de bibliotecas e locais próximos integrada. Não vou inventar endereços ou horários.</p>
            </section>
          </div>
        )}

        {ready && active === "Vestibulinhos" && (
          <div className="grid gap-4 md:grid-cols-3">{[["IFMG", "Prioridade máxima", "https://www.ifmg.edu.br/portal/processo-seletivo"], ["CEFET-MG", "Prioridade alta", "https://www.cefetmg.br"], ["COLTEC / UFMG", "Prioridade alta", "https://www.coltec.ufmg.br"]].map(item => <section className={panel} key={item[0]}><p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">Trilha de preparação</p><h2 className="mt-3 text-xl font-semibold">{item[0]}</h2><p className="mt-1 text-sm text-slate-500">{item[1]}</p><p className="mt-4 text-sm leading-6 text-slate-600">Organizar edital, matriz, provas anteriores, conteúdos cobrados e calendário próprio.</p><a className="mt-4 inline-block text-sm font-semibold text-emerald-800 underline" href={item[2]} target="_blank" rel="noreferrer">Consultar fonte oficial</a></section>)}</div>
        )}

        {ready && active === "Oportunidades" && (
          <section className={panel}><p className="mb-4 rounded-xl bg-sky-50 p-3 text-xs leading-5 text-sky-900">Curadoria inicial. Confirme idade, série, custos, calendário e regulamento nas fontes oficiais. Nenhuma inscrição é enviada automaticamente.</p>{filteredOpportunities.map(item => <article key={item.id} className="border-b border-slate-100 py-4 last:border-0"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0 flex-1"><h2 className="font-semibold">{item.name}</h2><p className="mt-1 text-xs text-slate-500">{item.type} · prioridade {item.priority}</p><p className="mt-2 text-sm text-slate-600">{item.eligibility}</p>{item.notes && <p className="mt-1 text-xs text-slate-500">{item.notes}</p>}{item.source && <a className="mt-2 inline-block text-xs font-semibold text-emerald-800 underline" href={item.source} target="_blank" rel="noreferrer">Fonte oficial</a>}</div><div className="flex items-center gap-2"><select aria-label="Status da oportunidade" className="max-w-44 rounded-lg border border-slate-200 p-2 text-xs" value={item.status} onChange={event => changeOpportunity(item.id, event.target.value)}>{["Monitorar", "Prevista", "Inscrições abertas", "Em andamento", "Inscrito", "Concluída", "Encerrada", "Não elegível"].map(status => <option key={status}>{status}</option>)}</select>{!defaultOpportunities.some(defaultItem => defaultItem.id === item.id) && <button className="text-xs text-rose-600" onClick={() => deleteItem("opportunities", item.id)}>Excluir</button>}</div></div></article>)}</section>
        )}

        {ready && active === "Notas" && (
          <div className="space-y-5">
            <section className={panel}><h2 className="mb-4 font-semibold">Registrar avaliação</h2><form onSubmit={addGrade} className="grid gap-3 sm:grid-cols-2"><input required className={input} placeholder="Disciplina" value={gradeSubject} onChange={event => setGradeSubject(event.target.value)} /><input required className={input} placeholder="Nome da avaliação" value={gradeName} onChange={event => setGradeName(event.target.value)} /><input required type="number" min="0" step="any" className={input} placeholder="Nota obtida" value={gradeScore} onChange={event => setGradeScore(event.target.value)} /><input required type="number" min="0.01" step="any" className={input} placeholder="Nota máxima" value={gradeMax} onChange={event => setGradeMax(event.target.value)} /><button className={primary + " sm:col-span-2"}>Salvar avaliação</button></form></section>
            <section className={panel}><h2 className="font-semibold">Desempenho</h2><p className="mt-2 text-3xl font-semibold">{average === null ? "—" : average + "%"}</p><p className="text-xs text-slate-500">Média simples percentual dos registros; não representa a média oficial da escola.</p>{data.grades.map(item => <div key={item.id} className="mt-3 flex justify-between rounded-xl bg-slate-50 p-3"><div><p className="text-sm font-medium">{item.subject} · {item.assessment}</p><p className="text-xs text-slate-500">{dateLabel(item.date)}</p></div><div className="flex items-center gap-3"><span className="text-sm font-semibold">{item.score}/{item.max}</span><button className="text-xs text-rose-600" onClick={() => deleteItem("grades", item.id)}>Excluir</button></div></div>)}</section>
          </div>
        )}

        {ready && active === "Relatórios" && (
          <section className={panel}><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">Resumo acadêmico</h2><p className="mt-1 text-xs text-slate-500">O relatório utiliza apenas os registros deste navegador.</p></div><button className={primary} onClick={createReport}>Gerar relatório</button></div>{report && <><textarea readOnly className={input + " mt-4 font-mono text-xs leading-6"} rows={18} value={report} /><button className={secondary + " mt-3"} onClick={() => navigator.clipboard?.writeText(report)}>Copiar relatório</button></>}</section>
        )}

        {ready && active === "Tutor IA" && (
          <section className={panel}><p className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">IA ainda não conectada</p><h2 className="mt-4 text-xl font-semibold">Tutoria bidirecional</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">A tutoria terá dois modos: você poderá chamá-la a qualquer momento e ela também poderá iniciar conversas quando houver um motivo útil. Esta interface ainda não envia mensagens para uma IA; a conexão depende de um serviço seguro no servidor. Não coloque chaves de API no site ou no GitHub.</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><article className="rounded-xl bg-slate-50 p-4"><h3 className="font-semibold">Quando você chamar</h3><p className="mt-2 text-sm leading-6 text-slate-600">Explicar conteúdos, resolver dúvidas passo a passo, criar exercícios originais, corrigir respostas e preparar revisões.</p></article><article className="rounded-xl bg-slate-50 p-4"><h3 className="font-semibold">Quando ela chamar</h3><p className="mt-2 text-sm leading-6 text-slate-600">Perceber erros recorrentes, sugerir revisão espaçada, alertar sobre tarefas acumuladas e recomendar um próximo passo adequado ao seu ritmo.</p></article></div><div className="mt-4"><h3 className="text-sm font-semibold">Comportamentos previstos</h3><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600"><li>Usar seu planejamento, resultados e conteúdos estudados como contexto.</li><li>Oferecer materiais e exercícios relacionados ao assunto que você está aprendendo.</li><li>Explicar por que está fazendo uma recomendação e permitir que você aceite, adie ou recuse.</li><li>Respeitar horários de aula, atividades fixas, descanso e limites de notificações.</li><li>Não alterar compromissos importantes nem tomar decisões relevantes sem sua aprovação.</li></ul></div></section>
        )}

        {ready && active === "Configurações" && (
          <div className="space-y-5">
            <section className={panel}><h2 className="font-semibold">Backup dos dados</h2><p className="mt-1 text-sm text-slate-500">Exporte um arquivo JSON para guardar seus registros ou importe um backup anterior.</p><div className="mt-4 flex flex-wrap gap-2"><button className={primary} onClick={exportBackup}>Exportar backup</button><label className={secondary + " cursor-pointer"}>Importar backup<input className="hidden" type="file" accept="application/json" onChange={importBackup} /></label></div></section>
            <section className={panel}><h2 className="font-semibold">Privacidade e armazenamento</h2><p className="mt-2 text-sm leading-6 text-slate-600">O site e o repositório são públicos. Seus registros ficam no armazenamento local deste navegador, não no GitHub. Não existe login nesta versão. Qualquer pessoa que use o mesmo perfil do navegador neste Mac pode acessar os dados locais. Não registre senhas, documentos ou informações sensíveis. Faça backups regulares.</p><p className="mt-2 text-sm leading-6 text-slate-600">Os dados não são sincronizados entre dispositivos. Limpar os dados do navegador pode apagá-los.</p></section>
            <Routine />
          </div>
        )}

        <footer className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-400">Central de Estudos · Site estático · Dados locais neste navegador</footer>
      </main>
      {notice && <div role="status" className="fixed bottom-4 right-4 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">{notice}</div>}
    </div>
  );
}

function Routine() {
  const rows = [
    ["Segunda", "07:00–12:35 Escola · 12:35–16:00 CCAA · 1h ISMART · corrida 30min"],
    ["Terça", "07:00–12:35 Escola · 1h ISMART · 17:00–17:45 Natação"],
    ["Quarta", "07:00–12:35 Escola · 12:35–16:00 CCAA · 1h ISMART · corrida 30min"],
    ["Quinta", "07:00–12:35 Escola · 1h ISMART · 17:00–17:45 Natação"],
    ["Sexta", "07:00–12:35 Escola · 1h ISMART · 15:30–16:50 Vôlei"],
    ["Sábado", "08:00–09:30 Vôlei · corrida 30min, preferencialmente à tarde"],
    ["Todos os dias", "Duolingo obrigatório · 30min para demandas escolares nos dias letivos"]
  ];
  return <section className={panel}><h2 className="font-semibold">Rotina conhecida</h2><div className="mt-3 space-y-2">{rows.map(row => <div key={row[0]} className="grid gap-1 rounded-xl bg-slate-50 p-3 sm:grid-cols-[110px_1fr]"><span className="text-xs font-semibold">{row[0]}</span><span className="text-xs leading-5 text-slate-600">{row[1]}</span></div>)}</div><p className="mt-3 text-xs leading-5 text-slate-400">Horários flexíveis devem respeitar refeições, deslocamentos e descanso. Esta é a rotina de referência, não um calendário automático.</p></section>;
}
