"use client"

import {useState} from "react"
import Link from "next/link"
import {ArrowRight, BookOpen, Bot, ChartNoAxesCombined, Search, ShieldCheck, Terminal, Workflow} from "lucide-react"
import type {Language,LessonCard,LessonCategory} from "@/lib/academy"

const icons={cybersecurity:ShieldCheck,automation:Workflow,data:ChartNoAxesCombined,prompts:Terminal,"applied-ai":Bot}
type CategoryOption={id:LessonCategory;label:string;description:string}
type Filter="all"|LessonCategory
const copy={
 es:{topics:"Temas",all:"Todos los temas",search:"Buscar en las lecciones",placeholder:"Ej. datos, permisos, prompts…",shown:"lecciones encontradas",none:"No encontramos lecciones con ese filtro.",reset:"Restablecer filtros",read:"Leer lección",beginner:"Inicial",min:"min",label:"Filtrar lecciones",total:"Lecciones",clear:"Borrar búsqueda"},
 en:{topics:"Topics",all:"All topics",search:"Search the lessons",placeholder:"E.g. data, permissions, prompts…",shown:"lessons found",none:"No lessons match this filter.",reset:"Reset filters",read:"Read lesson",beginner:"Beginner",min:"min",label:"Filter lessons",total:"Lessons",clear:"Clear search"}
} as const;
function normalize(value:string){return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}
export default function Catalog({lang,items,categories,base}:{lang:Language;items:LessonCard[];categories:CategoryOption[];base:string}){
 const t=copy[lang]
 const [category,setCategory]=useState<Filter>("all")
 const [query,setQuery]=useState("")
 const words=normalize(query).split(/\s+/).filter(Boolean)
 const visible=items.filter(item=>(category==="all"||item.category===category)&&words.every(word=>normalize(item.title+" "+item.summary+" "+(categories.find(c=>c.id===item.category)?.label||"")).includes(word)))
 const reset=()=>{setCategory("all");setQuery("")}
 return <div className="academy-catalog">
   <div className="academy-topic-filters" role="group" aria-label={t.label}>
     <button type="button" aria-pressed={category==="all"} onClick={()=>setCategory("all")}><BookOpen size={17} aria-hidden="true"/>{t.all}<small>{items.length}</small></button>
     {categories.map(c=>{const Icon=icons[c.id];return <button type="button" key={c.id} aria-pressed={category===c.id} onClick={()=>setCategory(c.id)}><Icon size={17} aria-hidden="true"/>{c.label}<small>{items.filter(i=>i.category===c.id).length}</small></button>})}
   </div>
   <div className="academy-catalog-tools">
     <label className="academy-search"><span>{t.search}</span><span><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.placeholder} maxLength={100}/></span></label>
     <p role="status" aria-live="polite" className="academy-count">{visible.length} {t.shown}</p>
   </div>
   {category!=="all"&&<p className="academy-category-intro">{categories.find(c=>c.id===category)?.description}</p>}
   <div className="academy-card-grid">
     {visible.map(item=>{const categoryInfo=categories.find(c=>c.id===item.category)!;const Icon=icons[item.category];return <article className={"academy-lesson-card academy-theme-"+item.category} key={item.slug}>
       <div className="academy-card-top"><span className="academy-card-icon"><Icon size={22} aria-hidden="true"/></span><span className="academy-kicker">{categoryInfo.label}</span><span className="academy-card-number">{String(item.order).padStart(2,"0")}</span></div>
       <h3><Link href={base+"/"+item.slug}>{item.title}</Link></h3><p>{item.summary}</p>
       <div className="academy-card-meta"><span>{t.beginner} · {item.minutes} {t.min}</span><Link href={base+"/"+item.slug} aria-label={t.read+": "+item.title}>{t.read}<ArrowRight size={16} aria-hidden="true"/></Link></div>
     </article>})}
   </div>
   {visible.length===0&&<div className="academy-empty"><p>{t.none}</p><button type="button" className="academy-button" onClick={reset}>{t.reset}</button></div>}
 </div>
}
