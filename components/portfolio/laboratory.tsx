"use client"

import { useState } from "react"
import type { ChangeEvent, KeyboardEvent } from "react"
import IncidentDesk from "./incident-desk"
import WebGallery from "./web-gallery"
import Link from "next/link"
import { Activity, ArrowDown, ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BookOpen, Box, Check, CircleDot, Cpu, Database, FileCode, HardDrive, Headphones, LockKeyhole, MemoryStick, RotateCcw, ShieldCheck, Workflow } from "lucide-react"
import { advanceRequest, assistantFlow, healthStatus, moveJourney, parseHealthReport, SAMPLE_REPORTS, START, TERRAIN, WORKFLOW_START } from "@/lib/lab-r02.mjs"
import type { HealthReport } from "@/lib/lab-r02.mjs"
import "./laboratory.css"

type Lang = "es" | "en"

const copy = {
  es: {
    back:"Perfil profesional", language:"English", nav:"Laboratorio", cv:"Ver CV", eyebrow:"PROYECTOS · HERRAMIENTAS · EXPERIMENTOS",
    titleA:"No solo escribo código.",titleB:"Construyo cosas.", intro:"Me gusta resolver problemas que se pueden probar. Este es mi taller de software: herramientas de soporte, juegos y experimentos de automatización que puedes explorar sin conocer mi código.",
    try:"Resolver una incidencia", explore:"Explorar proyectos", note:"01 / PROYECTO DESTACADO", installed:"Sin instalación de agente", local:"Sin conexión externa",
    monitor:{title:"PC Health", tagline:"En un vistazo, descubre qué está ocupando los recursos de tu equipo.", desc:"Una utilidad de diagnóstico de solo lectura, basada en las tareas de soporte TI que realizo. Toma una muestra de CPU, memoria y disco, muestra el informe y termina.",
      labels:["CPU","Memoria","Disco del sistema"], status:{fine:"Normal",watch:"Atención",high:"Uso alto"}, examples:["Sin saturación","Memoria alta","Disco lleno"], example:"SIMULACIÓN · DATOS DE EJEMPLO", loaded:"INFORME LOCAL · SOLO EN MEMORIA", sample:"Ver ejemplo", report:"Importar informe JSON", error:"El archivo no es un informe válido de PC Health (máximo 8 KB).", loadOK:"Informe leído en este navegador.", summary:"Lectura orientativa; no es un diagnóstico completo.",
      healthy:"Los recursos están en un rango moderado en esta muestra.", memory:"La memoria está cerca del límite. Revisa de forma manual qué aplicaciones necesitas abiertas.", disk:"El disco está casi lleno. Revisa el espacio disponible antes de instalar actualizaciones.", cpu:"La CPU muestra uso elevado en esta muestra. Comprueba si se trata de una tarea puntual.", caution:"Algún recurso merece atención. Vuelve a medir si notas lentitud.",
      download:"Descargar PC Health (.py)", docs:"Instrucciones de uso", privacy:"Sin telemetría, contraseñas, procesos en segundo plano ni cambios en el equipo.", support:"Windows / Linux · Python 3.10+ · código fuente legible", command:"Una ejecución. Un informe. Nada más.", loadDesc:"Genera el archivo con --json y selecciona el informe. No sale de tu navegador."},
    projects:"Más cosas que he construido", projectsDesc:"Cada proyecto muestra el problema, la decisión técnica y una pequeña demostración que funciona aquí mismo. Las pruebas web son independientes y no incluyen datos de clientes.",
    game:{tag:"03 / ZONA GAMER · GODOT",title:"Mi aventura original en pixel art", desc:"Estoy desarrollando un videojuego 2D original para Android, con una campaña de 25 niveles, habilidades elementales, criaturas y exploración. Trabajo en la progresión, interfaces y sistemas de movimiento. Nombre por anunciar.", demo:"MINI RETO · ABRE EL CAMINO", instructions:"Recoge la chispa amarilla, abre la puerta y llega al faro. Usa las flechas del teclado o los controles.", key:"Chispa", gate:"Puerta", steps:"Pasos", missing:"Busca la chispa", unlock:"Abre la puerta", exit:"Llega al faro", win:"¡Camino abierto!", reset:"Reiniciar", player:"Personaje", ready:"Recoge la chispa para abrir la puerta.", controls:["Arriba","Izquierda","Abajo","Derecha"], detail:"Mecánica ilustrativa creada para este portfolio; no es el juego completo."},
    assistant:{tag:"04 / PYTHON · IA LOCAL",title:"Mi asistente personal, con control local",desc:"Estoy desarrollando un asistente modular para organizar mi día, convertir solicitudes de trabajo en planes y elegir entre reglas, modelos locales o servicios externos. Su controlador prioriza lo local, controla el presupuesto y exige permiso antes de salir del equipo.",
      proof:"MVP · 29 pruebas automatizadas",modules:["Agenda y rutinas","Planes de trabajo","Permisos y costo","Voz opcional"],demo:"EXPLORA EL ASISTENTE · SIMULACIÓN",task:"Elige una función", input:"Entrada de ejemplo", controller:"Controlador (harness)", output:"Plan propuesto", local:"Local primero", costs:"0 tokens de pago usados en esta demo",
      scenarios:{routine:{name:"Rutina y agenda",sample:"Mañana, recuérdame la reunión de las 9 y revisar mis tareas.",proposed:["Preparar un recordatorio para las 09:00.","Agrupar las tareas del día.","Presentar la rutina para revisión."]},slack:{name:"Solicitud de Slack → plan",sample:"Ejemplo ficticio: ajustar el formulario de solicitudes antes del viernes.",proposed:["Aclarar el alcance y criterios de aceptación.","Dividir en implementación, pruebas y revisión.","Preparar un plan para aprobación, sin publicar en Slack."]},external:{name:"Consulta actualizada",sample:"Consultar una noticia tecnológica de hoy.",proposed:["Solicitar permiso para acceder a fuentes externas.","Comprobar el límite de presupuesto.","Preparar una consulta; no ejecutar ninguna llamada."]},voice:{name:"Voz (dictado simulado)",sample:"Transcripción de ejemplo: anota revisar el servidor mañana.",proposed:["Interpretar el texto simulado.","Proponer una tarea de agenda.","Pedir revisión antes de guardar."]}},
      paths:{rule:"Regla local · sin IA",local:"Modelo local · simulado",authorized:"Conector externo · autorizado en demo",blocked:"Conector externo · bloqueado"},reasons:{rule:"Una regla basta: no necesita un modelo ni tokens.",local:"Puede preparar un borrador local sin compartir información.",authorized:"Permiso simulado; el presupuesto se comprobaría antes de cualquier consulta externa.",blocked:"La consulta depende de una fuente externa. Requiere permiso."},
      prepare:"Preparar borrador de ejemplo",allow:"Simular permiso",revoke:"Retirar permiso",reset:"Restablecer",ready:"Puedes preparar este borrador sin ejecutar acciones reales.",prepared:"Borrador preparado en el navegador. No se guardó ni envió a ningún servicio.",blocked:"Falta autorización. No se realizó ninguna consulta.",detail:"Concepto y MVP en desarrollo. Esta demo no usa un modelo, micrófono, calendario real, Slack ni conectores activos. Las integraciones y la voz real están pendientes de configuración."},
    office:{tag:"05 / FRONTEND · SISTEMAS WEB",title:"Sitios web para diferentes necesidades", desc:"Una selección de trabajos y demostraciones web que puedes visitar. Cada proyecto aborda una necesidad distinta, desde la presentación de servicios hasta un flujo de recogidas.", workflow:"Ejercicio de seguimiento de solicitudes", workflowDesc:"Un ejemplo interactivo e independiente de los sitios enlazados: cambia el estado de cada propuesta y observa cómo queda registrada.", demo:"BANDEJA DE SOLICITUDES · DATOS FICTICIOS", names:{access:"Acceso a recursos",document:"Solicitud de documento",permission:"Permiso laboral"}, status:{pending:"Pendiente",review:"En revisión",done:"Resuelta"}, advance:"Procesar", closed:"Cerrada", reset:"Restablecer", details:"Una transición visible; sin usuarios reales ni autenticación de producción."},
    footer:"Las ideas se entienden mejor cuando puedes probarlas.", footerDesc:"Explora mi experiencia, formación y tecnologías en el perfil profesional.",
  },
  en: {
    back:"Professional profile", language:"Español", nav:"Laboratory", cv:"View résumé", eyebrow:"PROJECTS · TOOLS · EXPERIMENTS",
    titleA:"More than writing code.",titleB:"I build things.", intro:"I enjoy solving problems you can test. This is my software workshop: IT support tools, games, and automation experiments you can explore without reading my code.",
    try:"Resolve an incident", explore:"Explore projects", note:"01 / FEATURED PROJECT", installed:"No agent installation", local:"No external connection",
    monitor:{title:"PC Health", tagline:"See at a glance what is using your computer’s resources.", desc:"A read-only diagnostic utility inspired by my IT support work. It takes one CPU, memory, and disk sample, displays the report, and exits.",
      labels:["CPU","Memory","System disk"], status:{fine:"Normal",watch:"Watch",high:"High usage"}, examples:["Normal load","High memory","Full disk"], example:"SIMULATION · SAMPLE DATA", loaded:"LOCAL REPORT · MEMORY ONLY", sample:"View example", report:"Import JSON report", error:"This is not a valid PC Health report (8 KB maximum).", loadOK:"Report read in this browser.", summary:"Indicative resource reading; not a full diagnosis.",
      healthy:"Resources show moderate use in this sample.", memory:"Memory is close to its limit. Manually review which applications you need open.", disk:"Disk is almost full. Check available space before installing updates.", cpu:"CPU is elevated in this sample. Check whether a one-off task is running.", caution:"One resource merits attention. Measure again if you notice slowdowns.",
      download:"Download PC Health (.py)", docs:"Usage instructions", privacy:"No telemetry, passwords, background processes, or system changes.", support:"Windows / Linux · Python 3.10+ · readable source code", command:"One run. One report. Nothing else.", loadDesc:"Generate the file with --json and choose it here. It stays in your browser."},
    projects:"More things I’ve built", projectsDesc:"Each project presents the problem, a technical decision, and a small working demo. Web demos are independent and contain no client data.",
    game:{tag:"03 / GAMER ZONE · GODOT",title:"My original pixel art adventure", desc:"I am developing an original 2D Android game with a 25-level campaign, elemental abilities, creatures and exploration. I work on progression, interfaces and movement systems. Title to be announced.", demo:"MINI CHALLENGE · OPEN THE PATH", instructions:"Collect the yellow spark, open the gate and reach the beacon. Use the arrow keys or controls.", key:"Spark", gate:"Gate", steps:"Steps", missing:"Find the spark", unlock:"Open the gate", exit:"Reach the beacon", win:"Path opened!", reset:"Reset", player:"Character", ready:"Collect the spark to open the gate.", controls:["Up","Left","Down","Right"], detail:"Illustrative mechanic built for this portfolio; not the full game."},
    assistant:{tag:"04 / PYTHON · LOCAL AI",title:"My personal assistant, with local control",desc:"I am developing a modular assistant to organize my day, turn work requests into plans, and choose between rules, local models, or external services. Its controller prioritizes local processing, manages budget, and requires permission before leaving the device.",
      proof:"MVP · 29 automated tests",modules:["Calendar and routines","Work planning","Permissions and cost","Optional voice"],demo:"EXPLORE THE ASSISTANT · SIMULATION",task:"Choose a function",input:"Example input",controller:"Controller (harness)",output:"Proposed plan",local:"Local first",costs:"0 paid tokens used in this demo",
      scenarios:{routine:{name:"Routine and calendar",sample:"Tomorrow, remind me of my 9 am meeting and to review my tasks.",proposed:["Prepare a reminder for 09:00.","Group the day's tasks.","Present the routine for review."]},slack:{name:"Slack request → plan",sample:"Fictional example: update the request form by Friday.",proposed:["Clarify scope and acceptance criteria.","Separate implementation, testing, and review.","Prepare a plan for approval without posting to Slack."]},external:{name:"Current information request",sample:"Look up today's technology news.",proposed:["Ask for external-source permission.","Check the budget limit.","Prepare a query; execute no external call."]},voice:{name:"Voice (simulated dictation)",sample:"Example transcript: add a task to check the server tomorrow.",proposed:["Interpret the simulated text.","Propose a calendar task.","Request review before saving."]}},
      paths:{rule:"Local rule · no AI",local:"Local model · simulated",authorized:"External connector · demo authorized",blocked:"External connector · blocked"},reasons:{rule:"A rule is sufficient: no model or tokens needed.",local:"A local draft can be prepared without sharing information.",authorized:"Simulated permission; the budget would be checked before any external query.",blocked:"The query depends on an external source. Permission is required."},
      prepare:"Prepare example draft",allow:"Simulate permission",revoke:"Revoke permission",reset:"Reset",ready:"You can prepare this draft without performing real actions.",prepared:"Draft prepared in the browser. Nothing was saved or sent to any service.",blocked:"Permission is missing. No query was made.",detail:"Concept and MVP in development. This demo does not use a model, microphone, real calendar, Slack or active connectors. Real integrations and voice still require configuration."},
    office:{tag:"05 / FRONTEND · WEB SYSTEMS",title:"Websites for different needs", desc:"A selection of web projects and demonstrations you can visit. Each addresses a different goal, from presenting services to a pickup request workflow.", workflow:"Request tracking exercise", workflowDesc:"An interactive example independent of the linked sites: change the status of each request and see how it is tracked.", demo:"REQUEST INBOX · FICTIONAL DATA", names:{access:"Resource access",document:"Document request",permission:"Leave request"}, status:{pending:"Pending",review:"In review",done:"Resolved"}, advance:"Process", closed:"Closed", reset:"Reset", details:"A visible state transition; no real users or production authentication."},
    footer:"Ideas make more sense when you can try them.", footerDesc:"Explore my experience, education and technologies in the professional profile.",
  }
} as const

