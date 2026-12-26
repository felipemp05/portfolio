"use client"

import { useState } from "react"
import type { ReactNode } from "react"
import Link from "next/link"
import "./laboratory.css"

type Lang = "es" | "en"
type Station = "world" | "routing" | "office"
type Biome = "woodland" | "cavern" | "summit"
type RequestKind = "leave" | "document" | "support"
type RequestStatus = "pending" | "review" | "done"
const copy = {
  es: {
    lab: "Laboratorio de proyectos", professional: "Perfil profesional", language: "English", note: "Bitácora  /  prototipos abiertos",
    title: "Ideas en práctica.", intro: "Me gusta convertir problemas en sistemas que se puedan explorar. Aquí puedes experimentar con tres ideas en desarrollo, desde mundos interactivos hasta herramientas para organizar el trabajo.",
    explore: "Explorar estaciones", cv: "Currículum", initials: "FM", desk: "Felipe Muñoz · Mesa de experimentación", select: "Elige una estación", live: "Demos interactivas", disclaimer: "Estas experiencias son ilustraciones independientes de mis proyectos. No conectan servicios externos, no consultan IA en tiempo real ni contienen datos de clientes.",
    footer: "Hecho para explorar, no solo para mirar.", exhibit: "ESTACIÓN", reset: "Reiniciar",
    world: { title: "Mundos en construcción", type: "Videojuego 2D", desc: "Prototipo en desarrollo en Godot. Diseño de niveles, habilidades y ritmo de exploración.", name: "Cartografía de un recorrido", instruction: "Elige un paisaje y recorre los tres hitos. Cada ruta propone un obstáculo distinto.", terrain: "Terreno", biomes: { woodland: "Bosque", cavern: "Caverna", summit: "Cumbre" }, start: "Inicio", checkpoint: "Prueba", exit: "Salida", back: "Retroceder", next: "Avanzar", stages: { woodland: ["Encuentra el sendero entre las raíces.", "Cruza el puente natural.", "Ruta de bosque completada."], cavern: ["Desciende al refugio mineral.", "Activa el paso entre los cristales.", "Ruta de caverna completada."], summit: ["Parte desde el refugio.", "Escala el paso rocoso.", "Cumbre alcanzada."] } },
    routing: { title: "Automatizar con criterio", type: "Asistente IA local · MVP", desc: "Arquitectura modular con un controlador de tareas, memoria local y proveedores opcionales.", name: "Simulador de decisiones", instruction: "Escoge una tarea. Verás cómo una regla decide si puede resolverse localmente o si requiere acceso externo autorizado.", task: "Tarea", tasks: ["Organizar un recordatorio", "Clasificar una nota local", "Consultar un dato actualizado"], local: "Local", external: "Requiere permiso", grant: "Simular autorización", revoke: "Simular denegación", input: "Entrada", rules: "Regla de selección", output: "Resultado de la simulación", reasons: ["Una regla determinista basta para guardar un recordatorio.", "El flujo local puede clasificar una nota sin compartirla.", "La consulta depende de información cambiante de una fuente externa."], destinations: ["Regla local", "Modelo local", "Conector externo"], results: ["Recordatorio preparado.", "Nota clasificada (ejemplo).", "Consulta no enviada. Esperando autorización."], allowed: "Ruta externa autorizada en la simulación. No se envió ninguna consulta.", denied: "Ruta externa bloqueada. No se envió ninguna consulta.", noNetwork: "Sin modelo ni conexión externa; no ejecuta acciones reales." },
    office: { title: "Organizar el trabajo", type: "Intranet web · Demo", desc: "Flujos corporativos para solicitudes, documentos y comunicación en una interfaz clara.", name: "Bandeja de solicitudes", instruction: "Filtra solicitudes ficticias o crea una nueva. Cambia de estado para ver el efecto en la bandeja.", filter: "Filtrar por estado", all: "Todas", status: { pending: "Pendiente", review: "En revisión", done: "Resuelta" }, kinds: { leave: "Permiso", document: "Constancia", support: "Soporte" }, labels: ["Solicitud de permiso", "Constancia laboral", "Acceso a recursos", "Consulta de documento"], newRequest: "Nueva solicitud de ejemplo", add: "Crear", advance: "Avanzar estado", finished: "Cerrada", empty: "No hay solicitudes con este filtro.", counter: "solicitudes", list: "Solicitudes de ejemplo", created: "Solicitud creada en esta sesión de demostración.", updated: "Estado actualizado en esta sesión de demostración." }
  },
  en: {
    lab: "Project laboratory", professional: "Professional profile", language: "Español", note: "Field notes  /  open prototypes",
    title: "Ideas in practice.", intro: "I enjoy turning problems into systems you can explore. Experiment with three ideas in development, from interactive worlds to tools that organize work.",
    explore: "Explore stations", cv: "Résumé", initials: "FM", desk: "Felipe Muñoz · Workbench", select: "Choose a station", live: "Interactive demos", disclaimer: "These experiences are independent illustrations of my projects. They do not connect to external services, query live AI or contain client data.",
    footer: "Made to explore, not just to look at.", exhibit: "STATION", reset: "Reset",
    world: { title: "Worlds in progress", type: "2D game", desc: "A Godot prototype in development. Level design, abilities and exploration pacing.", name: "Mapping a journey", instruction: "Choose a landscape and visit its three landmarks. Each route offers a different obstacle.", terrain: "Terrain", biomes: { woodland: "Woodland", cavern: "Cavern", summit: "Summit" }, start: "Start", checkpoint: "Trial", exit: "Exit", back: "Go back", next: "Move forward", stages: { woodland: ["Find the trail through the roots.", "Cross the natural bridge.", "Woodland route complete."], cavern: ["Descend to the mineral shelter.", "Unlock the passage among the crystals.", "Cavern route complete."], summit: ["Set out from the shelter.", "Climb the rocky pass.", "Summit reached."] } },
    routing: { title: "Automation with judgment", type: "Local AI assistant · MVP", desc: "Modular architecture with task orchestration, local memory and optional providers.", name: "Decision simulator", instruction: "Choose a task to see how a rule decides whether it can be handled locally or requires authorized external access.", task: "Task", tasks: ["Organize a reminder", "Classify a local note", "Look up current information"], local: "Local", external: "Permission required", grant: "Simulate approval", revoke: "Simulate denial", input: "Input", rules: "Routing rule", output: "Simulation result", reasons: ["A deterministic rule is enough to prepare a reminder.", "The local workflow can classify a note without sharing it.", "The query depends on changing information from an outside source."], destinations: ["Local rule", "Local model", "External connector"], results: ["Reminder prepared.", "Note classified (example).", "Query not sent. Awaiting permission."], allowed: "External route approved in the simulation. No query was sent.", denied: "External route blocked. No query was sent.", noNetwork: "No model or external connection; no real actions are performed." },
    office: { title: "Organizing work", type: "Web intranet · Demo", desc: "Internal workflows for requests, documents and communication in a clear interface.", name: "Request inbox", instruction: "Filter fictional requests or create a new one. Change its status to see the effect on the inbox.", filter: "Filter by status", all: "All", status: { pending: "Pending", review: "In review", done: "Resolved" }, kinds: { leave: "Leave", document: "Certificate", support: "Support" }, labels: ["Leave request", "Employment certificate", "Resource access", "Document question"], newRequest: "New example request", add: "Create", advance: "Advance status", finished: "Closed", empty: "No requests match this filter.", counter: "requests", list: "Example requests", created: "Request created in this demonstration session.", updated: "Status updated in this demonstration session." }
  },
} as const

