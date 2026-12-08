"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, CheckCircle2,
  ChevronDown, Circle, Clock3, Download, FileText, GraduationCap, LayoutDashboard,
  Lightbulb, ListTodo, Menu, MessageCircle, Plus, Search, Send, Settings, Sparkles,
  Target, Trash2, Trophy, Upload, X, Brain, BookMarked, ClipboardList, BarChart3
} from "lucide-react";

type Task = { id: string; title: string; date: string; time: string; category: string; done: boolean; priority: "Baixa"|"Normal"|"Alta"; notes: string };
type Subject = { id: string; name: string; color: string; unit: string; chapter: string; pages: string; status: string; notes: string };
type Opportunity = { id: string; name: string; type: string; priority: string; status: string; deadline: string; eligibility: string; source: string; notes: string };
type Grade = { id: string; subject: string; assessment: string; score: number; max: number; weight: number; date: string };
type StudyLog = { id: string; date: string; subject: string; topic: string; minutes: number; confidence: number; notes: string };
type Message = { role: "user"|"assistant"; content: string };
type Data = { tasks: Task[]; subjects: Subject[]; opportunities: Opportunity[]; grades: Grade[]; logs: StudyLog[] };

const KEY = "central-estudos-data-v1";
const TODAY = () => { const d = new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"); };
const uid = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()+Math.random());
const blank: Data = { tasks: [], subjects: [], opportunities: [], grades: [], logs: [] };
const initialOpportunities: Opportunity[] = [
  {id:"ifmg",name:"Processo seletivo IFMG",type:"Ensino médio",priority:"Máxima",status:"Monitorar",deadline:"",eligibility:"Conferir edital vigente e campus",source:"https://www.ifmg.edu.br/portal/processo-seletivo",notes:"Prioridade principal de preparação."},
  {id:"cefet",name:"Processo seletivo CEFET-MG",type:"Ensino médio",priority:"Alta",status:"Monitorar",deadline:"",eligibility:"Conferir edital vigente",source:"https://www.cefetmg.br",notes:"Trilha de preparação própria."},
  {id:"coltec",name:"COLTEC / UFMG",type:"Ensino médio",priority:"Alta",status:"Monitorar",deadline:"",eligibility:"Conferir edital vigente",source:"https://www.coltec.ufmg.br",notes:"Trilha de preparação própria."},
  {id:"obmep",name:"OBMEP",type:"Olimpíada",priority:"Alta",status:"Monitorar",deadline:"",eligibility:"Confirmar inscrição com a escola",source:"https://www.obmep.org.br",notes:"Matemática."},
  {id:"obi",name:"Olimpíada Brasileira de Informática",type:"Olimpíada",priority:"Alta",status:"Monitorar",deadline:"",eligibility:"Conferir modalidade e regras",source:"https://olimpiada.ic.unicamp.br",notes:"Programação e raciocínio computacional."},
  {id:"onhb",name:"Olimpíada Nacional em História do Brasil",type:"Olimpíada",priority:"Média",status:"Monitorar",deadline:"",eligibility:"Conferir regras e inscrição em equipe",source:"https://www.olimpiadadehistoria.com.br",notes:"História."},
  {id:"obg",name:"Olimpíada Brasileira de Geografia",type:"Olimpíada",priority:"Média",status:"Monitorar",deadline:"",eligibility:"Conferir regulamento vigente",source:"https://obgeografia.com.br",notes:"Geografia."},
  {id:"oba",name:"Olimpíada Brasileira de Astronomia",type:"Olimpíada",priority:"Complementar",status:"Monitorar",deadline:"",eligibility:"Confirmar inscrição pela escola",source:"https://www.oba.org.br",notes:"Astronomia e ciências espaciais."},
  {id:"obafog",name:"OBAFOG",type:"Olimpíada",priority:"Complementar",status:"Monitorar",deadline:"",eligibility:"Conferir regulamento e participação escolar",source:"https://www.oba.org.br",notes:"Foguetes educacionais; conferir regras de segurança e supervisão escolar."},
  {id:"obl",name:"Olimpíada Brasileira de Linguística",type:"Olimpíada",priority:"Complementar",status:"Monitorar",deadline:"",eligibility:"Conferir faixa escolar e regulamento",source:"https://obling.org",notes:"Linguagem e padrões."},
  {id:"literatura",name:"Olimpíada de Literatura",type:"Olimpíada",priority:"Complementar",status:"Monitorar",deadline:"",eligibility:"Confirmar edição e requisitos",source:"",notes:"Acompanhar divulgação oficial."},
  {id:"obmf",name:"Olimpíada Brasileira de Matemática Financeira",type:"Olimpíada",priority:"Complementar",status:"Monitorar",deadline:"",eligibility:"Conferir regulamento vigente",source:"",notes:"Matemática financeira."},
  {id:"titas",name:"Olimpíada Titãs da Matemática",type:"Olimpíada",priority:"Complementar",status:"Monitorar",deadline:"",eligibility:"Conferir regras da edição",source:"",notes:"Matemática."},
  {id:"bolsa",name:"Bolsa Talento / Melhores Oportunidades ISMART",type:"Programa",priority:"Alta",status:"Monitorar",deadline:"",eligibility:"Conferir escolas parceiras, série, idade e edital",source:"https://www.ismart.org.br",notes:"A elegibilidade e as escolas participantes mudam por edição."},
  {id:"bemyeyes",name:"Be My Eyes — conhecer o projeto",type:"Voluntariado",priority:"Baixa",status:"Monitorar",deadline:"",eligibility:"Somente conhecer; não registrar participação antes de cumprir idade mínima oficial",source:"https://www.bemyeyes.com",notes:"Não realizar cadastro/participação antes de verificar os termos de idade."},
  {id:"behring",name:"Behring Academy",type:"Programa",priority:"Média",status:"Monitorar",deadline:"",eligibility:"Verificar elegibilidade para o 9º ano",source:"https://behringacademy.com",notes:"Sprint Behring já concluída; acompanhar futuras oportunidades."},
  {id:"liga",name:"Desafio Liga Jovem Sebrae",type:"Programa",priority:"Média",status:"Monitorar",deadline:"",eligibility:"Conferir faixa etária e regulamento",source:"https://www.desafioligajovem.com.br",notes:"Empreendedorismo e inovação."},
  {id:"onu",name:"Simulação / debate",type:"Debate",priority:"Alta",status:"Prevista",deadline:"2027-05-01",eligibility:"Participação prevista para maio de 2027",source:"",notes:"Registrar preparação e participação."}
];