function Monitor({lang}:{lang:Lang}) {
  const t=copy[lang], m=t.monitor
  const [sample,setSample]=useState(0)
  const [report,setReport]=useState<HealthReport>(SAMPLE_REPORTS[0])
  const [real,setReal]=useState(false)
  const [message,setMessage]=useState("")
  const [error,setError]=useState(false)
  const metrics=[report.cpuPercent,report.memoryPercent,report.diskPercent]
  const icons=[Cpu,MemoryStick,HardDrive]
  const hint=report.diskPercent>=90?m.disk:report.memoryPercent>=90?m.memory:report.cpuPercent>=90?m.cpu:metrics.some(n=>n>=75)?m.caution:m.healthy
  const choose=(index:number)=>{setSample(index);setReport(SAMPLE_REPORTS[index]);setReal(false);setError(false);setMessage("")}
  async function importReport(e:ChangeEvent<HTMLInputElement>) {
    const file=e.target.files?.[0]
    e.target.value=""
    if(!file)return
    const parsed=file.size<=8192?parseHealthReport(await file.text().catch(()=> "")):null
    if(!parsed){setError(true);setMessage(m.error);return}
    setReport(parsed);setReal(true);setError(false);setMessage(m.loadOK)
  }
  return <section id="pc-health" className="lab-feature" aria-labelledby="monitor-title">
    <div className="lab-feature-copy">
      <div className="lab-kicker"><span className="lab-dot"/>{t.note}</div>
      <h2 id="monitor-title">{m.title}<span className="lab-version">v0.1</span></h2>
      <p className="lab-lede">{m.tagline}</p><p className="lab-body">{m.desc}</p>
      <div className="lab-command"><FileCode size={18}/><span>{m.command}</span></div>
      <div className="lab-feature-actions"><a className="lab-btn lab-btn-dark" href="/tools/pc-health.py" download><ArrowDownToLine size={18}/>{m.download}</a><a href="/tools/pc-health-README.txt" className="lab-textlink" download>{m.docs}<ArrowUpRight size={15}/></a></div>
      <small>{m.support}</small>
      <p className="lab-privacy"><ShieldCheck size={19}/>{m.privacy}</p>
    </div>
    <div className="lab-monitor">
      <div className="lab-monitor-head"><div><Activity size={21}/><strong>PC Health</strong></div><span>LOCAL / 0.1</span></div>
      <p className="lab-monitor-label"><span/>{real?m.loaded:m.example}</p>
      <div className="lab-metrics">{metrics.map((value,i)=>{const Icon=icons[i];const status=healthStatus(value);return <div className="lab-metric" key={i}><div className="lab-metric-top"><Icon size={18}/><span>{m.labels[i]}</span><span className={"lab-indicator "+status}>{m.status[status]}</span></div><div className="lab-metric-value">{Number.isInteger(value)?value:value.toFixed(1)}<span>%</span></div><div className="lab-meter" role="meter" aria-label={m.labels[i]} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><i className={status} style={{width:value+"%"}}/></div></div>})}</div>
      <div className="lab-diagnosis"><CircleDot size={18}/><div><p role="status">{hint}</p><small>{m.summary}</small></div></div>
      <div className="lab-example-row"><span>{m.sample}</span><div>{m.examples.map((label,index)=><button key={label} type="button" className="lab-chip" aria-pressed={!real&&sample===index} onClick={()=>choose(index)}>{label}</button>)}</div></div>
      <label className="lab-import"><ArrowDownToLine size={16}/>{m.report}<input type="file" aria-label={m.report} accept=".json,application/json" onChange={importReport}/></label>
      <p className="lab-monitor-small">{m.loadDesc}</p>
      {message&&<p className={"lab-feedback "+(error?"error":"")} role={error?"alert":"status"}>{message}</p>}
    </div>
  </section>
}