const STATIONS: Station[] = ["world", "routing", "office"]
const BIOMES: Biome[] = ["woodland", "cavern", "summit"]
const POINTS: Record<Biome, [number, number][]> = {
  woodland: [[82, 228], [298, 173], [520, 125]],
  cavern: [[82, 125], [298, 224], [520, 162]],
  summit: [[82, 240], [298, 140], [520, 70]],
}

function Crest({ station }: { station: Station }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
    {station === "world" ? <><path d="M4 36 18 13l9 13 7-10 10 20H4Z"/><path d="m11 25 7 5 6-7M29 22l5 5 4-5"/><circle cx="35" cy="9" r="4"/></> :
      station === "routing" ? <><path d="M24 4v12m0 16v12M4 24h12m16 0h12M24 16l8 8-8 8-8-8Z"/><circle cx="24" cy="4" r="2"/><circle cx="44" cy="24" r="2"/><circle cx="4" cy="24" r="2"/><circle cx="24" cy="44" r="2"/></> :
      <><rect x="8" y="8" width="32" height="32" rx="2"/><path d="M8 17h32M17 17v23M22 24h12m-12 6h12m-12 6h8"/><path d="m12 12 2 2 4-4"/></>}
  </svg>
}
function CompassArt() {
  return <svg className="fl-compass-art" viewBox="0 0 450 320" role="presentation" aria-hidden="true">
    <defs><pattern id="fl-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" stroke="#557879" strokeOpacity=".18" fill="none"/></pattern></defs>
    <rect x="8" y="8" width="434" height="304" rx="5" fill="#122934" stroke="#537477"/><rect x="20" y="20" width="410" height="280" fill="url(#fl-grid)" />
    <g stroke="#698c8d" fill="none"><circle cx="225" cy="160" r="111" strokeDasharray="3 6"/><circle cx="225" cy="160" r="90"/><circle cx="225" cy="160" r="66" strokeDasharray="2 8"/><path d="M225 35v250M100 160h250M137 72l176 176M137 248 313 72" opacity=".35"/><path d="M36 54V36h18m342 0h18v18M36 266v18h18m342 0h18v-18"/></g>
    <g fill="#d6b47c"><circle cx="225" cy="49" r="3"/><circle cx="336" cy="160" r="3"/><circle cx="225" cy="271" r="3"/><circle cx="114" cy="160" r="3"/></g>
    <g stroke="#8bb5b1" strokeWidth="1.5" fill="#1e3a43"><path d="M225 67 276 131 225 253 174 131Z"/><path d="m225 67 12 93-12 93-12-93Z" fill="#d6b47c"/><path d="m225 160 79-29-28 0m-51 29-79-29 28 0"/><circle cx="225" cy="160" r="9" fill="#0d1c25"/></g>
    <g stroke="#d6b47c" fill="#142b35"><path d="M56 110h65l29 24M394 215h-65l-29-24" strokeDasharray="5 4"/><circle cx="150" cy="134" r="3" fill="#d6b47c"/><circle cx="300" cy="191" r="3" fill="#d6b47c"/><rect x="36" y="72" width="90" height="38" rx="2"/><rect x="324" y="215" width="90" height="38" rx="2"/></g>
    <g fontFamily="monospace" fontSize="10" letterSpacing="1" fill="#e4d5b5"><text x="45" y="86">01 / 02 / 03</text><text x="45" y="100" fill="#8bb5b1">F.M. / LAB</text><text x="333" y="230">3 STATIONS</text><text x="333" y="244" fill="#8bb5b1">/ FIELD LOG</text><text x="215" y="31">N</text><text x="215" y="296">S</text><text x="345" y="164">E</text><text x="96" y="164">W</text></g>
  </svg>
}

