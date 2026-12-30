export type IncidentLang = "es" | "en";
export type CaseId = "network" | "access" | "service";
export type Priority = "P1" | "P2" | "P3";
export type Phase = "triage" | "evidence" | "action" | "verify" | "done";
export interface Evidence { id:string; label:string; output:string; note:string }
export interface Choice { id:string; label:string; feedback:string }
export interface CaseCopy {title:string; category:string; impact:string; reported:string; summary:string; evidence:Evidence[]; actions:Choice[];verify:Choice[];handoff:string}
export interface Incident { ticket:string;priority:Priority;required:string[];correctAction:string;correctVerify:string;outcome:"resolved"|"waiting"|"escalated";es:CaseCopy;en:CaseCopy}
export interface Session {caseId:CaseId;phase:Phase;priority:Priority|null;evidence:string[];action:string|null;verification:string|null;attempts:number;feedback:{kind:"priority"|"action"|"verify";id:string}|null}
export type IncidentEvent={kind:"priority"|"evidence"|"action"|"verify";id:string}|{kind:"continue"};
export const CASES:Record<CaseId,Incident>;
export const CASE_IDS:readonly CaseId[];
export const PRIORITIES:readonly Priority[];
export function newSession(caseId?:CaseId):Session;
export function evidenceReady(session:Session):boolean;
export function advanceIncident(session:Session,event:IncidentEvent):Session;
