"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock3, Headphones, Network, RotateCcw, Server, ShieldCheck, Users } from "lucide-react"
import { CASES, CASE_IDS, PRIORITIES, advanceIncident, evidenceReady, newSession } from "@/lib/incident-lab.mjs"
import type { CaseId, IncidentLang, Priority, Phase, IncidentEvent } from "@/lib/incident-lab.mjs"
import "./incident-desk.css"

const copy = {
  es: {label:"02 / SOPORTE DE APLICACIONES · L1 / L2",title:"Centro de operaciones TI",intro:"Toma el rol de un analista de soporte. Prioriza una incidencia, reúne evidencias, decide una acción segura y documenta qué ocurrió. Aquí importa el criterio, no solo mover un ticket.",
    sandbox:"ENTORNO SIMULADO",queue:"Cola de incidencias",queueNote:"Elige un caso. Cada caso es independiente.",active:"Seleccionado",ticket:"Caso",reset:"Reiniciar caso",steps:["Triaje","Evidencias","Acción","Seguimiento"],priorities:{P1:"Crítica · servicio esencial detenido, impacto amplio, sin alternativa.",P2:"Alta · un equipo o flujo bloqueado, sin alternativa autorizada.",P3:"Normal · impacto aislado y alternativa disponible."},triageTitle:"¿Qué prioridad asignarías?",triageHint:"Valora el impacto y la urgencia, no solo el mensaje de error.",triageError:"Revisa el alcance y la alternativa disponible.",evidenceTitle:"Reúne la evidencia antes de actuar",evidenceHint:"Consulta los registros ficticios. Necesitas establecer tanto el alcance como la pista técnica relevante.",gather:"Consultar",collected:"Consultado",collectedCount:"Registros consultados",notEnough:"Aún falta una evidencia relevante. Revisa los registros restantes.",ready:"Ya tienes las dos evidencias clave.",next:"Continuar al diagnóstico",actionTitle:"¿Cuál es la mejor acción?",actionHint:"Elige una acción proporcional y autorizada. Evita afectar sistemas que funcionan o conceder privilegios indebidos.",verifyTitle:"¿Cómo cierras o entregas el caso?",verifyHint:"Distingue entre recuperación comprobada, aprobación pendiente y escalamiento activo.",tryAgain:"Reconsidera la decisión",doneTitle:"Bitácora de la incidencia",outcomes:{resolved:"Resuelto y verificado",waiting:"Pendiente de autorización",escalated:"Escalado · sigue abierto"},priority:"Prioridad",evidence:"Evidencias",decision:"Acción elegida",validation:"Seguimiento",summary:"Nota para traspaso",attempts:"Intentos de decisión",nextCase:"Probar otra incidencia",privacy:"Todos los datos y registros son de ejemplo. No se ejecutan diagnósticos, peticiones de red, cambios de permisos ni operaciones sobre equipos reales.",step:"Etapa"},
  en: {label:"02 / APPLICATION SUPPORT · L1 / L2",title:"IT operations center",intro:"Step into the role of a support analyst. Prioritize an incident, gather evidence, choose a safe action and document the outcome. The focus is on judgment, not just moving a ticket.",
    sandbox:"SIMULATED ENVIRONMENT",queue:"Incident queue",queueNote:"Choose a case. Each scenario is independent.",active:"Selected",ticket:"Case",reset:"Restart case",steps:["Triage","Evidence","Action","Follow-up"],priorities:{P1:"Critical · essential service stopped, widespread impact, no workaround.",P2:"High · a team or workflow blocked, no authorized workaround.",P3:"Normal · isolated impact and a workaround available."},triageTitle:"Which priority would you assign?",triageHint:"Consider impact and urgency, not only the error message.",triageError:"Review the scope and whether a workaround is available.",evidenceTitle:"Gather evidence before acting",evidenceHint:"Inspect the fictional records. Establish both scope and the relevant technical lead.",gather:"Inspect",collected:"Reviewed",collectedCount:"Records reviewed",notEnough:"A relevant record is still missing. Inspect the remaining evidence.",ready:"You have the two key pieces of evidence.",next:"Continue to diagnosis",actionTitle:"What is the best action?",actionHint:"Choose a proportionate, authorized action. Avoid affecting healthy systems or granting unjustified privileges.",verifyTitle:"How do you close or hand off the case?",verifyHint:"Distinguish verified recovery, pending approval and an active escalation.",tryAgain:"Reconsider the decision",doneTitle:"Incident log",outcomes:{resolved:"Resolved and verified",waiting:"Pending authorization",escalated:"Escalated · still open"},priority:"Priority",evidence:"Evidence",decision:"Selected action",validation:"Follow-up",summary:"Handoff note",attempts:"Decision attempts",nextCase:"Try another incident",privacy:"All data and records are fictional. No real diagnostics, network requests, permission changes or device operations are performed.",step:"Step"}
} as const
const phases: readonly Phase[] = ["triage","evidence","action","verify"]
const icons = {network:Network,access:Users,service:Server}