const navigation = [
  ["Início","home",LayoutDashboard],["Agenda","agenda",CalendarDays],["9º ano · Bernoulli","subjects",BookOpen],
  ["Centro de estudos","study",Brain],["Vestibulinhos","entrance",GraduationCap],["Oportunidades","opportunities",Trophy],
  ["Notas","grades",BarChart3],["Relatórios","reports",FileText],["Tutor IA","assistant",MessageCircle],["Configurações","settings",Settings]
] as const;

const fmt = (date: string) => date ? new Date(date+"T12:00:00").toLocaleDateString("pt-BR") : "Sem data";
const field = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/10";
const button = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f6a4a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#18563c] disabled:cursor-not-allowed disabled:opacity-50";
const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50";
const card = "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_24px_rgba(20,45,30,.035)]";

function Panel({title,description,action,children}:{title:string;description?:string;action?:React.ReactNode;children:React.ReactNode}) {
  return <section className={card}><div className="mb-5 flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-base font-semibold text-slate-900">{title}</h2>{description&&<p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}</div>{action}</div>{children}</section>;
}
function Field({label,children}:{label:string;children:React.ReactNode}) { return <label className="block space-y-1.5"><span className="text-xs font-medium text-slate-600">{label}</span>{children}</label>; }

export default function Home() {
  const [data,setData] = useState<Data>(blank);
  const [loaded,setLoaded] = useState(false);
  const [section,setSection] = useState<string>("home");
  const [mobileNav,setMobileNav] = useState(false);
  const [modal,setModal] = useState<string|null>(null);
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("Todas");
  const [notice,setNotice] = useState("");
  const [chat,setChat] = useState<Message[]>([{role:"assistant",content:"Sou seu tutor de estudos. Posso explicar um conteúdo, ajudar a revisar, criar exercícios e organizar um plano. Qual assunto você quer compreender?"}]);
  const [prompt,setPrompt] = useState("");
  const [sending,setSending] = useState(false);
  const [form,setForm] = useState<Record<string,string>>({});
  const [report,setReport] = useState("");

  useEffect(()=> {
    try {
      const raw=localStorage.getItem(KEY);
      if(raw) {
        const parsed=JSON.parse(raw) as Partial<Data>;
        setData({...blank,...parsed});
      } else setData({...blank,opportunities:initialOpportunities});
    } catch { setData({...blank,opportunities:initialOpportunities}); }
    setLoaded(true);
  },[]);
  useEffect(()=> { if(loaded) localStorage.setItem(KEY,JSON.stringify(data)); },[data,loaded]);
  useEffect(()=> { if(notice){const t=setTimeout(()=>setNotice(""),3200);return ()=>clearTimeout(t);} },[notice]);

  const done=data.tasks.filter(t=>t.done).length;
  const todayTasks=data.tasks.filter(t=>t.date===TODAY()).sort((a,b)=>a.time.localeCompare(b.time));
  const upcoming=data.tasks.filter(t=>!t.done && t.date>=TODAY()).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,5);
  const avg= data.grades.length ? Math.round(data.grades.reduce((s,g)=>s+(g.score/g.max*100),0)/data.grades.length) : null;
  const weekLogs=data.logs.filter(l=>{const d=new Date(l.date+"T12:00:00");const diff=(Date.now()-d.getTime())/86400000;return diff>=0&&diff<7;});
  const currentTitle=navigation.find(n=>n[1]===section)?.[0]??"Central de Estudos";

  function update<K extends keyof Data>(key:K,value:Data[K]) { setData(prev=>({...prev,[key]:value})); }
  function openModal(kind:string,initial:Record<string,string>={}) { setForm(initial);setModal(kind); }
  function saveTask(e:FormEvent) {
    e.preventDefault(); if(!form.title?.trim())return;
    update("tasks",[{id:uid(),title:form.title.trim(),date:form.date||TODAY(),time:form.time||"",category:form.category||"Estudos",done:false,priority:(form.priority as Task["priority"])||"Normal",notes:form.notes||""},...data.tasks]);
    setModal(null);setNotice("Tarefa adicionada.");
  }
  function saveSubject(e:FormEvent) {
    e.preventDefault();if(!form.name?.trim())return;
    update("subjects",[{id:uid(),name:form.name, color:form.color||"Verde",unit:form.unit||"",chapter:form.chapter||"",pages:form.pages||"",status:form.status||"Não iniciado",notes:form.notes||""},...data.subjects]);
    setModal(null);setNotice("Registro acadêmico salvo.");
  }
  function saveOpportunity(e:FormEvent) {
    e.preventDefault();if(!form.name?.trim())return;
    update("opportunities",[{id:uid(),name:form.name,type:form.type||"Outra",priority:form.priority||"Média",status:form.status||"Monitorar",deadline:form.deadline||"",eligibility:form.eligibility||"",source:form.source||"",notes:form.notes||""},...data.opportunities]);
    setModal(null);setNotice("Oportunidade registrada.");
  }
  function saveGrade(e:FormEvent) {
    e.preventDefault();const score=Number(form.score),max=Number(form.max),weight=Number(form.weight||1);
    if(!form.subject||!form.assessment||!Number.isFinite(score)||!Number.isFinite(max)||max<=0||score<0||score>max||weight<=0)return;
    update("grades",[{id:uid(),subject:form.subject,assessment:form.assessment,score,max,weight,date:form.date||TODAY()},...data.grades]);
    setModal(null);setNotice("Resultado registrado.");
  }
  function saveLog(e:FormEvent) {
    e.preventDefault();if(!form.subject||!form.topic?.trim())return;
    update("logs",[{id:uid(),date:form.date||TODAY(),subject:form.subject,topic:form.topic,minutes:Number(form.minutes||30),confidence:Number(form.confidence||3),notes:form.notes||""},...data.logs]);
    setModal(null);setNotice("Sessão de estudo registrada.");
  }
  function remove<K extends keyof Data>(key:K,id:string) { update(key,(data[key] as {id:string}[]).filter(x=>x.id!==id) as Data[K]); }
  function exportData() {
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="central-de-estudos-backup.json";a.click();URL.revokeObjectURL(url);
  }
  async function importData(file?:File) {
    if(!file)return;
    try { const parsed=JSON.parse(await file.text()) as Data;
      if(!parsed||!Array.isArray(parsed.tasks)||!Array.isArray(parsed.subjects)||!Array.isArray(parsed.opportunities)||!Array.isArray(parsed.grades)||!Array.isArray(parsed.logs))throw new Error();
      setData(parsed);setNotice("Backup importado."); 
    } catch { setNotice("Arquivo inválido. Nenhum dado foi alterado."); }
  }
  async function sendMessage(e:FormEvent) {
    e.preventDefault();const text=prompt.trim();if(!text||sending)return;
    const next=[...chat,{role:"user" as const,content:text}];setChat(next);setPrompt("");setSending(true);
    try {
      const res=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next.slice(-12)})});
      const result=await res.json();if(!res.ok)throw new Error(result.error||"Não foi possível consultar a IA.");
      setChat([...next,{role:"assistant",content:result.answer}]);
    } catch(err) {setChat([...next,{role:"assistant",content:err instanceof Error?err.message:"O tutor está indisponível no momento."}]);}
    finally {setSending(false);}
  }
  function makeReport() {
    const lines=[
      "RELATÓRIO DE ESTUDOS",fmt(TODAY()),"",
      "TAREFAS",...data.tasks.map(t=>`[${t.done?"x":" "}] ${t.title} — ${t.category} — ${fmt(t.date)}`),
      "","SESSÕES REGISTRADAS",...data.logs.filter(l=>l.date===TODAY()).map(l=>`${l.subject}: ${l.topic} (${l.minutes} min; domínio percebido ${l.confidence}/5)`),
      "","RESULTADOS",...data.grades.map(g=>`${g.subject} — ${g.assessment}: ${g.score}/${g.max} em ${fmt(g.date)}`),
      "","OPORTUNIDADES",...data.opportunities.filter(o=>o.status!=="Encerrada").map(o=>`${o.name} — ${o.status}${o.deadline?" — prazo "+fmt(o.deadline):""}`)
    ];
    setReport(lines.join("
"));
  }

  const todayLabel=new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
  const inputModal = modal!==null;
  return <div className="min-h-screen bg-[#f6f8f5] text-slate-800">
    {mobileNav&&<button aria-label="Fechar navegação" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={()=>setMobileNav(false)}/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${mobileNav?"translate-x-0":"-translate-x-full"}`}>
      <div className="mb-9 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1f6a4a] text-white"><GraduationCap size={22}/></div><div><p className="text-sm font-bold tracking-tight text-slate-900">Central de Estudos</p><p className="text-[11px] text-slate-400">Organização e aprendizagem</p></div><button className="ml-auto lg:hidden" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Seu espaço</p>
      <nav className="space-y-1">{navigation.map(([label,key,Icon])=><button key={key} onClick={()=>{setSection(key);setMobileNav(false);}} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] transition ${section===key?"bg-[#e7f2eb] font-semibold text-[#1f6a4a]":"text-slate-600 hover:bg-slate-50"}`}><Icon size={17}/>{label}{section===key&&<span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#1f6a4a]"/>}</button>)}</nav>
      <div className="mt-auto rounded-2xl bg-[#f3f7f3] p-4"><div className="mb-2 flex items-center gap-2 text-[#1f6a4a]"><Lightbulb size={15}/><span className="text-xs font-semibold">Aprender com consistência</span></div><p className="text-[11px] leading-5 text-slate-500">Registre o que estudou, identifique dúvidas e use os resultados para decidir o próximo passo.</p></div>
    </aside>

    <main className="min-h-screen lg:pl-[258px]">
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur md:px-8">
        <div className="flex items-center gap-3"><button onClick={()=>setMobileNav(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden}><Menu size={20}/></button><div><p className="text-[10px] capitalize text-slate-400">{todayLabel}</p><p className="text-sm font-semibold text-slate-800">{currentTitle}</p></div></div>
        <div className="flex items-center gap-2"><div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 sm:flex"><Search size={14} className="text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar nesta seção" className="w-36 bg-transparent text-xs outline-none"/></div><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e7f2eb] text-[10px] font-bold text-[#1f6a4a]">CE</span></div>
      </header>
      <div className="mx-auto max-w-[1450px] space-y-6 px-5 py-7 md:px-8 md:py-9">
        {section==="home"&&<><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#1f6a4a]">Painel acadêmico</p><h1 className="text-3xl font-semibold tracking-tight text-slate-900">Aprender com direção.</h1><p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Sua rotina, seus estudos e seus próximos objetivos em um só lugar.</p></div><button className={button} onClick={()=>openModal("task")}><Plus size={16}/> Nova tarefa</button></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[
            ["Tarefas concluídas",String(done),`de ${data.tasks.length} registradas`,CheckCircle2],
            ["Sessões de estudo",String(data.logs.length),`${weekLogs.length} nesta semana`,Brain],
            ["Registros acadêmicos",String(data.subjects.length),"capítulos e conteúdos",BookOpen],
            ["Média registrada",avg===null?"—":avg+"%",avg===null?"aguardando avaliações":"média simples dos registros",Activity]
          ].map(([label,value,desc,Icon])=>{const I=Icon as typeof Activity;return <div key={label as string} className={card}><div className="mb-3 flex items-center justify-between"><span className="text-xs text-slate-500">{label as string}</span><span className="rounded-lg bg-[#e7f2eb] p-2 text-[#1f6a4a]"><I size={16}/></span></div><p className="text-3xl font-semibold tracking-tight text-slate-900">{value as string}</p><p className="mt-1 text-[11px] text-slate-400">{desc as string}</p></div>})}</div>
          <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]"><Panel title="Próximas tarefas" description="Itens pendentes com data registrada." action={<button className={secondary} onClick={()=>setSection("agenda")}>Abrir agenda <ArrowRight size={14}/></button>}>{upcoming.length?<div className="space-y-2">{upcoming.map(t=><div key={t.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"><button onClick={()=>update("tasks",data.tasks.map(x=>x.id===t.id?{...x,done:true}:x))} className="text-slate-300 hover:text-[#1f6a4a]"><Circle size={18}/></button><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-slate-700">{t.title}</p><p className="mt-1 text-[11px] text-slate-400">{fmt(t.date)} {t.time&&"· "+t.time} · {t.category}</p></div><span className={`rounded-md px-2 py-1 text-[10px] ${t.priority==="Alta"?"bg-rose-50 text-rose-600":"bg-slate-100 text-slate-500"}`}>{t.priority}</span></div>)}</div>:<Empty text="Nenhuma tarefa pendente com data futura."/>}</Panel>
          <Panel title="Objetivos de preparação" description="Prioridades acadêmicas atuais."><div className="space-y-3">{[["IFMG","Prioridade máxima"],["CEFET-MG","Prioridade alta"],["COLTEC","Prioridade alta"]].map(([n,p])=><div key={n} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3"><div className="flex items-center gap-2"><GraduationCap size={16} className="text-[#1f6a4a]"/><span className="text-sm font-medium">{n}</span></div><span className="text-[10px] text-slate-400">{p}</span></div>)}</div></Panel></div>
          <div className="grid gap-5 md:grid-cols-2"><Panel title="Atividade de hoje" description="O que você já registrou para hoje.">{todayTasks.length?<div className="space-y-2">{todayTasks.map(t=><div key={t.id} className="flex items-center gap-3 text-sm"><button onClick={()=>update("tasks",data.tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}>{t.done?<CheckCircle2 size={17} className="text-[#1f6a4a]"/>:<Circle size={17} className="text-slate-300"/>}</button><span className={t.done?"text-slate-400 line-through":"text-slate-700"}>{t.title}</span></div>)}</div>:<Empty text="Ainda não há tarefas cadastradas para hoje."/>}</Panel>
          <Panel title="Comece por aqui" description="Registre uma sessão ou acompanhe seus conteúdos."><div className="grid grid-cols-2 gap-2"><button className={secondary} onClick={()=>openModal("log")}><Plus size={15}/> Registrar estudo</button><button className={secondary} onClick={()=>setSection("subjects")}><BookOpen size={15}/> Ver Bernoulli</button><button className={secondary} onClick={()=>setSection("opportunities")}><Trophy size={15}/> Oportunidades</button><button className={secondary} onClick={()=>setSection("assistant")}><Sparkles size={15}/> Perguntar ao tutor</button></div></Panel></div></>}

        {section==="agenda"&&<><SectionHead title="Agenda e tarefas" desc="Organize compromissos, prazos e atividades. A rotina fixa será configurada separadamente." action={<button className={button} onClick={()=>openModal("task")}><Plus size={15}/> Adicionar tarefa</button>}/><Panel title="Lista de tarefas" description="Os registros são armazenados neste navegador.">{data.tasks.filter(t=>(t.title+" "+t.category).toLowerCase().includes(search.toLowerCase())&&(filter==="Todas"|| (filter==="Concluídas"?t.done:!t.done))).length? <div className="space-y-2">{data.tasks.filter(t=>(t.title+" "+t.category).toLowerCase().includes(search.toLowerCase())&&(filter==="Todas"|| (filter==="Concluídas"?t.done:!t.done))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(t=><div key={t.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3"><button onClick={()=>update("tasks",data.tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}>{t.done?<CheckCircle2 className="text-[#1f6a4a]"/>:<Circle className="text-slate-300"/>}</button><div className="min-w-[160px] flex-1"><p className={`text-sm font-medium ${t.done?"text-slate-400 line-through":"text-slate-800"}`}>{t.title}</p><p className="mt-1 text-[11px] text-slate-400">{fmt(t.date)} {t.time&&"· "+t.time} · {t.category}</p></div><span className="rounded-lg bg-slate-50 px-2 py-1 text-[10px] text-slate-500">{t.priority}</span><button onClick={()=>remove("tasks",t.id)} aria-label="Excluir tarefa" className="p-2 text-slate-300 hover:text-rose-500"><Trash2 size={15}/></button></div>)}</div>:<Empty text="Nenhuma tarefa encontrada. Adicione uma para começar."/>}<div className="mt-4 flex gap-2">{["Todas","Pendentes","Concluídas"].map(x=><button key={x} onClick={()=>setFilter(x)} className={`rounded-lg px-3 py-1.5 text-xs ${filter===x?"bg-[#e7f2eb] text-[#1f6a4a]":"bg-slate-50 text-slate-500"}`}>{x}</button>)}</div></Panel><Routine/></>}

        {section==="subjects"&&<><SectionHead title="9º ano · Bernoulli" desc="Cadastre as disciplinas e os conteúdos exatamente como aparecem no seu material." action={<button className={button} onClick={()=>openModal("subject")}><Plus size={15}/> Novo conteúdo</button>}/><div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800">O programa não inventa a sequência do Bernoulli. Cadastre unidades, capítulos e páginas usando seu material real. Você poderá complementar esses registros com fotos e documentos nas próximas etapas.</div>{data.subjects.length?<div className="grid gap-4 md:grid-cols-2">{data.subjects.filter(s=>(s.name+" "+s.chapter+" "+s.unit).toLowerCase().includes(search.toLowerCase())).map(s=><div key={s.id} className={card}><div className="flex items-start justify-between"><div><p className="text-sm font-semibold">{s.name}</p><p className="mt-1 text-xs text-slate-500">{s.unit} {s.chapter&&"· "+s.chapter}</p></div><button onClick={()=>remove("subjects",s.id)} className="text-slate-300 hover:text-rose-500"><Trash2 size={15}/></button></div><p className="mt-3 text-xs text-slate-500">Páginas: {s.pages||"Não informadas"}</p><span className="mt-3 inline-block rounded-lg bg-[#e7f2eb] px-2 py-1 text-[10px] text-[#1f6a4a]">{s.status}</span>{s.notes&&<p className="mt-3 whitespace-pre-wrap text-xs leading-5 text-slate-500">{s.notes}</p>}</div>)}</div>:<Empty text="Nenhum capítulo cadastrado. Adicione uma disciplina e o primeiro conteúdo."/>}</>}

        {section==="study"&&<><SectionHead title="Centro de estudos" desc="Registre sessões, consolide o que aprendeu e acompanhe suas revisões." action={<button className={button} onClick={()=>openModal("log")}><Plus size={15}/> Registrar sessão</button>}/><div className="grid gap-4 sm:grid-cols-3"><Metric label="Sessões registradas" value={String(data.logs.length)}/><Metric label="Tempo total" value={Math.floor(data.logs.reduce((s,l)=>s+l.minutes,0)/60)+"h "+data.logs.reduce((s,l)=>s+l.minutes,0)%60+"min"}/><Metric label="Nesta semana" value={String(weekLogs.length)}/></div><Panel title="Caderno de estudos" description="Cada registro guarda assunto, duração e sua percepção de domínio.">{data.logs.length?<div className="space-y-2">{data.logs.filter(l=>(l.subject+" "+l.topic).toLowerCase().includes(search.toLowerCase())).map(l=><div key={l.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 p-3"><div><p className="text-sm font-medium">{l.topic}</p><p className="mt-1 text-xs text-slate-500">{l.subject} · {fmt(l.date)} · {l.minutes} min · domínio percebido {l.confidence}/5</p>{l.notes&&<p className="mt-2 text-xs text-slate-500">{l.notes}</p>}</div><button onClick={()=>remove("logs",l.id)} className="text-slate-300 hover:text-rose-500"><Trash2 size={15}/></button></div>)}</div>:<Empty text="Registre a primeira sessão para iniciar seu histórico de aprendizagem."/>}</Panel><Panel title="Método de estudo" description="Use este ciclo para transformar estudo em compreensão."><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{["Preparar: identificar pré-requisitos","Compreender: estudar conceitos e exemplos","Praticar: resolver exercícios graduados","Revisar: explicar, corrigir e testar"].map((x,i)=><div key={x} className="rounded-xl bg-slate-50 p-3"><span className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#e7f2eb] text-xs font-bold text-[#1f6a4a]">{i+1}</span><p className="text-xs leading-5 text-slate-600">{x}</p></div>)}</div></Panel></>}

        {section==="entrance"&&<><SectionHead title="Vestibulinhos" desc="Trilhas separadas para cada processo seletivo. Os editais e conteúdos devem ser conferidos nas fontes oficiais."/><div className="grid gap-4 md:grid-cols-3">{[["IFMG","Prioridade máxima","https://www.ifmg.edu.br/portal/processo-seletivo"],["CEFET-MG","Prioridade alta","https://www.cefetmg.br"],["COLTEC / UFMG","Prioridade alta","https://www.coltec.ufmg.br"]].map(([name,priority,url])=><div className={card} key={name}><GraduationCap size={21} className="mb-3 text-[#1f6a4a]"/><h3 className="font-semibold">{name}</h3><p className="mt-1 text-xs text-slate-500">{priority}</p><p className="mt-4 text-xs leading-5 text-slate-500">A trilha deve reunir edital, matriz, provas anteriores, conteúdos e calendário próprios.</p><a href={url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1f6a4a]">Fonte oficial <ArrowRight size={13}/></a></div>)}</div><Panel title="Registros de preparação" description="Use o centro de estudos para registrar sessões por instituição."><button className={secondary} onClick={()=>setSection("study")}>Abrir centro de estudos <ArrowRight size={14}/></button></Panel></>}

        {section==="opportunities"&&<><SectionHead title="Oportunidades" desc="Acompanhe programas, olimpíadas e processos seletivos adequados à sua etapa escolar." action={<button className={button} onClick={()=>openModal("opportunity")}><Plus size={15}/> Nova oportunidade</button>}/><div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-xs leading-5 text-sky-800">A lista é uma curadoria inicial. Antes de se inscrever, confirme idade, série, custos, calendário e regulamento no site oficial. Nenhuma inscrição será enviada automaticamente.</div><div className="grid gap-3">{data.opportunities.filter(o=>(o.name+" "+o.type).toLowerCase().includes(search.toLowerCase())).map(o=><div key={o.id} className={card}><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-[200px] flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-semibold">{o.name}</h3><span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-500">{o.type}</span></div><p className="mt-2 text-xs text-slate-500">{o.eligibility||"Requisitos a confirmar"} {o.deadline&&"· Prazo: "+fmt(o.deadline)}</p>{o.notes&&<p className="mt-2 text-xs leading-5 text-slate-500">{o.notes}</p>}{o.source&&<a href={o.source} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-semibold text-[#1f6a4a]">Consultar fonte oficial ↗</a>}</div><div className="flex items-center gap-2"><select aria-label="Status da oportunidade" value={o.status} onChange={e=>update("opportunities",data.opportunities.map(x=>x.id===o.id?{...x,status:e.target.value}:x))} className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs">{["Monitorar","Prevista","Inscrições abertas","Em andamento","Inscrito","Concluída","Encerrada","Não elegível"].map(x=><option key={x}>{x}</option>)}</select><button onClick={()=>remove("opportunities",o.id)} className="p-2 text-slate-300 hover:text-rose-500"><Trash2 size={15}/></button></div></div></div>)}</div></>}

        {section==="grades"&&<><SectionHead title="Notas e desempenho" desc="Registre avaliações e acompanhe resultados sem inventar pesos ou critérios." action={<button className={button} onClick={()=>openModal("grade")}><Plus size={15}/> Registrar nota</button>}/><div className="grid gap-4 sm:grid-cols-3"><Metric label="Avaliações" value={String(data.grades.length)}/><Metric label="Média simples" value={avg===null?"—":avg+"%"}/><Metric label="Sessões de estudo" value={String(data.logs.length)}/></div><div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800">A média exibida é apenas uma média simples percentual dos registros, não a média oficial da escola. Para calcular a média escolar, será necessário cadastrar pesos e regras de cada disciplina.</div><Panel title="Histórico de avaliações">{data.grades.length?<div className="space-y-2">{data.grades.map(g=><div key={g.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"><div><p className="text-sm font-semibold">{g.subject} · {g.assessment}</p><p className="mt-1 text-xs text-slate-500">{fmt(g.date)} · peso informado: {g.weight}</p></div><div className="flex items-center gap-3"><span className="text-sm font-semibold">{g.score}/{g.max}</span><button onClick={()=>remove("grades",g.id)} className="text-slate-300 hover:text-rose-500"><Trash2 size={15}/></button></div></div>)}</div>:<Empty text="Nenhuma nota registrada. Adicione uma avaliação para acompanhar sua evolução."/>}</Panel></>}

        {section==="reports"&&<><SectionHead title="Relatórios" desc="Gere um resumo dos registros disponíveis no sistema." action={<button className={button} onClick={makeReport}><FileText size={15}/> Gerar relatório</button>}/><Panel title="Resumo acadêmico" description="O relatório usa somente dados registrados por você.">{report?<><textarea readOnly value={report} rows={18} className={field+" font-mono text-xs leading-6"}/><button className={secondary+" mt-3"} onClick={()=>navigator.clipboard?.writeText(report)}>Copiar relatório</button></>:<Empty text="Gere um relatório para visualizar tarefas, estudos, notas e oportunidades."/>}</Panel></>}

        {section==="assistant"&&<><SectionHead title="Tutor de estudos" desc="Peça explicações, exercícios originais, revisões e ajuda para entender seus erros."/><div className={card+" flex min-h-[520px] flex-col"}><div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e7f2eb] text-[#1f6a4a]"><Sparkles size={18}/></span><div><p className="text-sm font-semibold">Tutor IA</p><p className="text-[11px] text-slate-400">Explicação passo a passo · 9º ano</p></div></div><div className="flex-1 space-y-3 overflow-y-auto py-2">{chat.map((m,i)=><div key={i} className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${m.role==="user"?"ml-auto bg-[#1f6a4a] text-white":"bg-slate-100 text-slate-700"}`}>{m.content}</div>)}{sending&&<div className="text-xs text-slate-400">O tutor está preparando uma resposta…</div>}</div><form onSubmit={sendMessage} className="mt-4 flex gap-2 border-t border-slate-100 pt-4"><input value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Ex.: explique equações do 2º grau..." className={field+" flex-1"} disabled={sending}/><button className={button} disabled={sending||!prompt.trim()} aria-label="Enviar mensagem"><Send size={16}/></button></form><p className="mt-2 text-[10px] text-slate-400">A conexão depende da configuração da chave Groq no servidor. Evite enviar dados pessoais.</p></div></>}

        {section==="settings"&&<><SectionHead title="Configurações e dados" desc="Faça cópias de segurança e gerencie os dados locais deste navegador."/><Panel title="Backup dos dados" description="Exporte seus registros ou importe um backup JSON criado por esta aplicação."><div className="flex flex-wrap gap-2"><button className={button} onClick={exportData}><Download size={15}/> Exportar backup</button><label className={secondary+" cursor-pointer"}><Upload size={15}/> Importar backup<input type="file" accept="application/json" className="hidden" onChange={e=>importData(e.target.files?.[0])}/></label></div></Panel><Panel title="Privacidade e armazenamento"><p className="text-sm leading-6 text-slate-600">Nesta versão, os registros ficam no armazenamento local do navegador deste dispositivo. Eles não são sincronizados entre MacBook e iPhone e podem ser apagados se os dados do navegador forem removidos. Faça backups regulares.</p><p className="mt-3 text-sm leading-6 text-slate-600">Autenticação e sincronização com Supabase ainda precisam ser configuradas antes de armazenar dados em nuvem.</p></Panel><Panel title="Rotina conhecida"><Routine/></Panel></>}

        <footer className="border-t border-slate-200 py-5 text-[10px] text-slate-400">Central de Estudos · Versão 1.0 · Dados locais neste dispositivo</footer>
      </div>
    </main>

    {notice&&<div role="status" className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-xl">{notice}</div>}
    {inputModal&&<div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/35 p-4" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(null);}}><div className="my-auto w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl md:p-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-base font-semibold text-slate-900">{modal==="task"?"Nova tarefa":modal==="subject"?"Novo conteúdo Bernoulli":modal==="opportunity"?"Nova oportunidade":modal==="grade"?"Registrar avaliação":"Registrar sessão de estudo"}</h2><button onClick={()=>setModal(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18}/></button></div>
      <form onSubmit={modal==="task"?saveTask:modal==="subject"?saveSubject:modal==="opportunity"?saveOpportunity:modal==="grade"?saveGrade:saveLog} className="grid gap-4 sm:grid-cols-2">
        {(modal==="task"||modal==="subject"||modal==="opportunity")&&<div className="sm:col-span-2"><Field label={modal==="task"?"Nome da tarefa":modal==="subject"?"Disciplina":"Nome da oportunidade"}><input required className={field} value={form.title??form.name??""} onChange={e=>setForm({...form,[modal==="task"?"title":"name"]:e.target.value})}/></Field></div>}
        {modal==="task"&&<><Field label="Data"><input type="date" className={field} value={form.date||TODAY()} onChange={e=>setForm({...form,date:e.target.value})}/></Field><Field label="Horário"><input type="time" className={field} value={form.time||""} onChange={e=>setForm({...form,time:e.target.value})}/></Field><Field label="Categoria"><select className={field} value={form.category||"Estudos"} onChange={e=>setForm({...form,category:e.target.value})}>{["Estudos","Escola","ISMART","Inglês","Vestibulinho","Pessoal"].map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Prioridade"><select className={field} value={form.priority||"Normal"} onChange={e=>setForm({...form,priority:e.target.value})}>{["Baixa","Normal","Alta"].map(x=><option key={x}>{x}</option>)}</select></Field></>}
        {modal==="subject"&&<><Field label="Unidade"><input className={field} value={form.unit||""} onChange={e=>setForm({...form,unit:e.target.value})}/></Field><Field label="Capítulo"><input className={field} value={form.chapter||""} onChange={e=>setForm({...form,chapter:e.target.value})}/></Field><Field label="Páginas"><input className={field} value={form.pages||""} onChange={e=>setForm({...form,pages:e.target.value})}/></Field><Field label="Situação"><select className={field} value={form.status||"Não iniciado"} onChange={e=>setForm({...form,status:e.target.value})}>{["Não iniciado","Em estudo","Precisa revisar","Concluído"].map(x=><option key={x}>{x}</option>)}</select></Field></>}
        {modal==="opportunity"&&<><Field label="Tipo"><select className={field} value={form.type||"Olimpíada"} onChange={e=>setForm({...form,type:e.target.value})}>{["Ensino médio","Olimpíada","Programa","Debate","Voluntariado","Outra"].map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Prioridade"><select className={field} value={form.priority||"Média"} onChange={e=>setForm({...form,priority:e.target.value})}>{["Máxima","Alta","Média","Baixa"].map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Prazo (se confirmado)"><input type="date" className={field} value={form.deadline||""} onChange={e=>setForm({...form,deadline:e.target.value})}/></Field><Field label="Status"><select className={field} value={form.status||"Monitorar"} onChange={e=>setForm({...form,status:e.target.value})}>{["Monitorar","Prevista","Inscrições abertas","Em andamento","Inscrito","Concluída","Encerrada","Não elegível"].map(x=><option key={x}>{x}</option>)}</select></Field><div className="sm:col-span-2"><Field label="Fonte oficial"><input type="url" className={field} placeholder="https://" value={form.source||""} onChange={e=>setForm({...form,source:e.target.value})}/></Field></div><div className="sm:col-span-2"><Field label="Elegibilidade e observações"><textarea className={field} rows={2} value={form.eligibility||""} onChange={e=>setForm({...form,eligibility:e.target.value})}/></Field></div></>}
        {modal==="grade"&&<><Field label="Disciplina"><input required className={field} value={form.subject||""} onChange={e=>setForm({...form,subject:e.target.value})}/></Field><Field label="Avaliação"><input required className={field} value={form.assessment||""} onChange={e=>setForm({...form,assessment:e.target.value})}/></Field><Field label="Nota obtida"><input required type="number" min="0" step="any" className={field} value={form.score||""} onChange={e=>setForm({...form,score:e.target.value})}/></Field><Field label="Nota máxima"><input required type="number" min="0.01" step="any" className={field} value={form.max||""} onChange={e=>setForm({...form,max:e.target.value})}/></Field><Field label="Peso (informativo)"><input type="number" min="0.01" step="any" className={field} value={form.weight||"1"} onChange={e=>setForm({...form,weight:e.target.value})}/></Field><Field label="Data"><input type="date" className={field} value={form.date||TODAY()} onChange={e=>setForm({...form,date:e.target.value})}/></Field></>}
        {modal==="log"&&<><Field label="Disciplina"><input required className={field} value={form.subject||""} onChange={e=>setForm({...form,subject:e.target.value})}/></Field><Field label="Assunto estudado"><input required className={field} value={form.topic||""} onChange={e=>setForm({...form,topic:e.target.value})}/></Field><Field label="Duração (minutos)"><input type="number" min="1" className={field} value={form.minutes||"30"} onChange={e=>setForm({...form,minutes:e.target.value})}/></Field><Field label="Domínio percebido (1 a 5)"><select className={field} value={form.confidence||"3"} onChange={e=>setForm({...form,confidence:e.target.value})}>{["1","2","3","4","5"].map(x=><option key={x} value={x}>{x}</option>)}</select></Field><Field label="Data"><input type="date" className={field} value={form.date||TODAY()} onChange={e=>setForm({...form,date:e.target.value})}/></Field></>}
        {(modal==="task"||modal==="subject"||modal==="opportunity"||modal==="log")&&<div className="sm:col-span-2"><Field label="Observações"><textarea rows={2} className={field} value={form.notes||""} onChange={e=>setForm({...form,notes:e.target.value})}/></Field></div>}
        <div className="sm:col-span-2 mt-1 flex justify-end gap-2"><button type="button" className={secondary} onClick={()=>setModal(null)}>Cancelar</button><button type="submit" className={button}>Salvar registro</button></div>
      </form></div></div>}
  </div>;
}

function Empty({text}:{text:string}) {return <div className="rounded-xl border border-dashed border-slate-200 px-4 py-10 text-center text-xs text-slate-400">{text}</div>;}
function SectionHead({title,desc,action}:{title:string;desc:string;action?:React.ReactNode}) {return <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{desc}</p></div>{action}</div>;}
function Metric({label,value}:{label:string;value:string}) {return <div className={card}><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p></div>;}
function Routine() {
  const rows=[["Segunda","07:00–12:35 Escola · 12:35–16:00 CCAA · 1h ISMART · corrida 30min"],["Terça","07:00–12:35 Escola · 1h ISMART · 17:00–17:45 Natação"],["Quarta","07:00–12:35 Escola · 12:35–16:00 CCAA · 1h ISMART · corrida 30min"],["Quinta","07:00–12:35 Escola · 1h ISMART · 17:00–17:45 Natação"],["Sexta","07:00–12:35 Escola · 1h ISMART · 15:30–16:50 Vôlei"],["Sábado","08:00–09:30 Vôlei · corrida 30min, preferencialmente à tarde"],["Todos os dias","Duolingo obrigatório · 30min para demandas escolares nos dias letivos"]];
  return <div className="space-y-2">{rows.map(([day,detail])=><div key={day} className="grid gap-1 rounded-xl bg-slate-50 px-3 py-3 sm:grid-cols-[100px_1fr]"><span className="text-xs font-semibold text-slate-700">{day}</span><span className="text-xs leading-5 text-slate-500">{detail}</span></div>)}<p className="text-[10px] leading-5 text-slate-400">Os horários flexíveis do ISMART e da corrida precisam respeitar refeições, deslocamentos e descanso. Esta tabela registra compromissos conhecidos, não um calendário calculado automaticamente.</p></div>;
}