function Game({lang}:{lang:Lang}) {
  const t=copy[lang].game
  const [state,setState]=useState(START)
  const moves=[{x:0,y:-1,Icon:ArrowUp},{x:-1,y:0,Icon:ArrowLeft},{x:0,y:1,Icon:ArrowDown},{x:1,y:0,Icon:ArrowRight}]
  const step=(x:number,y:number)=>setState(v=>moveJourney(v,x,y))
  function handleKey(e:KeyboardEvent<HTMLDivElement>){const i=["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"].indexOf(e.key);if(i>=0){e.preventDefault();step(moves[i].x,moves[i].y)}}
  return <article className="lab-project lab-game" id="game">
    <p className="lab-kicker">{t.tag}</p><h3>{t.title}</h3><p className="lab-body">{t.desc}</p>
    <div className="lab-game-demo">
      <div className="lab-demo-heading"><span>{t.demo}</span><button type="button" className="lab-icon-btn" onClick={()=>setState(START)} aria-label={t.reset}><RotateCcw size={17}/></button></div>
      <p className="lab-game-instructions">{t.instructions}</p>
      <div className="lab-game-status"><span className={state.key?"done":""}>◆ {t.key} {state.key?"✓":""}</span><span className={state.gate?"done":""}>▣ {t.gate} {state.gate?"✓":""}</span><span>{t.steps}: {state.steps}</span></div>
      <div className="lab-tiles" tabIndex={0} aria-label={(lang==="es"?"Tablero de juego. ":"Game board. ")+t.instructions} onKeyDown={handleKey}>
        {TERRAIN.flatMap((row,y)=>[...row].map((tile,x)=>{const current=state.x===x&&state.y===y;const kind=tile==="#"?"rock":tile==="G"?(state.gate?"open":"gate"):tile==="K"&&!state.key?"spark":tile==="E"?"beacon":"grass";return <div key={x+"-"+y} className={"lab-tile "+kind} aria-hidden="true">{current?<i className="lab-player"/>:kind==="spark"?<i className="lab-spark"/>:kind==="gate"?<LockKeyhole size={24}/>:kind==="beacon"?<i className="lab-beacon"/>:kind==="rock"?<i/>:null}</div>}))}
      </div>
      <div className="lab-game-actions"><p role="status">{state.won?t.win:!state.key?t.missing:!state.gate?t.unlock:t.exit}</p><div>{moves.map(({x,y,Icon},i)=><button type="button" key={i} aria-label={t.controls[i]} disabled={state.won} onClick={()=>step(x,y)}><Icon size={18}/></button>)}</div></div>
    </div><p className="lab-caption">{t.detail}</p>
  </article>
}

