import {ArrowUpRight,Newspaper} from "lucide-react"
import {formatEditorialDate,NEWS,NEWS_CATEGORIES} from "@/lib/academy"
import type {Language} from "@/lib/academy"
import Frame from "./frame"

const NEWS_EDITION_DATE="2026-12-31"

export default function AcademyNews({lang}:{lang:Language}){
 const es=lang==="es"
 return <Frame lang={lang} news>
  <header className="academy-news-hero">
   <p className="academy-kicker"><Newspaper size={17} aria-hidden="true"/>{es?"BLOG · ACTUALIDAD":"BLOG · UPDATES"}</p>
   <h1>{es?"Noticias de tecnología":"Technology news"}</h1>
   <p className="academy-lede">{es?"IA, seguridad y proyectos abiertos, explicados en lenguaje claro.":"AI, security and open projects, explained in plain language."}</p>
   <p className="academy-learning-meta">{es?"Edición del":"Edition of"} <time dateTime={NEWS_EDITION_DATE}>{formatEditorialDate(NEWS_EDITION_DATE,lang)}</time> · {NEWS.length} {es?"notas":"stories"}</p>
   <p className="academy-news-note">{es?"Selección editorial, no un feed en tiempo real.":"Curated editorial selection, not a live feed."}</p>
  </header>
  <section id="noticias" aria-label={es?"Noticias de esta edición":"News in this edition"} className="academy-bulletin">
   <div className="academy-news-grid">{NEWS.map(item=><article key={item.id} className={"academy-news-card academy-news-"+item.category}>
    <div className="academy-news-meta"><span>{NEWS_CATEGORIES[item.category][lang]}</span><time dateTime={item.date}>{formatEditorialDate(item.date,lang)}</time></div>
    <h2>{item.title[lang]}</h2><p>{item.summary[lang]}</p>
    <details className="academy-news-details"><summary>{es?"Por qué importa":"Why it matters"}</summary><p>{item.why[lang]}</p></details>
    <a className="academy-source-link" href={item.source.url} target="_blank" rel="noopener noreferrer">{item.source.title}<ArrowUpRight size={16} aria-hidden="true"/><span className="academy-visually-hidden"> {es?"(fuente original, nueva pestaña)":"(original source, new tab)"}</span></a>
   </article>)}</div>
  </section>
 </Frame>
}
