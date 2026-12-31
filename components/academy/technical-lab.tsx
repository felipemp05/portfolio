"use client"
import {useState} from "react"
import type {Language,Localized} from "@/lib/academy"

const p=(es:string,en:string):Localized=>({es,en})
type Case={input:string|Localized;choices:Localized[];correct:number;why:Localized}
type Module={title:Localized;instruction:Localized;cases:Case[];question:{question:Localized;choices:Localized[];correct:number;why:Localized}}
const c=(input:string|Localized,choices:Localized[],correct:number,why:Localized):Case=>({input,choices,correct,why})
const modules:Record<string,Module>={
 "triaje-eventos-seguridad":{
 title:p("Bandeja de alertas: entrega de turno","Alert queue: shift handoff"),
 instruction:p("Clasifica tres casos de registros ficticios. No se accede a ninguna cuenta; elige qué investigar según los hechos.","Classify three fictional log cases. No account is accessed; choose what to investigate based on the facts."),
 cases:[
 c("09:00 U01 DENY · 09:01 U01 DENY · 09:02 U01 DENY · 09:03 U01 OK",[p("Cerrar sin revisar","Close without review"),p("Correlacionar y escalar para verificar","Correlate and escalate for verification"),p("Afirmar intrusión confirmada","Claim confirmed intrusion")],1,p("La secuencia merece revisión, no demuestra intrusión.","The sequence warrants review but does not prove intrusion.")),
 c("09:20 U02 ROLE_CHANGE · approved ticket T98",[p("Verificar que coincide con T98 y registrar","Verify against T98 and record"),p("Borrar evidencia","Delete evidence"),p("Conceder permisos globales","Grant global permissions")],0,p("Una autorización documentada aporta contexto; confirma alcance.","Documented authorization adds context; verify scope.")),
 c("09:30 U03 ROLE_CHANGE · approval unknown",[p("Dar por hecho que fue autorizado","Assume authorized"),p("Tomar control de la cuenta","Take over the account"),p("Preservar evidencia y escalar según protocolo","Preserve evidence and escalate per procedure")],2,p("Una aprobación desconocida exige revisión autorizada.","Unknown approval requires authorized review."))],
 question:{question:p("¿Qué acceso solicitas para investigar registros?","What access do you request to investigate logs?"),choices:[p("Administrador de todos los recursos","Administrator of all resources"),p("Lectura limitada autorizada","Authorized limited read access"),p("Credenciales compartidas","Shared credentials")],correct:1,why:p("El mínimo privilegio reduce el riesgo de la investigación.","Least privilege reduces investigation risk.")}},
 "automatizacion-api-fiable":{
 title:p("Simulador de respuestas HTTP","HTTP response simulator"),instruction:p("Elige el siguiente paso para cada respuesta local. No se envía ninguna petición.","Choose the next action for each local response. No request is sent."),
 cases:[
 c("GET /inventory · 503 · Retry-After: 10",[p("Reintento limitado después de la espera","Bounded retry after waiting"),p("Crear duplicados","Create duplicates"),p("Declarar éxito","Declare success")],0,p("Respeta el tiempo y limita reintentos.","Respect the delay and limit retries.")),
 c("POST /inventory · timeout",[p("Repetir indefinidamente","Repeat indefinitely"),p("Verificar estado antes de repetir","Check state before repeating"),p("Registrar éxito sin respuesta","Log success without response")],1,p("La creación puede haber ocurrido incluso sin respuesta.","Creation may have occurred even without a response.")),
 c('GET /inventory · 200 · {"id":null}',[p("Aceptar por código 200","Accept because of status 200"),p("Inventar ID","Invent ID"),p("Rechazar el contenido inválido","Reject invalid payload")],2,p("Un código exitoso no demuestra conformidad del contenido.","A successful status does not prove payload validity."))],
 question:{question:p("¿Qué debe protegerse incluso en registros de depuración?","What must be protected even in debugging logs?"),choices:[p("Tokens y secretos","Tokens and secrets"),p("Código de estado HTTP","HTTP status code"),p("Número de intento","Attempt number")],correct:0,why:p("Los secretos no deben aparecer en logs.","Secrets must not appear in logs.")}},
 "sql-indicadores-soporte":{
 title:p("Valida el reporte SQL","Validate the SQL report"),instruction:p("Tabla ficticia: red cerrado 10, red cerrado NULL, red abierto 30, app cerrado 20. Selecciona el resultado que coincide con cada consulta.","Fictional table: network closed 10, network closed NULL, network open 30, app closed 20. Select the result matching each query."),
 cases:[
 c("WHERE cat='red' AND state='closed' · COUNT(*)",[p("1","1"),p("2","2"),p("3","3")],1,p("Hay dos filas cerradas de red.","There are two closed network rows.")),
 c("WHERE cat='red' AND state='closed' · COUNT(mins)",[p("0","0"),p("2","2"),p("1","1")],2,p("COUNT(columna) omite NULL.","COUNT(column) excludes NULL.")),
 c("WHERE cat='red' AND state='closed' · AVG(mins)",[p("10","10"),p("5","5"),p("20","20")],0,p("Solo una medición conocida participa del promedio.","Only one known measurement contributes to the average."))],
 question:{question:p("¿Qué indicador acompaña al promedio para explicar datos ausentes?","What metric accompanies the average to explain missing data?"),choices:[p("Número de colores de la gráfica","Number of chart colors"),p("Número de medidas conocidas y total de filas","Known measurements and total rows"),p("Solo el promedio","Only the average")],correct:1,why:p("Así el lector conoce la cobertura.","This shows the reader the data coverage.")}},
 "prompts-salida-estructurada":{
 title:p("Audita salidas sintéticas","Audit synthetic outputs"),instruction:p("Ticket: «No hay conexión». Contrato: category network/app/unknown y evidence textual. Separa el formato de la fidelidad.","Ticket: ‘No connection’. Contract: category network/app/unknown and textual evidence. Separate format from factual accuracy."),
 cases:[
 c(p('{"category":"network","evidence":"No hay conexión"}','{"category":"network","evidence":"No connection"}'),[p("Formato y evidencia válidos","Format and evidence valid"),p("Formato inválido","Invalid format"),p("Evidencia inventada","Invented evidence")],0,p("El texto coincide con el ticket y la categoría está permitida.","Text matches the ticket and category is allowed.")),
 c(p('{"category":"printer","evidence":"No hay conexión"}','{"category":"printer","evidence":"No connection"}'),[p("Aceptar","Accept"),p("Rechazar etiqueta fuera del contrato","Reject label outside contract"),p("Cerrar automáticamente","Close automatically")],1,p("printer no pertenece al conjunto permitido.","printer is not in the allowed set.")),
 c(p('{"category":"network","evidence":"Router averiado"}','{"category":"network","evidence":"Broken router"}'),[p("Aceptar porque es JSON","Accept because it is JSON"),p("Error de sintaxis","Syntax error"),p("Formato válido, evidencia inventada","Valid format, invented evidence")],2,p("El formato cumple, pero el ticket no confirma esa causa.","Format meets the contract but the ticket does not confirm that cause."))],
 question:{question:p("¿Cómo comparas dos versiones de un prompt?","How do you compare two prompt versions?"),choices:[p("Por extensión del resultado","By response length"),p("Con los mismos casos y dos métricas separadas","With identical cases and two separate metrics"),p("Con datos de clientes sin permiso","With customer data without permission")],correct:1,why:p("La comparación requiere condiciones y criterios equivalentes.","Comparison requires equivalent conditions and criteria.")}},
 "ia-revision-contrato-api":{
 title:p("Revisión de regresiones","Regression review"),instruction:p("Contrato: solo número finito no negativo; lo demás es desconocido. Elige la salida esperada para cada dato ficticio.","Contract: only finite nonnegative numbers; everything else is unknown. Choose the expected output for each fictional input."),
 cases:[
 c("duration = 0",[p("Desconocido","Unknown"),p("0 válido","Valid 0"),p("Error de red","Network error")],1,p("Cero es un número permitido.","Zero is an allowed number.")),
 c("duration = null",[p("0 válido","Valid 0"),p("12","12"),p("Desconocido","Unknown")],2,p("La ausencia no equivale a cero.","Absence does not equal zero.")),
 c('duration = "12"',[p("Desconocido","Unknown"),p("12 válido sin comprobar","Valid 12 without checking"),p("Cerrar ticket","Close ticket")],0,p("El contrato no admite texto numérico.","The contract does not allow numeric strings."))],
 question:{question:p("¿Qué evidencia permite integrar una corrección propuesta por IA?","What evidence supports merging an AI-proposed fix?"),choices:[p("La respuesta parece convincente","The answer sounds convincing"),p("No da errores de sintaxis","It has no syntax errors"),p("Diff revisado y pruebas del contrato","Reviewed diff and contract tests")],correct:2,why:p("Una corrección debe preservar los requisitos y casos límite.","A fix must preserve requirements and boundary cases.")}}
}
export const technicalQuestions=Object.fromEntries(Object.entries(modules).map(([slug,m])=>[slug,m.question]))
export default function TechnicalLab({slug,lang}:{slug:string;lang:Language}){
 const m=modules[slug],es=lang==="es",[picked,setPicked]=useState<Record<number,number>>({}),[checked,setChecked]=useState(false)
 const total=m.cases.filter((item,i)=>picked[i]===item.correct).length
 return <div className="academy-lab-inner academy-technical-lab">
 <h3>{m.title[lang]}</h3><p>{m.instruction[lang]}</p>
 <div className="academy-checks">{m.cases.map((item,i)=><fieldset key={i} className="academy-technical-case" style={{minWidth:0,border:"1px solid #728db4",borderRadius:6,padding:8}}><legend>{es?"Caso":"Case"} {i+1}</legend><code style={{display:"block",overflowWrap:"anywhere",marginBottom:8}}>{typeof item.input==="string"?item.input:item.input[lang]}</code>{item.choices.map((choice,j)=><label key={j} className="academy-toggle"><input type="radio" name={slug+"-"+i} checked={picked[i]===j} onChange={()=>{setPicked(prev=>({...prev,[i]:j}));setChecked(false)}}/>{choice[lang]}</label>)}</fieldset>)}</div>
 <button type="button" className="academy-action" disabled={Object.keys(picked).length!==m.cases.length} onClick={()=>setChecked(true)}>{es?"Validar entregable":"Validate deliverable"}</button>
 <div className="academy-feedback" role="status">{checked&&<><strong>{total}/{m.cases.length} {es?"casos correctos":"correct cases"}</strong>{m.cases.map((item,i)=><p key={i}>{es?"Caso":"Case"} {i+1}: {picked[i]===item.correct?(es?"Correcto":"Correct"):(es?"Revisar":"Review")}. {item.why[lang]}</p>)}</>}</div>
 </div>
}