function Assistant({lang}:{lang:Lang}) {
  const t=copy[lang].assistant
  const [scenario,setScenario]=useState<"routine"|"slack"|"external"|"voice">("routine")
  const [permission,setPermission]=useState(false)
  const [prepared,setPrepared]=useState(false)
  const flow=assistantFlow(scenario,permission,prepared)
  const selected=t.scenarios[scenario]
  function reset(next:typeof scenario= "routine"){setScenario(next);setPermission(false);setPrepared(false)}
  return <article className="lab-project lab-automation" id="assistant">
    <p className="lab-kicker">{t.tag}</p><h3>{t.title}</h3><p className="lab-body">{t.desc}</p>
    <div className="lab-assistant-proof"><ShieldCheck size={16}/>{t.proof}</div>
    <div className="lab-assistant-modules">{t.modules.map(module=><span key={module}>{module}</span>)}</div>
    <div className="lab-assistant-demo">
      <div className="lab-demo-heading"><span>{t.demo}</span><button className="lab-icon-btn" type="button" aria-label={t.reset} onClick={()=>reset()}><RotateCcw size={17}/></button></div>
      <label>{t.task}<select value={scenario} onChange={e=>reset(e.target.value as typeof scenario)}>{(Object.keys(t.scenarios) as (keyof typeof t.scenarios)[]).map(key=><option key={key} value={key}>{t.scenarios[key].name}</option>)}</select></label>
      <div className="lab-pipe">
        <div><span>01</span><strong>{t.input}</strong><small>{selected.sample}</small></div><ArrowDown size={19}/>
        <div className={"lab-route-out "+(flow.route==="blocked"?"blocked":"")}><span>02</span><strong>{t.controller}: {t.paths[flow.route]}</strong><small>{t.reasons[flow.route]}</small></div><ArrowDown size={19}/>
        <div className="lab-assistant-output"><span>03</span><strong>{t.output}</strong><ol>{selected.proposed.map(item=><li key={item}>{item}</li>)}</ol></div>
      </div>
      <div className="lab-assistant-actions">
        {scenario==="external"&&<button className="lab-permission" type="button" onClick={()=>{setPermission(v=>!v);setPrepared(false)}}>{permission?t.revoke:t.allow}</button>}
        <button className="lab-assistant-prepare" type="button" disabled={flow.route==="blocked"||prepared} onClick={()=>setPrepared(true)}>{prepared?<Check size={15}/>:<ArrowRight size={15}/>} {t.prepare}</button>
      </div>
      <div className={"lab-assistant-result "+flow.state} role="status"><span>{t[flow.state]}</span><small>{t.costs}</small></div>
    </div><p className="lab-caption">{t.detail}</p>
  </article>
}

