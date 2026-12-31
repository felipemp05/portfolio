import type { Metadata } from "next"
import {lessonSearchTerms} from "./academy-search"
import lessonData from "@/content/academy-lessons.json"
import newsData from "@/content/academy-news.json"

export type Language="es"|"en"
export type Localized<T=string> = {es:T,en:T}
export type LessonCategory="cybersecurity"|"automation"|"data"|"prompts"|"applied-ai"
export type NewsCategory="ai"|"cybersecurity"|"technology"|"opensource"
export interface Lesson {
  slug:string;category:LessonCategory;minutes:number;level?:"applied";title:Localized;summary:Localized;
  sections:{title:Localized;body:Localized<string[]>;code?:{language:string;text:string;localizedText?:Localized;expected?:Localized}}[];
  glossary:{term:Localized;definition:Localized}[];
  exercise:{question:Localized;answer:Localized};
  sources:{title:string;url:string;accessed:string}[];
}
export interface NewsItem {id:string;category:NewsCategory;date:string;title:Localized;summary:Localized;why:Localized;source:{title:string;url:string}}
export interface LessonCard {slug:string;category:LessonCategory;minutes:number;title:string;summary:string;order:number;level?:"applied";searchTerms:string[]}
export const EDITION_DATE="2026-12-30"
export const CATEGORY_IDS:readonly LessonCategory[]=["cybersecurity","automation","data","prompts","applied-ai"]
export const CATEGORIES:Record<LessonCategory,{label:Localized;description:Localized}> = {
 cybersecurity:{label:{es:"Ciberseguridad",en:"Cybersecurity"},description:{es:"Protege cuentas, equipos e información.",en:"Protect accounts, devices and information."}},
 automation:{label:{es:"Automatización",en:"Automation"},description:{es:"Convierte tareas repetitivas en pasos claros.",en:"Turn repetitive tasks into clear steps."}},
 data:{label:{es:"Análisis de datos",en:"Data analysis"},description:{es:"Ordena, resume y explica tus datos.",en:"Organize, summarize and explain your data."}},
 prompts:{label:{es:"Prompts",en:"Prompt writing"},description:{es:"Formula peticiones precisas y comprobables.",en:"Write precise, verifiable requests."}},
 "applied-ai":{label:{es:"IA aplicada",en:"Applied AI"},description:{es:"Usa IA como apoyo al trabajo técnico.",en:"Use AI to support technical work."}}
}
export const NEWS_CATEGORIES:Record<NewsCategory,Localized>={
 ai:{es:"Inteligencia artificial",en:"Artificial intelligence"},cybersecurity:{es:"Ciberseguridad",en:"Cybersecurity"},technology:{es:"Tecnología",en:"Technology"},opensource:{es:"Código abierto",en:"Open source"}
};
export const LESSONS=lessonData as Lesson[]
export const NEWS=(newsData as NewsItem[]).slice().sort((a,b)=>b.date.localeCompare(a.date))
export function academyPath(lang:Language,slug?:string) {const base=lang==="es"?"/lab/blog":"/en/lab/blog";return slug?base+"/"+slug:base}
export function labPath(lang:Language){return lang==="es"?"/lab":"/en/lab"}
export function getLesson(slug:string){return LESSONS.find(lesson=>lesson.slug===slug)}
export function cardsFor(lang:Language):LessonCard[]{return LESSONS.map((lesson,index)=>({slug:lesson.slug,category:lesson.category,minutes:lesson.minutes,title:lesson.title[lang],summary:lesson.summary[lang],order:index+1,level:lesson.level,searchTerms:lessonSearchTerms(lesson,lang)}))}
export function formatEditorialDate(date:string,lang:Language){return new Intl.DateTimeFormat(lang==="es"?"es-CO":"en-US",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"))}
export function academyMetadata(lang:Language,lesson?:Lesson):Metadata {
  const brand=lang==="es"?"Academia tecnológica · Felipe Muñoz":"Technology academy · Felipe Muñoz";
  const title=lesson?lesson.title[lang]+" | "+brand:brand;
  const description=lesson?lesson.summary[lang]:lang==="es"?"Lecciones y prácticas interactivas de nivel inicial a técnico aplicado en ciberseguridad, automatización, datos, prompts e IA aplicada.":"Beginner to applied technical lessons and interactive practice on cybersecurity, automation, data, prompting and applied AI.";
  const path=academyPath(lang,lesson?.slug);
  return {title,description,alternates:{canonical:path,languages:{es:academyPath("es",lesson?.slug),en:academyPath("en",lesson?.slug),"x-default":academyPath("es",lesson?.slug)}},openGraph:{type:lesson?"article":"website",siteName:"Felipe Muñoz",title,description,url:path,locale:lang==="es"?"es_CO":"en_US",alternateLocale:[lang==="es"?"en_US":"es_CO"],images:[{url:"/perfil.webp",alt:"Felipe Muñoz"}],...(lesson?{publishedTime:(lesson.level==="applied"?"2026-12-31":EDITION_DATE)+"T00:00:00-05:00"}:{})},twitter:{card:"summary",title,description,images:[{url:"/perfil.webp",alt:"Felipe Muñoz"}]}};
}

export function newsMetadata(lang:Language):Metadata {
 const path=lang==="es"?"/lab/blog/noticias":"/en/lab/blog/news"
 const title=lang==="es"?"Noticias de tecnología · Felipe Muñoz":"Technology news · Felipe Muñoz"
 const description=lang==="es"?"Boletín editorial de inteligencia artificial, ciberseguridad, tecnología y repositorios de código abierto, con fechas y fuentes originales.":"Curated bulletin covering artificial intelligence, cybersecurity, technology and open-source repositories, with dates and original sources."
 return {title,description,alternates:{canonical:path,languages:{es:"/lab/blog/noticias",en:"/en/lab/blog/news","x-default":"/lab/blog/noticias"}},openGraph:{type:"website",siteName:"Felipe Muñoz",title,description,url:path,locale:lang==="es"?"es_CO":"en_US",alternateLocale:[lang==="es"?"en_US":"es_CO"],images:[{url:"/perfil.webp",alt:"Felipe Muñoz"}]},twitter:{card:"summary",title,description,images:[{url:"/perfil.webp",alt:"Felipe Muñoz"}]}}
}