function TerrainArt({ biome, step }: { biome: Biome; step: number }) {
  const coords = POINTS[biome]
  const palette = { woodland: ["#1a3938", "#42685a", "#779a6e"], cavern: ["#182c3a", "#354d63", "#638c9c"], summit: ["#243643", "#526873", "#a1b0ac"] }[biome]
  const [x,y] = coords[step]
  return <svg className="fl-terrain" viewBox="0 0 600 310" aria-hidden="true">
    <defs><pattern id="fl-mapline" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#cadbc9" opacity=".10"/></pattern></defs>
    <rect width="600" height="310" fill={palette[0]}/><rect width="600" height="310" fill="url(#fl-mapline)"/>
    {biome === "woodland" ? <>
      <path d="M0 156 92 90 164 141 243 56 328 133 411 62 600 126V310H0Z" fill={palette[1]}/>
      <path d="M0 275 80 220 143 228 216 186 298 168 364 194 440 121 521 115 600 145V310H0Z" fill={palette[2]}/>
      {[32,144,201,354,412,560].map((v,i)=><g key={v} transform={`translate(${v} ${i%2?80:110})`} fill="#1d4642"><path d="M0 0-25 63h15l-22 47h64L10 63h15Z"/><rect x="-4" y="106" width="8" height="45"/></g>)}
      <path d="M205 184Q298 133 379 193" stroke="#704f36" strokeWidth="12" fill="none"/><path d="M205 178Q298 127 379 187" stroke="#d6b47c" strokeWidth="4" strokeDasharray="7 4" fill="none"/>
    </> : biome === "cavern" ? <>
      <path d="M0 0h600v82l-65-27-50 80-55-54-57 41-64-88-63 83-81-50-45 37L0 66Z" fill={palette[1]}/>
      <path d="M0 135 85 119l69 21 87 70 57 10 94-25 125-43 83 21v137H0Z" fill={palette[2]}/>
      {[140,207,370,455,565].map((v,i)=><g key={v} transform={`translate(${v} ${i%2?196:229})`}><path d="M-12 0-15-40 0-61 10-42 22-28 13 0Z" fill="#85babb" stroke="#e0d5a5"/><path d="M0-61 2-7 10-42" fill="#387e89"/></g>)}
    </> : <>
      <path d="M0 210 118 72 180 145 298 29 371 99 474 12 600 152V310H0Z" fill={palette[1]}/>
      <path d="M0 270 80 236 150 214 202 176 298 134 337 160 412 75 520 67 600 110V310H0Z" fill={palette[2]}/><path d="m474 12-62 63 62-29 45 26Z" fill="#dddcc9"/><path d="m298 29-64 65 66-35 38 32Z" fill="#dddcc9"/>
    </>}
    <path d={`M ${coords[0].join(" ")} L ${coords[1].join(" ")} L ${coords[2].join(" ")}`} stroke="#0d1c25" strokeWidth="7" opacity=".55" fill="none" strokeLinejoin="round"/>
    <path d={`M ${coords[0].join(" ")} L ${coords[1].join(" ")} L ${coords[2].join(" ")}`} stroke="#f0d79e" strokeWidth="2.5" strokeDasharray="7 6" fill="none" strokeLinejoin="round"/>
    {coords.map(([px,py],i)=><g key={i}><circle cx={px} cy={py} r="11" fill={i<=step?"#d6b47c":"#213b45"} stroke="#f1deb4" strokeWidth="2"/><text x={px} y={py+4} fill={i<=step?"#0d1c25":"#f1deb4"} fontFamily="monospace" textAnchor="middle" fontSize="11">{i+1}</text></g>)}
    <g className="fl-marker" style={{transform:`translate(${x}px, ${y-27}px)`}}><path d="M0 13-10-3Q-14-15 0-15T10-3Z" fill="#f2dca8" stroke="#0d1c25" strokeWidth="2"/><circle cy="-5" r="4" fill="#0d1c25"/></g>
    <path d="M18 25V12h13m538 0h13v13M18 285v13h13m538 0h13v-13" fill="none" stroke="#d6b47c" opacity=".8"/>
  </svg>
}
function World({lang}: {lang:Lang}) {
  const t=copy[lang].world
  const [biome,setBiome]=useState<Biome>("woodland")
  const [step,setStep]=useState(0)
  return <>
    <div className="fl-tool-row"><span className="fl-meta">{t.terrain}</span><div className="fl-switches" aria-label={t.terrain}>{BIOMES.map(b=><button key={b} type="button" aria-pressed={biome===b} onClick={()=>{setBiome(b);setStep(0)}}>{t.biomes[b]}</button>)}</div></div>
    <TerrainArt biome={biome} step={step}/>
    <div className="fl-route-labels">{[t.start,t.checkpoint,t.exit].map((label,i)=><div key={label} className={i<=step?"fl-reached":""}><span>{'0'+(i+1)}</span>{label}</div>)}</div>
    <div className="fl-operation"><p role="status">{t.stages[biome][step]}</p><div className="fl-switches"><button type="button" disabled={step===0} onClick={()=>setStep(v=>v-1)}>← {t.back}</button><button type="button" disabled={step===2} onClick={()=>setStep(v=>v+1)}>{t.next} →</button></div></div>
  </>
}
function Routing({lang}:{lang:Lang}) {
  const t=copy[lang].routing
  const [task,setTask]=useState(0)
  const [permission,setPermission]=useState<"waiting"|"allowed"|"denied">("waiting")
  const result=task!==2?t.results[task]:permission==="allowed"?t.allowed:permission==="denied"?t.denied:t.results[2]
  return <>
    <div className="fl-tool-row"><label className="fl-meta" htmlFor="fl-task">{t.task}</label><select id="fl-task" value={task} onChange={e=>{setTask(Number(e.target.value));setPermission("waiting")}}>{t.tasks.map((v,i)=><option key={v} value={i}>{v}</option>)}</select></div>
    <div className="fl-routing">
      <div className="fl-route-node"><span className="fl-meta">01 · {t.input}</span><strong>{t.tasks[task]}</strong></div>
      <div className="fl-wire" aria-hidden="true">↓</div>
      <div className="fl-route-node fl-router"><span className="fl-meta">02 · {t.rules}</span><strong>{t.reasons[task]}</strong></div>
      <div className="fl-branch-wires" aria-hidden="true"><i/><i/><i/></div>
      <div className="fl-branches">{t.destinations.map((v,i)=><div key={v} className={task===i?"fl-route-node fl-chosen":"fl-route-node"}><span aria-hidden="true">{task===i?"●":"○"}</span><strong>{v}</strong>{task===i&&<span className="fl-small">{i===2?t.external:t.local}</span>}</div>)}</div>
    </div>
    {task===2&&<div className="fl-switches fl-permission"><button type="button" aria-pressed={permission==="allowed"} onClick={()=>setPermission("allowed")}>{t.grant}</button><button type="button" aria-pressed={permission==="denied"} onClick={()=>setPermission("denied")}>{t.revoke}</button></div>}
    <div className="fl-result" role="status"><span className="fl-meta">{t.output}</span><p>{result}</p><small>{t.noNetwork}</small></div>
  </>
}
type DemoRequest={id:number;kind:RequestKind;status:RequestStatus;label?:number}
const SAMPLE:DemoRequest[]=[{id:1,kind:"leave",status:"pending",label:0},{id:2,kind:"document",status:"review",label:1},{id:3,kind:"support",status:"pending",label:2},{id:4,kind:"document",status:"done",label:3}]
function Office({lang}:{lang:Lang}) {
  const t=copy[lang].office
  const [requests,setRequests]=useState(SAMPLE)
  const [filter,setFilter]=useState<"all"|RequestStatus>("all")
  const [kind,setKind]=useState<RequestKind>("leave")
  const [message,setMessage]=useState("")
  const filtered=requests.filter(r=>filter==="all"||r.status===filter)
  return <>
    <div className="fl-tool-row"><label className="fl-meta" htmlFor="fl-filter">{t.filter}</label><select id="fl-filter" value={filter} onChange={e=>setFilter(e.target.value as typeof filter)}><option value="all">{t.all}</option>{(Object.keys(t.status) as RequestStatus[]).map(k=><option key={k} value={k}>{t.status[k]}</option>)}</select></div>
    <div className="fl-work-metrics">{(Object.keys(t.status) as RequestStatus[]).map(k=><div key={k}><b>{requests.filter(r=>r.status===k).length}</b><span>{t.status[k]}</span></div>)}</div>
    <ul className="fl-ticket-list" aria-label={t.list}>{filtered.map(r=><li key={r.id}><span className="fl-id">#{String(r.id).padStart(2,"0")}</span><div className="fl-ticket-name"><strong>{r.label!==undefined?t.labels[r.label]:t.kinds[r.kind]}</strong><span className={"fl-status fl-"+r.status}>{t.status[r.status]}</span></div><button type="button" disabled={r.status==="done"} aria-label={`#${r.id} · ${r.status==="done"?t.finished:t.advance}`} onClick={()=>{setRequests(v=>v.map(row=>row.id===r.id?{...row,status:row.status==="pending"?"review":"done"}:row));setMessage(t.updated)}}>{r.status==="done"?t.finished:t.advance+" →"}</button></li>)}</ul>
    {!filtered.length&&<p className="fl-empty">{t.empty}</p>}
    <form className="fl-add" onSubmit={e=>{e.preventDefault();setRequests(v=>[...v,{id:v.length+1,kind,status:"pending"}]);setFilter("all");setMessage(t.created)}}><label htmlFor="fl-kind">{t.newRequest}</label><div><select id="fl-kind" value={kind} onChange={e=>setKind(e.target.value as RequestKind)}>{(Object.keys(t.kinds) as RequestKind[]).map(k=><option key={k} value={k}>{t.kinds[k]}</option>)}</select><button type="submit">{t.add} +</button></div></form>
    <p className="fl-small" role="status">{filtered.length} {t.counter}. {message}</p>
  </>
}

export default function Laboratory({ lang }: {lang:Lang}) {
  const t=copy[lang]
  const [station,setStation]=useState<Station>("world")
  const [reset,setReset]=useState(0)
  const selected=t[station]
  const number=STATIONS.indexOf(station)+1
  const demo:ReactNode=station==="world"?<World key={reset} lang={lang}/>:station==="routing"?<Routing key={reset} lang={lang}/>:<Office key={reset} lang={lang}/>
  return <main className="fl-lab" lang={lang}>
    <div className="fl-shell">
      <nav className="fl-nav" aria-label={lang==="es"?"Navegación del laboratorio":"Laboratory navigation"}>
        <Link href={lang==="es"?"/":"/en"} className="fl-wordmark"><span>{t.initials}</span><span>Felipe Muñoz</span></Link>
        <div><Link href={lang==="es"?"/":"/en"}>← {t.professional}</Link><Link href={lang==="es"?"/en/lab":"/lab"}>{t.language}</Link></div>
      </nav>
      <header className="fl-hero">
        <div><p className="fl-meta fl-eyebrow"><span/> {t.note}</p><h1>{t.title}</h1><p className="fl-intro">{t.intro}</p><div className="fl-hero-actions"><a href="#fl-workbench" className="fl-primary">{t.explore} ↓</a><a href={lang==="es"?"/cv-publico.pdf":"/resume-public.pdf"} download>{t.cv} ↗</a></div></div>
        <figure className="fl-instrument"><CompassArt/><figcaption><span>{t.desk}</span><span>01—03</span></figcaption></figure>
      </header>
      <section className="fl-workbench" id="fl-workbench" aria-labelledby="fl-select">
        <div className="fl-section-heading"><h2 id="fl-select">{t.select}</h2><span className="fl-live"><i/> {t.live}</span></div>
        <div className="fl-console">
          <div className="fl-selectors" aria-label={t.select}>{STATIONS.map((s,i)=><button key={s} type="button" className={s===station?"fl-station fl-active":"fl-station"} aria-pressed={station===s} onClick={()=>{setStation(s);setReset(0)}}><span className="fl-station-index">0{i+1}</span><span className="fl-station-icon"><Crest station={s}/></span><span><strong>{t[s].title}</strong><small>{t[s].type}</small></span><span className="fl-station-arrow" aria-hidden="true">↗</span></button>)}</div>
          <article className="fl-panel" key={station} aria-labelledby="fl-demo-title">
            <div className="fl-panel-heading"><span className="fl-meta">{t.exhibit} / 0{number}</span><button type="button" className="fl-reset" onClick={()=>setReset(v=>v+1)}>↺ {t.reset}</button></div>
            <h3 id="fl-demo-title">{selected.name}</h3><p className="fl-panel-context">{selected.desc}</p><p>{selected.instruction}</p>
            <div className="fl-demo">{demo}</div>
          </article>
        </div>
      </section>
      <footer className="fl-footer"><div><strong>{t.footer}</strong><p>{t.disclaimer}</p></div><a href="https://github.com/felipemp05" target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
    </div>
  </main>
}
