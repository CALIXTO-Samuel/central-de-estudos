"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import StudyBoard from "@/components/StudyBoard";
import TutorChat from "@/components/TutorChat";
import ReviewStudio from "@/components/ReviewStudio";

type Task = { id: string; title: string; date: string; time: string; category: string; priority: string; done: boolean; notes: string };
type Subject = { id: string; name: string; unit: string; chapter: string; pages: string; status: string; notes: string };
type Opportunity = { id: string; name: string; type: string; priority: string; status: string; deadline: string; eligibility: string; source: string; notes: string };
type Grade = { id: string; institution?: string; subject: string; assessment: string; score: number; max: number; passingScore?: number; date: string };
type StudyLog = { id: string; subject: string; topic: string; minutes: number; confidence: number; date: string; institution?: string; method?: string; location?: string; objective?: string; material?: string; notes?: string; startedAt?: string; endedAt?: string };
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
  { id: "coltec", name: "COLTEC", type: "Ensino médio", priority: "Alta", status: "Monitorar", deadline: "", eligibility: "Conferir edital vigente.", source: "https://www.coltec.ufmg.br", notes: "Manter trilha de preparação própria." },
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
const tabs = ["Início", "Quadro inteligente", "Agenda", "9º ano · Bernoulli", "Centro de estudos", "Revisão inteligente", "Materiais e recursos", "Vestibulinhos", "Oportunidades", "Notas", "Relatórios", "Tutor IA", "Configurações"];
const panel = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const input = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-700";
const primary = "rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900";
const secondary = "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50";
function safeReadStorage<T>(key: string, fallback: T): T { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } }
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
  const [gradeInstitution, setGradeInstitution] = useState("Escola");
  const [gradeSubject, setGradeSubject] = useState("");
  const [gradeName, setGradeName] = useState("");
  const [gradeScore, setGradeScore] = useState("");
  const [gradeMax, setGradeMax] = useState("10");
  const [gradePassing, setGradePassing] = useState("");
  const [logSubject, setLogSubject] = useState("");
  const [logTopic, setLogTopic] = useState("");
  const [logMinutes, setLogMinutes] = useState("30");
  const [logConfidence, setLogConfidence] = useState("3");
  const [logInstitution, setLogInstitution] = useState("Estudo independente");
  const [logMethod, setLogMethod] = useState("Exercícios");
  const [logLocation, setLogLocation] = useState("Em casa");
  const [logObjective, setLogObjective] = useState("");
  const [logMaterial, setLogMaterial] = useState("");
  const [logNotes, setLogNotes] = useState("");
  const [timer, setTimer] = useState<{running:boolean;elapsed:number;startedAt:string|null}>({running:false,elapsed:0,startedAt:null});
  const [timerSubject, setTimerSubject] = useState("");
  const [timerTopic, setTimerTopic] = useState("");
  const [timerMethod, setTimerMethod] = useState("Exercícios");
  const [timerInstitution, setTimerInstitution] = useState("Estudo independente");
  const [timerLocation, setTimerLocation] = useState("Em casa");
  const [timerObjective, setTimerObjective] = useState("");
  const [timerMaterial, setTimerMaterial] = useState("");
  const [timerNotes, setTimerNotes] = useState("");
  const [recommendationHistory, setRecommendationHistory] = useState<Array<{id:string;title:string;detail:string;createdAt:string;status:string}>>([]);
  const [search, setSearch] = useState("");
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState("");
  const [tutorInitialAttachments, setTutorInitialAttachments] = useState<Array<{name:string;mimeType:string;dataUrl:string}>>([]);
  const [tutorInitialMode, setTutorInitialMode] = useState<"analysis"|"cards"|"chat">("chat");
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
    if (!timer.running) return;
    const interval = window.setInterval(() => setTimer(current => ({ ...current, elapsed: current.elapsed + 1 })), 1000);
    return () => window.clearInterval(interval);
  }, [timer.running]);

  useEffect(() => {
    if (!ready) return;
    setRecommendationHistory(safeReadStorage("ce-study-recommendations-v1", []));
  }, [ready]);

  useEffect(() => {
    if (ready) localStorage.setItem("ce-study-recommendations-v1", JSON.stringify(recommendationHistory));
  }, [recommendationHistory, ready]);

  useEffect(() => {
    const refreshNotes = () => setStickyNotes(safeReadStorage(NOTES_KEY, []));
    window.addEventListener("ce-ai-sticky-note", refreshNotes);
    return () => window.removeEventListener("ce-ai-sticky-note", refreshNotes);
  }, []);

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

  // Durante as férias, compromissos suspensos e tarefas da viagem ficam ocultos, sem apagar registros.
  const visibleTasks = data.tasks.filter(item => {
    const category = item.category.trim().toLowerCase();
    const isSuspended = ["escola", "ismart", "ccaa", "vôlei", "volei"].includes(category);
    const isTravelDate = item.date >= "2026-12-23" && item.date <= "2026-12-27";
    return !isSuspended && !isTravelDate;
  });
  const completedTasks = visibleTasks.filter(item => item.done).length;
  const minutesStudied = data.logs.reduce((sum, item) => sum + item.minutes, 0);
  const average = data.grades.length
    ? Math.round(data.grades.reduce((sum, item) => sum + item.score / item.max * 100, 0) / data.grades.length)
    : null;
  const todayTasks = visibleTasks.filter(item => item.date === today());
  const upcoming = visibleTasks.filter(item => !item.done && item.date >= today()).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);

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
    const passingScore = gradePassing.trim() === "" ? undefined : Number(gradePassing);
    if (!gradeName.trim() || !Number.isFinite(score) || !Number.isFinite(max) || max <= 0 || score < 0 || score > max || (passingScore !== undefined && (!Number.isFinite(passingScore) || passingScore < 0 || passingScore > max))) return;
    const grade: Grade = { id: makeId(), institution: gradeInstitution, subject: gradeSubject.trim(), assessment: gradeName.trim(), score, max, passingScore, date: today() };
    setData(current => ({ ...current, grades: [grade, ...current.grades] }));
    setGradeName("");
    setGradeScore("");
    setNotice("Avaliação registrada.");
  }

  function saveStudyLog(log: StudyLog) {
    setData(current => ({ ...current, logs: [log, ...current.logs] }));
    setNotice("Sessão de estudo registrada.");
  }
  function addLog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!logSubject.trim() || !logTopic.trim() || Number(logMinutes) <= 0) return;
    saveStudyLog({ id:makeId(), subject:logSubject.trim(), topic:logTopic.trim(), minutes:Number(logMinutes), confidence:Number(logConfidence), date:today(), institution:logInstitution, method:logMethod, location:logLocation, objective:logObjective.trim(), material:logMaterial.trim(), notes:logNotes.trim() });
    setLogTopic(""); setLogObjective(""); setLogMaterial(""); setLogNotes("");
  }
  function startStudyTimer() {
    if (!timerSubject.trim() || !timerTopic.trim()) { setNotice("Informe a disciplina e o assunto antes de iniciar."); return; }
    setTimer({running:true,elapsed:0,startedAt:new Date().toISOString()});
  }
  function finishStudyTimer() {
    if (!timer.startedAt || timer.elapsed < 60) { setNotice("Registre pelo menos um minuto para salvar a sessão."); return; }
    saveStudyLog({id:makeId(),subject:timerSubject.trim(),topic:timerTopic.trim(),minutes:Math.max(1,Math.round(timer.elapsed/60)),confidence:3,date:today(),institution:timerInstitution,method:timerMethod,location:timerLocation,objective:timerObjective.trim(),material:timerMaterial.trim(),notes:timerNotes.trim(),startedAt:timer.startedAt,endedAt:new Date().toISOString()});
    setTimer({running:false,elapsed:0,startedAt:null}); setTimerSubject(""); setTimerTopic(""); setTimerObjective(""); setTimerMaterial(""); setTimerNotes("");
  }
  function saveRecommendation(title:string,detail:string) {
    setRecommendationHistory(current=>[{id:makeId(),title,detail,createdAt:new Date().toISOString(),status:"Pendente"},...current]);
    setNotice("Recomendação salva no histórico.");
  }
  function updateRecommendation(id:string,status:string) {
    setRecommendationHistory(current=>current.map(item=>item.id===id?{...item,status}:item));
  }

  function deleteItem(kind: keyof AppData, id: string) {
    setData(current => ({ ...current, [kind]: current[kind].filter((item: { id: string }) => item.id !== id) }));
  }

  function exportBackup() {
    const payload = {
      format: "central-de-estudos-backup",
      version: 2,
      exportedAt: new Date().toISOString(),
      data,
      review: {
        flashcards: safeReadStorage("ce-flashcards-v1", []),
        errorbook: safeReadStorage("ce-errorbook-v1", [])
      },
      stickyNotes,
      theme,
      studyBoard: safeReadStorage("central-estudos-board-v3", [])
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "central-de-estudos-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Backup completo exportado.");
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as AppData & { format?: string; data?: AppData; review?: { flashcards?: unknown[]; errorbook?: unknown[] }; stickyNotes?: StickyNote[]; theme?: "light" | "dark"; studyBoard?: unknown[] };
      const incoming = parsed.data ?? parsed;
      if (!Array.isArray(incoming.tasks) || !Array.isArray(incoming.subjects) || !Array.isArray(incoming.opportunities) || !Array.isArray(incoming.grades) || !Array.isArray(incoming.logs)) throw new Error("Arquivo inválido");
      if (!window.confirm("Importar este backup substituirá os registros atuais deste navegador. Deseja continuar?")) return;
      setData(incoming);
      if (parsed.review) {
        localStorage.setItem("ce-flashcards-v1", JSON.stringify(Array.isArray(parsed.review.flashcards) ? parsed.review.flashcards : []));
        localStorage.setItem("ce-errorbook-v1", JSON.stringify(Array.isArray(parsed.review.errorbook) ? parsed.review.errorbook : []));
      }
      if (Array.isArray(parsed.stickyNotes)) setStickyNotes(parsed.stickyNotes);
      if (Array.isArray(parsed.studyBoard)) localStorage.setItem("central-estudos-board-v3", JSON.stringify(parsed.studyBoard));
      window.dispatchEvent(new Event("ce-backup-imported"));
      if (parsed.theme === "light" || parsed.theme === "dark") setTheme(parsed.theme);
      setNotice("Backup importado. Os módulos atualizarão seus dados ao serem abertos.");
    } catch {
      setNotice("Não foi possível importar esse arquivo. Verifique se é um backup válido da Central de Estudos.");
    } finally {
      event.target.value = "";
    }
  }

  function createReport() {
    const lines = [
      "RELATÓRIO DE ESTUDOS",
      dateLabel(today()),
      "",
      "TAREFAS",
      ...visibleTasks.map(item => (item.done ? "[x] " : "[ ] ") + item.title + " — " + item.category + " — " + dateLabel(item.date)),
      "",
      "SESSÕES DE ESTUDO",
      ...data.logs.map(item => item.subject + " — " + item.topic + " — " + item.minutes + " min — domínio " + item.confidence + "/5"),
      "",
      "AVALIAÇÕES",
      ...data.grades.map(item => (item.institution || "Instituição não informada") + " — " + (item.subject ? item.subject + " — " : "") + item.assessment + ": " + item.score + "/" + item.max + (item.passingScore !== undefined ? " — média mínima " + item.passingScore : "")),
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

  const filteredTasks = visibleTasks.filter(item => (item.title + " " + item.category).toLowerCase().includes(search.toLowerCase()));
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
            <section className="rounded-2xl bg-emerald-900 p-6 text-white sm:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Painel acadêmico</p><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">Modo férias · calendário escolar pendente</span></div><h2 className="mt-2 text-3xl font-semibold">Aprender com direção.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-emerald-100">Sua rotina, seus estudos e seus próximos objetivos em um só lugar. A agenda não presume horários do período letivo enquanto o calendário não for cadastrado.</p></section>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[["Tarefas concluídas", completedTasks + "/" + data.tasks.length], ["Tarefas de hoje", String(todayTasks.length)], ["Tempo estudado", Math.floor(minutesStudied / 60) + "h " + minutesStudied % 60 + "min"], ["Média simples", average === null ? "—" : average + "%"]].map(item => <div className={panel} key={item[0]}><p className="text-xs text-slate-500">{item[0]}</p><p className="mt-2 text-2xl font-semibold text-slate-900">{item[1]}</p></div>)}
            </div>
            <section className={panel}><h2 className="font-semibold">Próximas tarefas</h2>{upcoming.length ? <div className="mt-3 space-y-2">{upcoming.map(item => <div key={item.id} className="flex flex-wrap justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm"><span>{item.title}</span><span className="text-xs text-slate-500">{dateLabel(item.date)} {item.time}</span></div>)}</div> : <p className="mt-3 text-sm text-slate-500">Nenhuma tarefa futura registrada.</p>}</section>
            <section className={panel}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><h2 className="font-semibold">Seu quadro de aprendizagem</h2><p className="mt-1 text-sm text-slate-500">Organize ideias, tarefas, revisões e oportunidades em um mural visual.</p></div>
                <button type="button" onClick={() => setActive("Quadro inteligente")} className={primary}>Abrir quadro <span aria-hidden="true">→</span></button>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {[["Ideias","Guarde assuntos e possibilidades."],["Em andamento","Acompanhe o que está fazendo."],["Concluído","Visualize o que já avançou."]].map(item => <div key={item[0]} className="rounded-xl bg-slate-50 p-3"><p className="text-sm font-semibold">{item[0]}</p><p className="mt-1 text-xs text-slate-500">{item[1]}</p></div>)}
              </div>
            </section>
          </div>
        )}

        {ready && active === "Agenda" && (
          <div className="space-y-5">
            <DailyPlannerBook />
            <section className={panel}><h2 className="mb-4 font-semibold">Adicionar tarefa à agenda</h2><form onSubmit={addTask} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <input required className={input + " sm:col-span-2 xl:col-span-3"} placeholder="O que precisa fazer?" value={taskTitle} onChange={event => setTaskTitle(event.target.value)} />
              <input type="date" className={input} value={taskDate} onChange={event => setTaskDate(event.target.value)} />
              <input type="time" className={input} value={taskTime} onChange={event => setTaskTime(event.target.value)} />
              <select className={input} value={taskCategory} onChange={event => setTaskCategory(event.target.value)}>{["Estudos", "Escola", "ISMART", "CCAA", "Inglês", "Vestibulinho", "Pessoal"].map(item => <option key={item}>{item}</option>)}</select>
              <select className={input} value={taskPriority} onChange={event => setTaskPriority(event.target.value)}>{["Baixa", "Normal", "Alta"].map(item => <option key={item}>{item}</option>)}</select>
              <button className={primary}>Adicionar tarefa</button>
            </form></section>
            <section className={panel}><h2 className="mb-3 font-semibold">Outras tarefas e compromissos</h2>{filteredTasks.length ? <div className="space-y-2">{filteredTasks.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map(item => <div key={item.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3"><input aria-label="Concluída" type="checkbox" checked={item.done} onChange={event => setData(current => ({ ...current, tasks: current.tasks.map(task => task.id === item.id ? { ...task, done: event.target.checked } : task) }))} /><div className="min-w-0 flex-1"><p className={"text-sm font-medium " + (item.done ? "text-slate-400 line-through" : "text-slate-800")}>{item.title}</p><p className="mt-1 text-xs text-slate-500">{dateLabel(item.date)} {item.time} · {item.category} · prioridade {item.priority}</p></div><button className="text-xs text-rose-600" onClick={() => deleteItem("tasks", item.id)}>Excluir</button></div>)}</div> : <p className="text-sm text-slate-500">Nenhuma tarefa cadastrada.</p>}</section>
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
            <section className="rounded-2xl bg-emerald-900 p-6 text-white"><p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">Aprendizagem com intenção</p><h2 className="mt-2 text-2xl font-semibold">Estude com um plano. Registre o que aconteceu.</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-emerald-100">Registre sessões reais por cronômetro ou manualmente. O TutorIA ajuda a escolher o que estudar, como, onde, quando e com quais materiais.</p></section>

            <section className={panel}>
              <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold">Cronômetro de estudo</h2><p className="mt-1 text-xs text-slate-500">O tempo só conta enquanto estiver em execução. Pausar interrompe a contagem.</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">{timer.running?"Em andamento":timer.startedAt?"Pausado":"Não iniciado"}</span></div>
              <p className="my-4 text-center font-mono text-4xl font-semibold tabular-nums">{String(Math.floor(timer.elapsed/3600)).padStart(2,"0")}:{String(Math.floor(timer.elapsed%3600/60)).padStart(2,"0")}:{String(timer.elapsed%60).padStart(2,"0")}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={input} placeholder="Disciplina" value={timerSubject} onChange={e=>setTimerSubject(e.target.value)} disabled={!!timer.startedAt}/>
                <input className={input} placeholder="Assunto que vai estudar" value={timerTopic} onChange={e=>setTimerTopic(e.target.value)} disabled={!!timer.startedAt}/>
                <select className={input} value={timerInstitution} onChange={e=>setTimerInstitution(e.target.value)} disabled={!!timer.startedAt}>{["Estudo independente","Escola","CCAA","ISMART","Outra instituição"].map(x=><option key={x}>{x}</option>)}</select>
                <select className={input} value={timerMethod} onChange={e=>setTimerMethod(e.target.value)} disabled={!!timer.startedAt}>{["Exercícios","Leitura orientada","Videoaula","Active Recall","Repetição espaçada","Método Feynman","Resumo ou mapa mental","Simulado","Atividade prática","Outro"].map(x=><option key={x}>{x}</option>)}</select>
                <select className={input} value={timerLocation} onChange={e=>setTimerLocation(e.target.value)} disabled={!!timer.startedAt}>{["Em casa","Biblioteca","Escola","ISMART","Outro local"].map(x=><option key={x}>{x}</option>)}</select>
                <input className={input} placeholder="Objetivo (opcional)" value={timerObjective} onChange={e=>setTimerObjective(e.target.value)} disabled={!!timer.startedAt}/>
                <input className={input+" sm:col-span-2"} placeholder="Material utilizado (opcional)" value={timerMaterial} onChange={e=>setTimerMaterial(e.target.value)} disabled={!!timer.startedAt}/>
                <textarea className={input+" sm:col-span-2"} placeholder="Observações ou dúvidas (opcional)" value={timerNotes} onChange={e=>setTimerNotes(e.target.value)} disabled={!!timer.startedAt}/>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">{!timer.startedAt?<button type="button" className={primary} onClick={startStudyTimer}>Iniciar sessão</button>:<>{timer.running?<button type="button" className={secondary} onClick={()=>setTimer(c=>({...c,running:false}))}>Pausar</button>:<button type="button" className={primary} onClick={()=>setTimer(c=>({...c,running:true}))}>Retomar</button>}<button type="button" className={primary} onClick={finishStudyTimer}>Finalizar e salvar</button><button type="button" className={secondary} onClick={()=>{if(window.confirm("Descartar esta sessão sem salvar?"))setTimer({running:false,elapsed:0,startedAt:null});}}>Descartar</button></>}</div>
            </section>

            <section className={panel}><h2 className="font-semibold">Registro manual</h2><p className="mt-1 text-xs text-slate-500">Cadastre uma sessão que já aconteceu. Os campos opcionais podem ficar em branco.</p>
              <form onSubmit={addLog} className="mt-4 grid gap-3 sm:grid-cols-2">
                <input required className={input} placeholder="Disciplina" value={logSubject} onChange={e=>setLogSubject(e.target.value)}/><input required className={input} placeholder="Assunto estudado" value={logTopic} onChange={e=>setLogTopic(e.target.value)}/>
                <input required type="number" min="1" className={input} placeholder="Duração em minutos" value={logMinutes} onChange={e=>setLogMinutes(e.target.value)}/><select className={input} value={logConfidence} onChange={e=>setLogConfidence(e.target.value)}>{["1","2","3","4","5"].map(v=><option key={v} value={v}>Domínio percebido: {v}/5</option>)}</select>
                <select className={input} value={logInstitution} onChange={e=>setLogInstitution(e.target.value)}>{["Estudo independente","Escola","CCAA","ISMART","Outra instituição"].map(v=><option key={v}>{v}</option>)}</select><select className={input} value={logMethod} onChange={e=>setLogMethod(e.target.value)}>{["Exercícios","Leitura orientada","Videoaula","Active Recall","Repetição espaçada","Método Feynman","Resumo ou mapa mental","Simulado","Atividade prática","Outro"].map(v=><option key={v}>{v}</option>)}</select>
                <select className={input} value={logLocation} onChange={e=>setLogLocation(e.target.value)}>{["Em casa","Biblioteca","Escola","ISMART","Outro local"].map(v=><option key={v}>{v}</option>)}</select><input className={input} placeholder="Objetivo (opcional)" value={logObjective} onChange={e=>setLogObjective(e.target.value)}/>
                <input className={input+" sm:col-span-2"} placeholder="Material utilizado (opcional)" value={logMaterial} onChange={e=>setLogMaterial(e.target.value)}/><textarea className={input+" sm:col-span-2"} placeholder="Observações, dúvidas ou dificuldades (opcional)" value={logNotes} onChange={e=>setLogNotes(e.target.value)}/>
                <button className={primary+" sm:col-span-2"}>Salvar sessão</button>
              </form>
            </section>

            <section className={panel}><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold">Orientação do TutorIA</h2><p className="mt-1 text-xs text-slate-500">Sugestões iniciais calculadas com base nos registros locais. A IA conversacional integrada ainda depende da configuração segura do serviço.</p></div><span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-900">Orientação inicial</span></div>
              {(()=>{
                const latest=data.logs[0];
                const totals=data.logs.reduce((a,x)=>{a[x.subject]=(a[x.subject]||0)+x.minutes;return a;},{} as Record<string,number>);
                const least=Object.keys(totals).sort((a,b)=>totals[a]-totals[b])[0];
                const weak=[...data.logs].filter(x=>x.confidence<=2).sort((a,b)=>a.confidence-b.confidence)[0];
                const tips=data.logs.length?[
                  weak?{title:"Retomar um ponto que ainda não ficou claro",detail:"Em "+weak.subject+" — "+weak.topic+", o domínio percebido foi "+weak.confidence+"/5. Tente explicar o conceito sem consultar o material e depois resolva exercícios graduais.",how:"Active Recall + exercícios",where:"Mesa tranquila, com caderno e material da disciplina.",time:"25 a 35 minutos"}:{title:"Consolidar o conteúdo mais recente",detail:"Retome "+latest.topic+" ("+latest.subject+"). Feche o material, escreva o que lembra e confira o que faltou.",how:"Active Recall + correção",where:"Local silencioso, com caderno e apostila.",time:"20 a 30 minutos"},
                  {title:"Equilibrar a distribuição entre matérias",detail:"No histórico atual, "+least+" tem o menor tempo acumulado. Se houver conteúdo pendente ou objetivo próximo, considere reservar uma sessão para essa disciplina.",how:"Leitura breve + prática",where:"Ambiente organizado e com poucas distrações.",time:"20 a 30 minutos"},
                  {title:"Definir um resultado concreto",detail:"Escolha uma meta observável: explicar um conceito, resolver uma lista ou corrigir erros. Evite definir apenas 'estudar a matéria'.",how:"Objetivo específico + prática",where:"Separe somente os materiais necessários.",time:"25 minutos, ajustáveis"}
                ]:[{title:"Comece por um assunto concreto",detail:"Escolha uma disciplina e um conteúdo que esteja estudando agora. Comece pela matéria da aula ou por uma dúvida real.",how:"Leitura orientada + exercícios",where:"Em casa, numa mesa organizada, ou em biblioteca autorizada.",time:"20 a 25 minutos"}];
                return <div className="mt-4 grid gap-3 md:grid-cols-2">{tips.map((x,i)=><article key={x.title} className="rounded-xl border border-slate-200 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Sugestão {i+1}</p><h3 className="mt-2 font-semibold">{x.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{x.detail}</p><div className="mt-3 space-y-1 text-xs text-slate-500"><p><b>Como:</b> {x.how}</p><p><b>Onde:</b> {x.where}</p><p><b>Tempo sugerido:</b> {x.time}</p></div><button type="button" className="mt-3 text-xs font-semibold text-emerald-800 underline" onClick={()=>saveRecommendation(x.title,x.detail+" Método: "+x.how+". Local: "+x.where+". Duração: "+x.time+".")}>Guardar recomendação</button></article>)}</div>;
              })()}
            </section>

            <section className={panel}><h2 className="font-semibold">Histórico de recomendações</h2>{recommendationHistory.length?<div className="mt-3 space-y-2">{recommendationHistory.map(x=><article key={x.id} className="rounded-xl bg-slate-50 p-3"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="text-sm font-semibold">{x.title}</h3><p className="mt-1 text-xs leading-5 text-slate-600">{x.detail}</p><p className="mt-1 text-[11px] text-slate-400">{new Date(x.createdAt).toLocaleString("pt-BR")}</p></div><select aria-label="Situação da recomendação" className="rounded-lg border border-slate-200 bg-white p-2 text-xs" value={x.status} onChange={e=>updateRecommendation(x.id,e.target.value)}>{["Pendente","Aceita","Adiada","Recusada","Concluída"].map(v=><option key={v}>{v}</option>)}</select></div></article>)}</div>:<p className="mt-2 text-sm text-slate-500">As recomendações guardadas aparecerão aqui.</p>}</section>

            <section className={panel}><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold">Histórico de sessões</h2><p className="mt-1 text-xs text-slate-500">{data.logs.length} sessões · {Math.floor(minutesStudied/60)}h {minutesStudied%60}min registrados</p></div><p className="text-xs text-slate-500">Não altera notas nem compromissos da Agenda.</p></div>
              {data.logs.length?data.logs.map(x=><article key={x.id} className="mt-3 rounded-xl border border-slate-100 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold">{x.topic}</h3><p className="mt-1 text-xs text-slate-500">{x.subject} · {dateLabel(x.date)} · {x.minutes} min · domínio percebido {x.confidence}/5</p><p className="mt-2 text-xs text-slate-600">{[x.institution,x.method,x.location].filter(Boolean).join(" · ")}</p>{x.objective&&<p className="mt-1 text-sm text-slate-600">Objetivo: {x.objective}</p>}{x.material&&<p className="mt-1 text-xs text-slate-500">Material: {x.material}</p>}{x.notes&&<p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{x.notes}</p>}</div><button type="button" className="text-xs text-rose-600" onClick={()=>deleteItem("logs",x.id)}>Excluir</button></div></article>):<p className="mt-3 text-sm text-slate-500">Nenhuma sessão registrada ainda. Use o cronômetro ou o formulário manual para começar.</p>}
            </section>
            <section className={panel}><h2 className="font-semibold">Métodos de estudo</h2><div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{[["Active Recall","Feche o material e tente lembrar ou explicar o conteúdo."],["Repetição espaçada","Retome o assunto em dias diferentes."],["Método Feynman","Explique com palavras simples e identifique lacunas."],["Exercícios","Pratique, confira a resolução e registre os erros."],["Pomodoro flexível","Alterne foco e pausas proporcionais à tarefa."],["Leitura orientada","Leia procurando responder a uma pergunta."]].map(x=><article key={x[0]} className="rounded-xl bg-slate-50 p-4"><h3 className="text-sm font-semibold">{x[0]}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{x[1]}</p></article>)}</div></section>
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
            <section className={panel}><h2 className="mb-2 font-semibold">Registrar avaliação</h2><p className="mb-4 text-xs text-slate-500">Identifique a instituição, o formato da avaliação e a escala de notas. A matéria é opcional para provas gerais.</p><form onSubmit={addGrade} className="grid gap-3 sm:grid-cols-2"><select aria-label="Instituição" className={input} value={gradeInstitution} onChange={event => setGradeInstitution(event.target.value)}>{["Escola", "CCAA", "ISMART", "Outra instituição"].map(item => <option key={item}>{item}</option>)}</select><input className={input} placeholder="Matéria (opcional)" value={gradeSubject} onChange={event => setGradeSubject(event.target.value)} /><input required className={input + " sm:col-span-2"} placeholder="Tipo ou nome da avaliação (ex.: prova escrita, prova única)" value={gradeName} onChange={event => setGradeName(event.target.value)} /><label className="text-xs text-slate-500">Nota obtida<input required type="number" min="0" step="any" className={input + " mt-1"} placeholder="Ex.: 68" value={gradeScore} onChange={event => setGradeScore(event.target.value)} /></label><label className="text-xs text-slate-500">Nota máxima<input required type="number" min="0.01" step="any" className={input + " mt-1"} placeholder="Ex.: 100" value={gradeMax} onChange={event => setGradeMax(event.target.value)} /></label><label className="text-xs text-slate-500">Média mínima para aprovação<input type="number" min="0" step="any" className={input + " mt-1"} placeholder="Opcional — ex.: 60" value={gradePassing} onChange={event => setGradePassing(event.target.value)} /></label><div className="flex items-end text-xs text-slate-500">A média mínima é opcional e usa a mesma escala da nota máxima.</div><button className={primary + " sm:col-span-2"}>Salvar avaliação</button></form></section>
            <section className={panel}><h2 className="font-semibold">Desempenho</h2><p className="mt-2 text-3xl font-semibold">{average === null ? "—" : average + "%"}</p><p className="text-xs text-slate-500">Média simples percentual dos registros; não representa a média oficial da escola.</p>{data.grades.map(item => <div key={item.id} className="mt-3 flex justify-between rounded-xl bg-slate-50 p-3"><div><p className="text-sm font-medium">{item.institution || "Instituição não informada"}{item.subject ? " · " + item.subject : ""} · {item.assessment}</p><p className="text-xs text-slate-500">{dateLabel(item.date)}{item.passingScore !== undefined ? " · média mínima: " + item.passingScore + "/" + item.max : ""}</p></div><div className="flex items-center gap-3"><span className="text-sm font-semibold">{item.score}/{item.max}{item.passingScore !== undefined ? (item.score >= item.passingScore ? " · Atingida" : " · Abaixo") : ""}</span><button className="text-xs text-rose-600" onClick={() => deleteItem("grades", item.id)}>Excluir</button></div></div>)}</section>
          </div>
        )}

        {ready && active === "Relatórios" && (
          <section className={panel}><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">Resumo acadêmico</h2><p className="mt-1 text-xs text-slate-500">O relatório utiliza apenas os registros deste navegador.</p></div><button className={primary} onClick={createReport}>Gerar relatório</button></div>{report && <><textarea readOnly className={input + " mt-4 font-mono text-xs leading-6"} rows={18} value={report} /><button className={secondary + " mt-3"} onClick={() => navigator.clipboard?.writeText(report)}>Copiar relatório</button></>}</section>
        )}

        {ready && active === "Quadro inteligente" && (
          <StudyBoard signals={{
            pendingTasks: data.tasks.filter(item => !item.done).length,
            reviewTopics: data.subjects.filter(item => item.status === "Precisa revisar").length,
            studiedSessions: data.logs.length,
            opportunities: data.opportunities.filter(item => item.status === "Monitorar" || item.status === "Prevista").length
          }} />
        )}

        {ready && active === "Revisão inteligente" && <ReviewStudio onAnalyze={(prompt, attachments, mode) => { setTutorInitialPrompt(prompt); setTutorInitialAttachments(attachments); setTutorInitialMode(mode); setActive("Tutor IA"); }} /> }

        {ready && active === "Tutor IA" && <TutorChat grades={data.grades} logs={data.logs} subjects={data.subjects} tasks={data.tasks} initialPrompt={tutorInitialPrompt} initialAttachments={tutorInitialAttachments} initialMode={tutorInitialMode} />}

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

function DailyPlannerBook() {
  const [date, setDate] = useState(today());
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [custom, setCustom] = useState("");
  const [customItems, setCustomItems] = useState<Record<string, string[]>>({});
  const [clock, setClock] = useState(Date.now());
  const key = "central-estudos-daily-book-v1";
  const auditKey = "central-estudos-agenda-observations-v1";
  useEffect(() => {
    try { const raw = localStorage.getItem(key); if (raw) { const parsed = JSON.parse(raw); setChecks(parsed.checks || {}); setCustomItems(parsed.customItems || {}); } } catch {}
  }, []);
  useEffect(() => {
    const refreshPlanner = () => { try { const parsed = JSON.parse(localStorage.getItem(key) || "{}"); setChecks(parsed.checks || {}); setCustomItems(parsed.customItems || {}); } catch {} };
    window.addEventListener("ce-agenda-ai-change", refreshPlanner);
    return () => window.removeEventListener("ce-agenda-ai-change", refreshPlanner);
  }, []);
  useEffect(() => { localStorage.setItem(key, JSON.stringify({ checks, customItems })); }, [checks, customItems]);
  useEffect(() => {
    const timer = window.setInterval(() => setClock(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const travelStart = "2026-12-23";
  const travelEnd = "2026-12-27";
  const isTravel = date >= travelStart && date <= travelEnd;
  const weekday = new Date(date + "T12:00:00").getDay();
  const dayNumber = (value: string) => Math.floor(Date.parse(value + "T00:00:00Z") / 86400000);
  const isNinthGradeStudyDay = (dayNumber(date) - dayNumber("2026-12-10")) % 15 === 0;
  const recurring = [
    "Duolingo · prática diária",
    ...(weekday === 1 || weekday === 3 || weekday === 6 ? ["Corrida na esteira · 30 minutos · horário livre"] : []),
    ...(weekday === 2 || weekday === 4 ? ["Natação · 17:00–17:45"] : []),
    ...(isNinthGradeStudyDay ? ["Estudo de preparação para o 9º ano · horário livre"] : [])
  ];
  const fixed = isTravel ? ["Duolingo · prática diária"] : recurring;
  const items = isTravel ? fixed : [...fixed, ...(customItems[date] || [])];
  const done = items.filter(item => checks[date + "|" + item]).length;
  const changeDay = (amount: number) => { const d = new Date(date + "T12:00:00"); d.setDate(d.getDate() + amount); setDate(d.toISOString().slice(0,10)); };

  function recordObservation(action: string, item: string) {
    try {
      const previous = JSON.parse(localStorage.getItem(auditKey) || "[]") as Array<{id:string;date:string;action:string;item:string;source:string}>;
      const entry = { id: makeId(), date, action, item, source: "alteração manual" };
      localStorage.setItem(auditKey, JSON.stringify([entry, ...previous].slice(0, 200)));
      window.dispatchEvent(new CustomEvent("ce-agenda-manual-change", { detail: entry }));
    } catch {}
  }
  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!custom.trim() || isTravel) return;
    const value = custom.trim();
    setCustomItems(current => ({ ...current, [date]: [...(current[date] || []), value] }));
    recordObservation("adicionou à agenda", value);
    setCustom("");
  }
  function statusFor(item: string) {
    if (checks[date + "|" + item]) return "Feita";
    const now = new Date(clock);
    const isPastDay = date < today();
    const range = item.match(/(\d{2}):(\d{2})[–-](\d{2}):(\d{2})/);
    const singleTime = item.match(/(?:^|\s)([01]?\d|2[0-3]):([0-5]\d)(?!.*[01]?\d:[0-5]\d)/);
    if (range || singleTime) {
      const due = new Date(date + "T00:00:00");
      if (range) due.setHours(Number(range[3]), Number(range[4]) + 60, 0, 0);
      else due.setHours(Number(singleTime![1]), Number(singleTime![2]) + 60, 0, 0);
      if ((isPastDay || date === today()) && now.getTime() > due.getTime()) return "Não feita";
      return "Pendente";
    }
    if (isPastDay || (date === today() && now.getHours() === 23 && now.getMinutes() >= 59)) return "Não feita";
    return "Pendente";
  }
  function toggle(item: string, checked: boolean) {
    setChecks(current => ({ ...current, [date + "|" + item]: checked }));
    recordObservation(checked ? "marcou como feita" : "reabriu / desmarcou", item);
  }
  function removeCustom(item: string) {
    setCustomItems(current => ({ ...current, [date]: (current[date] || []).filter(value => value !== item) }));
    recordObservation("removeu da agenda", item);
  }
  return <section className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f4efe5] shadow-sm dark:border-slate-700 dark:bg-slate-900">
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-900/10 bg-[#e8ddc9] px-5 py-4 dark:bg-slate-800">
      <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-900/60 dark:text-amber-200/70">Planner pessoal</p><h2 className="text-xl font-semibold text-slate-800 dark:text-white">Agenda diária</h2><p className="text-xs text-slate-600 dark:text-slate-300">{isTravel ? "Viagem · somente Duolingo" : "Férias · Duolingo diário; natação e corrida mantidas."}</p></div>
      <div className="flex items-center gap-2"><button type="button" onClick={() => changeDay(-1)} className="rounded-lg border border-slate-300 bg-white/70 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700">←</button><input aria-label="Escolher dia" type="date" value={date} onChange={e => setDate(e.target.value)} className="rounded-lg border border-slate-300 bg-white/80 px-2 py-2 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-700 dark:text-white"/><button type="button" onClick={() => changeDay(1)} className="rounded-lg border border-slate-300 bg-white/70 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-700">→</button></div>
    </header>
    <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_220px]">
      <div className="border-r border-amber-900/10 p-5">
        <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold text-slate-800 dark:text-white">{new Date(date + "T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}</h3><span className="text-xs text-slate-500">{done}/{items.length} feitas</span></div>
        <div className="space-y-2">{items.map((item,index) => {
          const status = statusFor(item);
          const completed = !!checks[date + "|" + item];
          const isCustom = (customItems[date] || []).includes(item);
          return <div key={date + item + index} className="flex items-center gap-2 rounded-xl border border-amber-900/10 bg-white/65 p-3 dark:border-slate-700 dark:bg-slate-800"><label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm text-slate-800 dark:text-slate-100"><input type="checkbox" checked={completed} onChange={e => toggle(item, e.target.checked)}/><span className={completed ? "text-slate-400 line-through" : ""}>{item}</span><span className={"ml-auto whitespace-nowrap text-[10px] " + (status === "Não feita" ? "font-semibold text-rose-600" : status === "Feita" ? "text-emerald-700" : "text-slate-400")}>{status}</span></label>{isCustom && <button type="button" onClick={() => removeCustom(item)} className="text-xs text-rose-600">Remover</button>}</div>;
        })}</div>
        {!isTravel && <form onSubmit={add} className="mt-4 flex gap-2"><input value={custom} onChange={e => setCustom(e.target.value)} placeholder="Adicionar compromisso ou atividade..." className="min-w-0 flex-1 rounded-xl border border-amber-900/15 bg-white/80 px-3 py-2 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"/><button className="rounded-xl bg-emerald-800 px-3 py-2 text-sm font-semibold text-white">Adicionar</button></form>}
        {isTravel && <p className="mt-4 text-xs text-slate-500">Durante a viagem, as outras atividades ficam ocultas e voltam a aparecer depois do dia 27.</p>}
        <p className="mt-4 text-xs leading-5 text-slate-500">Uma atividade com horário passa para “Não feita” uma hora após o fim previsto. Atividades sem horário passam para “Não feita” no fim do dia. Você pode marcar como feita depois; a correção manual sempre prevalece.</p>
      </div>
      <aside className="bg-[#eee5d6] p-5 dark:bg-slate-800/70"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Progresso do dia</p><p className="mt-2 text-3xl font-semibold text-slate-800 dark:text-white">{items.length ? Math.round(done/items.length*100) : 0}%</p><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700"><div className="h-full rounded-full bg-emerald-700" style={{width: (items.length ? done/items.length*100 : 0) + "%"}}/></div><p className="mt-4 text-xs leading-5 text-slate-600 dark:text-slate-300">Férias: corrida na esteira três vezes por semana, 30 minutos, sem horário fixo. Dias sugeridos: segunda, quarta e sábado. A TutorIA deverá reorganizar a rotina quando o calendário escolar estiver ativo.</p><button type="button" onClick={() => setDate(today())} className="mt-4 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium dark:border-slate-600">Voltar para hoje</button></aside>
    </div>
  </section>;
}
function Routine() {
  return <section className={panel}><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Planejamento em modo férias</h2><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">Ativo</span></div><p className="mt-2 text-sm leading-6 text-slate-600">Duolingo diariamente; natação às terças e quintas, das 17h às 17h45; corrida na esteira três vezes por semana, 30 minutos, sem horário fixo (segunda, quarta e sábado). O bloco de preparação para o 9º ano aparece a cada 15 dias. CCAA, vôlei, escola e ISMART ficam suspensos.</p><p className="mt-2 text-sm leading-6 text-slate-600">De 23 a 27 de dezembro, a agenda mostra somente o Duolingo. As atividades ocultadas nesse período não são apagadas. Na volta às aulas, a TutorIA deverá reorganizar horários de estudo, métodos e conteúdos em torno dos compromissos fixos e do calendário escolar.</p></section>;
}