function Office({lang}:{lang:Lang}) {
  const t=copy[lang].office
  const [rows,setRows]=useState(WORKFLOW_START)
  return <article className="lab-office lab-project" id="portal"><div className="lab-web-heading"><p className="lab-kicker">{t.tag}</p><h3>{t.title}</h3><p className="lab-body">{t.desc}</p></div>
    <WebGallery lang={lang}/>
    <div className="lab-workflow-intro"><h4>{t.workflow}</h4><p className="lab-body">{t.workflowDesc}</p><div className="lab-stack"><span>React</span><span>TypeScript</span><span>Responsive UI</span></div><p className="lab-caption">{t.details}</p></div>
    <div className="lab-office-demo"><div className="lab-demo-heading"><span>{t.demo}</span><button type="button" className="lab-icon-btn" onClick={()=>setRows(WORKFLOW_START)} aria-label={t.reset}><RotateCcw size={17}/></button></div>
    <div className="lab-tickets">{rows.map(row=><div className="lab-ticket" key={row.id}><span className="lab-ticket-num">0{row.id}</span><div><strong>{t.names[row.kind]}</strong><span className={"lab-ticket-status "+row.status}>{t.status[row.status]}</span></div><button type="button" disabled={row.status==="done"} aria-label={t.advance+": "+t.names[row.kind]} onClick={()=>setRows(v=>advanceRequest(v,row.id))}>{row.status==="done"?t.closed:t.advance}{row.status==="done"?<Check size={14}/>:<ArrowRight size={14}/>}</button></div>)}</div>
    </div>
  </article>
}

