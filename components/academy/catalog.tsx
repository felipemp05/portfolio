"use client"

import {useRef,useState} from "react"
import Link from "next/link"
import {ArrowRight,Bot,ChartNoAxesCombined,ChevronDown,Search,ShieldCheck,Terminal,Workflow,X} from "lucide-react"
import type {Language,LessonCard,LessonCategory} from "@/lib/academy"
import {matchesLesson,searchWords} from "@/lib/academy-search"

const icons={cybersecurity:ShieldCheck,automation:Workflow,data:ChartNoAxesCombined,prompts:Terminal,"applied-ai":Bot}
type CategoryOption={id:LessonCategory;label:string;description:string}
const copy={
 es:{search:"Buscar una lección",placeholder:"Ej. contraseñas, datos, prompts…",shown:"lecciones encontradas",none:"No encontramos lecciones con esa búsqueda.",clear:"Borrar búsqueda",lessons:"lecciones",practice:"práctica"},
 en:{search:"Find a lesson",placeholder:"E.g. passwords, data, prompts…",shown:"lessons found",none:"No lessons match that search.",clear:"Clear search",lessons:"lessons",practice:"practice"}
} as const
export default function Catalog({lang,items,categories,base}:{lang:Language;items:LessonCard[];categories:CategoryOption[];base:string}){
 const t=copy[lang]
 const [category,setCategory]=useState<LessonCategory|null>(null)
 const [query,setQuery]=useState("")
 const [searchCollapsed,setSearchCollapsed]=useState<LessonCategory[]>([])
 const updateQuery=(value:string)=>{setQuery(value);setSearchCollapsed([])}
 const searchRef=useRef<HTMLInputElement>(null)
 const clearSearch=()=>{updateQuery("");searchRef.current?.focus()}
 const words=searchWords(query)
 const searching=words.length>0
 const matches=(item:LessonCard)=>matchesLesson(item,categories.find(c=>c.id===item.category)?.label||"",words)
 const visible=items.filter(matches)
 return <div className="academy-catalog">
  <div className="academy-catalog-tools academy-catalog-search">
   <label className="academy-search"><span>{t.search}</span><span><Search size={17} aria-hidden="true"/><input ref={searchRef} type="search" value={query} onChange={e=>updateQuery(e.target.value)} placeholder={t.placeholder} maxLength={100}/></span></label>
   {query&&<button type="button" aria-label={t.clear} onClick={clearSearch} className="academy-clear-search"><X size={18} aria-hidden="true"/></button>}
  </div>
  <p role="status" aria-live="polite" aria-atomic="true" className="academy-search-count">{searching?visible.length+" "+t.shown:""}</p>
  <div className="academy-path-list">
   {categories.map((c,i)=>{
    const Icon=icons[c.id],all=items.filter(item=>item.category===c.id),filtered=all.filter(matches)
    const expanded=searching?filtered.length>0&&!searchCollapsed.includes(c.id):category===c.id
    const panelId="academy-path-"+c.id
    return <section key={c.id} className={"academy-path academy-theme-"+c.id} hidden={searching&&!filtered.length} aria-labelledby={panelId+"-heading"}>
     <h3 id={panelId+"-heading"} className="academy-path-heading"><button type="button" aria-expanded={expanded} aria-controls={panelId} aria-label={c.label+", "+(searching?filtered.length:all.length)+" "+t.lessons+". "+c.description} onClick={()=>{if(searching)setSearchCollapsed(prev=>prev.includes(c.id)?prev.filter(id=>id!==c.id):[...prev,c.id]);else setCategory(prev=>prev===c.id?null:c.id)}}><span className="academy-path-icon"><Icon size={22} aria-hidden="true"/></span><span className="academy-path-text"><strong>{c.label}</strong><span>{c.description}</span></span><span className="academy-path-count">{searching?filtered.length:all.length}<span> {t.lessons}</span></span><ChevronDown size={18} className="academy-path-chevron" aria-hidden="true"/></button></h3>
     <div id={panelId} className="academy-path-panel" hidden={!expanded}>
      <p className="academy-path-description">{c.description}</p>
      {all.map(item=><article key={item.slug} className="academy-path-lesson" hidden={searching&&!matches(item)}><Link href={base+"/"+item.slug}><span className="academy-path-order">{String(i+1).padStart(2,"0")}.{all.indexOf(item)+1}</span><span className="academy-path-lesson-body"><strong>{item.title}</strong><span>{item.summary}</span><small>{item.minutes} min · {item.level==="applied"?(lang==="es"?"Técnico aplicado":"Applied technical"):t.practice}</small></span><ArrowRight size={19} aria-hidden="true"/></Link></article>)}
     </div>
    </section>
   })}
  </div>
  {searching&&visible.length===0&&<div className="academy-empty"><p>{t.none}</p><button type="button" className="academy-button" onClick={clearSearch}>{t.clear}</button></div>}
 </div>
}