export default function IncidentDesk({lang}:{lang:IncidentLang}) {
  const t=copy[lang]
  const [session,setSession]=useState(()=>newSession())
  const c=CASES[session.caseId], detail=c[lang]
  const phaseHeading=useRef<HTMLHeadingElement>(null)
  const lastPhase=useRef<Phase>(session.phase)
  useEffect(()=>{
    if(lastPhase.current!==session.phase) phaseHeading.current?.focus()
    lastPhase.current=session.phase
  },[session.phase])
  const advance=(event:IncidentEvent)=>setSession(current=>advanceIncident(current,event))
  const pick=(id:CaseId)=>setSession(newSession(id))
  const activeIndex=session.phase==="done"?phases.length:phases.indexOf(session.phase)
  const ready=evidenceReady(session)
  const feedback=session.feedback
  const explanation=feedback?.kind==="priority"?t.triageError:feedback?.kind==="action"?detail.actions.find(a=>a.id===feedback.id)?.feedback:feedback?.kind==="verify"?detail.verify.find(v=>v.id===feedback.id)?.feedback:null
  const chosen=detail.actions.find(a=>a.id===session.action)
  const verification=detail.verify.find(v=>v.id===session.verification)
  const title=session.phase==="triage"?t.triageTitle:session.phase==="evidence"?t.evidenceTitle:session.phase==="action"?t.actionTitle:session.phase==="verify"?t.verifyTitle:t.doneTitle
  return <section id="it-support" className="it-support" aria-labelledby="it-support-title">
    <div className="it-intro">
      <div>
        <p className="lab-kicker"><span className="lab-dot"/>{t.label}</p>
        <h2 id="it-support-title">{t.title}</h2>
        <p className="lab-body">{t.intro}</p>
      </div>
      <span className="it-sandbox"><ShieldCheck size={17} aria-hidden="true"/>{t.sandbox}</span>
    </div>
    <div className="it-console">
      <aside className="it-queue" aria-label={t.queue}>
        <div className="it-queue-header"><Headphones size={20} aria-hidden="true"/><h3>{t.queue}</h3></div>
        <p>{t.queueNote}</p>
        <div className="it-cases">
          {CASE_IDS.map(id=>{
            const item=CASES[id], scenario=item[lang], Icon=icons[id], selected=id===session.caseId
            return <button type="button" key={id} className="it-case" aria-pressed={selected} onClick={()=>{if(!selected)pick(id)}}><span className="it-case-symbol"><Icon size={19} aria-hidden="true"/></span><span className="it-case-content"><span className="it-ticket">{item.ticket} · {scenario.category}</span><strong>{scenario.title}</strong><span>{scenario.impact}</span></span><span className="it-selected" aria-hidden="true">{selected?<CheckCircle2 size={18}/>:<ArrowRight size={16}/>}</span></button>
          })}
        </div>
        <div className="it-queue-note"><ShieldCheck size={18} aria-hidden="true"/><p>{t.privacy}</p></div>
      </aside>
      <div className="it-workspace">
        <div className="it-work-head">
          <div><span className="it-ticket">{t.ticket} / {c.ticket}</span><h3>{detail.title}</h3><p className="it-reported"><Clock3 size={14} aria-hidden="true"/>{detail.reported}</p></div>
          <button type="button" className="it-reset" onClick={()=>pick(session.caseId)}><RotateCcw size={16} aria-hidden="true"/>{t.reset}</button>
        </div>
        <div className="it-report"><strong>{detail.impact}</strong><p>{detail.summary}</p></div>
        <ol className="it-progress" aria-label={lang==="es"?"Progreso de la incidencia":"Incident progress"}>
          {t.steps.map((step,index)=><li key={step} className={index<activeIndex?"complete":index===activeIndex?"current":""} aria-current={index===activeIndex?"step":undefined}><span aria-hidden="true">{index<activeIndex?<CheckCircle2 size={17}/>:String(index+1).padStart(2,"0")}</span>{step}</li>)}
        </ol>
        <div className="it-stage">
          <p className="it-ticket">{session.phase==="done"?"✓":t.step+" "+(activeIndex+1)+" / 4"}</p>
          <h4 ref={phaseHeading} tabIndex={-1} id="it-phase-heading">{title}</h4>
          {session.phase==="triage"&&<><p>{t.triageHint}</p><div className="it-choices">{PRIORITIES.map((priority:Priority)=><button key={priority} type="button" className="it-choice" onClick={()=>advance({kind:"priority",id:priority})}><span className={"it-priority "+priority.toLowerCase()}>{priority}</span><span>{t.priorities[priority]}</span><ArrowRight aria-hidden="true" size={17}/></button>)}</div></>}
          {session.phase==="evidence"&&<><p>{t.evidenceHint}</p><div className="it-evidence">{detail.evidence.map(item=>{const reviewed=session.evidence.includes(item.id);return <div className="it-record" key={item.id}>
            <button className="it-log-button" type="button" aria-expanded={reviewed} aria-disabled={reviewed} aria-controls={"it-record-"+item.id} onClick={()=>advance({kind:"evidence",id:item.id})}><span>{reviewed?<CheckCircle2 size={18} aria-hidden="true"/>:<ClipboardCheck size={18} aria-hidden="true"/>}{item.label}</span><small>{reviewed?t.collected:t.gather}</small></button>
            <div id={"it-record-"+item.id} className="it-log" hidden={!reviewed}><pre>{item.output}</pre><p>{item.note}</p></div>
          </div>})}</div><p className="it-evidence-count" role="status">{t.collectedCount}: {session.evidence.length}/{detail.evidence.length}. {ready?t.ready:session.evidence.length>=2?t.notEnough:""}</p><button className="it-primary" type="button" disabled={!ready} onClick={()=>advance({kind:"continue"})}>{t.next}<ArrowRight size={18} aria-hidden="true"/></button></>}
          {(session.phase==="action"||session.phase==="verify")&&<><p>{session.phase==="action"?t.actionHint:t.verifyHint}</p><div className="it-choices">{(session.phase==="action"?detail.actions:detail.verify).map((choice,index)=><button className="it-choice" key={choice.id} type="button" onClick={()=>advance({kind:session.phase==="action"?"action":"verify",id:choice.id})}><span className="it-choice-number">{String(index+1).padStart(2,"0")}</span><span>{choice.label}</span><ArrowRight size={17} aria-hidden="true"/></button>)}</div></>}
          <div className="it-feedback" aria-live="polite" aria-atomic="true">{explanation&&<p><strong>{t.tryAgain}.</strong> {explanation}</p>}</div>
          {session.phase==="done"&&<div className="it-result">
            <div className={"it-outcome "+c.outcome}><ClipboardCheck size={20} aria-hidden="true"/><strong>{t.outcomes[c.outcome]}</strong></div>
            <dl><div><dt>{t.priority}</dt><dd>{session.priority}</dd></div><div><dt>{t.evidence}</dt><dd>{detail.evidence.filter(item=>session.evidence.includes(item.id)).map(item=>item.label).join(" · ")}</dd></div><div><dt>{t.decision}</dt><dd>{chosen?.label}</dd></div><div><dt>{t.validation}</dt><dd>{verification?.label}</dd></div><div><dt>{t.attempts}</dt><dd>{session.attempts}</dd></div></dl>
            <div className="it-handoff"><strong>{t.summary}</strong><p>{detail.handoff}</p></div>
            <button className="it-primary" type="button" onClick={()=>pick(CASE_IDS[(CASE_IDS.indexOf(session.caseId)+1)%CASE_IDS.length])}>{t.nextCase}<ArrowRight size={17} aria-hidden="true"/></button>
          </div>}
        </div>
      </div>
    </div>
  </section>
}
