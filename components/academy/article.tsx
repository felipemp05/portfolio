import Link from "next/link"
import {ArrowLeft,ArrowRight,ArrowUpRight,BookOpen,Clock3,Code2,FileText,Lightbulb} from "lucide-react"
import {academyPath,CATEGORIES,EDITION_DATE,formatEditorialDate,LESSONS} from "@/lib/academy"
import type {Language,Lesson} from "@/lib/academy"
import Frame from "./frame"
import AcademyPractice from "./practice"

function Inline({value}:{value:string}){
 return <>{value.split(/(`[^`]+`)/g).map((part,i)=>part.startsWith("`")&&part.endsWith("`")?<code key={i}>{part.slice(1,-1)}</code>:part)}</>
}
export default function AcademyArticle({lang,lesson}:{lang:Language;lesson:Lesson}){
 const published=lesson.level==="applied"?"2026-12-31":EDITION_DATE;
 const es=lang==="es",base=academyPath(lang),i=LESSONS.findIndex(item=>item.slug===lesson.slug),previous=LESSONS[i-1],next=LESSONS[i+1];
 return <Frame lang={lang} slug={lesson.slug}>
  <header className="academy-article-hero"><Link className="academy-back" href={base+"#lecciones"}><ArrowLeft size={16} aria-hidden="true"/>{es?"Todas las lecciones":"All lessons"}</Link>
   <p className="academy-kicker"><BookOpen size={17} aria-hidden="true"/>{CATEGORIES[lesson.category].label[lang]} / {es?"LECCIÓN":"LESSON"} {String(i+1).padStart(2,"0")}</p><h1>{lesson.title[lang]}</h1><p className="academy-lede">{lesson.summary[lang]}</p>
   <div className="academy-edition"><Clock3 size={16} aria-hidden="true"/>{lesson.minutes} {es?"min de lectura":"min read"}<span>· {lesson.level==="applied"?(es?"Nivel técnico aplicado":"Applied technical level"):(es?"Nivel inicial":"Beginner")}</span><span>· <time dateTime={published}>{formatEditorialDate(published,lang)}</time></span></div>
  </header>
  <div className="academy-reading">
   <aside className="academy-toc"><details className="academy-toc-details"><summary>{es?"Contenido de la lección":"Lesson contents"}</summary><nav aria-label={es?"Contenido de la lección":"Lesson contents"}><ol>{lesson.sections.map((section,n)=><li key={n}><a href={"#seccion-"+(n+1)}>{section.title[lang]}</a></li>)}</ol><a href="#microlab">{es?"Microlaboratorio interactivo":"Interactive micro-lab"}</a><a href="#glosario">{es?"Glosario de términos":"Glossary"}</a><a href="#ejercicio">{es?"Practica y comprueba":"Practice and check"}</a><a href="#fuentes">{es?"Fuentes y lecturas":"Sources and reading"}</a></nav></details><a className="academy-toc-fast" href="#microlab"><Lightbulb size={16} aria-hidden="true"/>{es?"Ir a la práctica":"Go to practice"}</a></aside>
   <article className="academy-reading-body" aria-label={lesson.title[lang]}>
    {lesson.sections.map((section,n)=><section className="academy-reading-section" id={"seccion-"+(n+1)} key={n}><p className="academy-kicker">{String(n+1).padStart(2,"0")} / {es?"IDEA CLAVE":"KEY IDEA"}</p><h2>{section.title[lang]}</h2>{section.body[lang].map((paragraph,p)=><p key={p}><Inline value={paragraph}/></p>)}{section.code&&<div className="academy-code"><div><Code2 size={18} aria-hidden="true"/><strong>{es?"Ejemplo de práctica":"Practice example"}</strong><span>{section.code.language}</span></div><pre tabIndex={0} aria-label={(es?"Ejemplo de código ":"Code example ")+section.code.language}><code>{section.code.localizedText?.[lang]??section.code.text}</code></pre>{section.code.expected&&<p><strong>{es?"Resultado esperado:":"Expected result:"}</strong> <span>{section.code.expected[lang]}</span></p>}</div>}</section>)}
    <AcademyPractice lang={lang} category={lesson.category} slug={lesson.slug} second={LESSONS.filter(item=>item.category===lesson.category).findIndex(item=>item.slug===lesson.slug)>0}/>
    <section id="glosario" className="academy-reading-section"><p className="academy-kicker"><BookOpen size={17} aria-hidden="true"/>{es?"PALABRAS NUEVAS":"NEW TERMS"}</p><h2>{es?"Glosario de términos":"Glossary"}</h2><dl className="academy-glossary">{lesson.glossary.map((item,g)=><div key={g}><dt>{item.term[lang]}</dt><dd><Inline value={item.definition[lang]}/></dd></div>)}</dl></section>
    <section id="ejercicio" className="academy-reading-section academy-exercise"><p className="academy-kicker"><Lightbulb size={17} aria-hidden="true"/>{es?"TU TURNO":"YOUR TURN"}</p><h2>{es?"Practica y comprueba":"Practice and check"}</h2><p><Inline value={lesson.exercise.question[lang]}/></p><details><summary>{es?"Ver respuesta y explicación":"Reveal answer and explanation"}</summary><p><Inline value={lesson.exercise.answer[lang]}/></p></details></section>
    <section id="fuentes" className="academy-reading-section"><p className="academy-kicker"><FileText size={17} aria-hidden="true"/>{es?"LECTURAS VERIFICADAS":"REFERENCE READING"}</p><h2>{es?"Fuentes y lecturas":"Sources and reading"}</h2><ul className="academy-sources">{lesson.sources.map((source,index)=><li key={index}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<ArrowUpRight size={16} aria-hidden="true"/><span className="academy-visually-hidden"> {es?"(nueva pestaña)":"(new tab)"}</span></a><span>{es?"Consultada el":"Accessed"} <time dateTime={source.accessed}>{formatEditorialDate(source.accessed,lang)}</time></span></li>)}</ul><p className="academy-note">{es?"Esta lección es práctica educativa. Comprueba siempre la documentación oficial antes de aplicar cambios reales.":"This lesson is educational practice. Always check official documentation before applying real changes."}</p></section>
    <nav className="academy-lesson-nav" aria-label={es?"Siguiente y anterior lección":"Previous and next lessons"}>
     {previous&&<Link href={academyPath(lang,previous.slug)}><span><ArrowLeft size={16} aria-hidden="true"/>{es?"Anterior":"Previous"}</span><strong>{previous.title[lang]}</strong></Link>}{next&&<Link href={academyPath(lang,next.slug)}><span>{es?"Siguiente lectura":"Next lesson"}<ArrowRight size={16} aria-hidden="true"/></span><strong>{next.title[lang]}</strong></Link>}{!next&&<Link href={base+"#lecciones"}><span>{es?"Ver todas las lecciones":"View all lessons"}<ArrowRight size={16} aria-hidden="true"/></span><strong>{es?"Volver a la academia":"Return to the academy"}</strong></Link>}
    </nav>
   </article>
  </div>
 </Frame>
}