export default function Laboratory({lang}:{lang:Lang}) {
  const t=copy[lang], home=lang==="es"?"/":"/en", academy=lang==="es"?"/lab/blog":"/en/lab/blog"
  return <main className="lab-r02" lang={lang}><div className="lab-shell">
    <a className="lab-skip" href="#lab-content">{lang==="es"?"Ir al contenido":"Skip to content"}</a>
    <nav className="lab-nav" aria-label={t.nav}><Link href={home} className="lab-brand"><span>FM<i>.</i></span><span>Felipe Muñoz<small>{t.nav}</small></span></Link><div><Link href={home}>{t.back}<ArrowUpRight size={15}/></Link><Link href={lang==="es"?"/en/lab":"/lab"} hrefLang={lang==="es"?"en":"es"} lang={lang==="es"?"en":"es"}>{t.language}</Link></div></nav>
    <header className="lab-hero" id="lab-content" tabIndex={-1}><div><p className="lab-kicker"><span className="lab-dot"/>{t.eyebrow}</p><h1>{t.titleA}<br/><em>{t.titleB}</em></h1><p>{t.intro}</p><div className="lab-hero-actions"><a className="lab-btn lab-btn-dark" href="#it-support">{t.try}<ArrowDown size={18}/></a><a className="lab-textlink" href="#fl-workbench">{t.explore}<ArrowDown size={15}/></a></div></div>
      <div className="lab-index"><div className="lab-index-top"><span>FM / FIELD NOTES</span><Box size={23}/></div><div className="lab-index-lines"><a href="#pc-health"><span>01</span><Activity size={20}/><strong>PC Health</strong><ArrowDown size={17}/></a><a href="#it-support"><span>02</span><Headphones size={20}/><strong>{lang==="es"?"Centro de operaciones TI":"IT operations center"}</strong><ArrowDown size={17}/></a><a href="#game"><span>03</span><Box size={20}/><strong>{lang==="es"?"Zona gamer":"Gamer zone"}</strong><ArrowDown size={17}/></a><a href="#assistant"><span>04</span><Workflow size={20}/><strong>{lang==="es"?"Asistente personal":"Personal assistant"}</strong><ArrowDown size={17}/></a><a href="#portal"><span>05</span><Database size={20}/><strong>{lang==="es"?"Sistemas web":"Web systems"}</strong><ArrowDown size={17}/></a><Link href={academy}><span>06</span><BookOpen size={20}/><strong>{lang==="es"?"Blog y academia":"Blog & academy"}</strong><ArrowUpRight size={17}/></Link></div><span className="lab-index-foot">01—06 / SOFTWARE</span></div>
    </header>
    <Monitor lang={lang}/>
    <IncidentDesk lang={lang}/>
    <section className="lab-academy-callout" aria-labelledby="lab-academy-title"><span className="lab-academy-symbol"><BookOpen size={29} aria-hidden="true"/></span><div><p className="lab-kicker">06 / {lang==="es"?"BLOG Y ACADEMIA":"BLOG & ACADEMY"}</p><h2 id="lab-academy-title">{lang==="es"?"Aprende tecnología paso a paso.":"Learn technology step by step."}</h2><p>{lang==="es"?"Lecciones iniciales con ejemplos, glosario, ejercicios y noticias curadas sobre ciberseguridad, automatización, datos e IA.":"Beginner lessons with examples, glossary, exercises and curated news on cybersecurity, automation, data and AI."}</p></div><Link href={academy} className="lab-btn lab-btn-dark">{lang==="es"?"Entrar a la academia":"Explore the academy"}<ArrowUpRight size={18} aria-hidden="true"/></Link></section>
    <section id="fl-workbench" className="lab-workbench"><div className="lab-workbench-head"><p className="lab-kicker"><span className="lab-dot"/>03—05 / {lang==="es"?"PROYECTOS":"PROJECTS"}</p><h2>{t.projects}</h2><p>{t.projectsDesc}</p></div><div className="lab-project-grid"><Game lang={lang}/><Assistant lang={lang}/><Office lang={lang}/></div></section>
    <footer className="lab-footer"><div><h2>{t.footer}</h2><p>{t.footerDesc}</p></div><div><Link className="lab-btn lab-btn-dark" href={home}>{t.back}<ArrowUpRight size={18}/></Link><a href={lang==="es"?"/cv-publico.pdf":"/resume-public.pdf"} download className="lab-textlink">{t.cv}<ArrowDownToLine size={18}/></a><a href="https://github.com/felipemp05" className="lab-textlink" target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={16}/></a></div></footer>
  </div></main>
}
