import Link from "next/link"
import {ArrowDown, ArrowUpRight, BookOpen, CheckCircle2, Clock3, Compass, Newspaper, Terminal} from "lucide-react"
import {academyPath, cardsFor, CATEGORIES, CATEGORY_IDS, EDITION_DATE, formatEditorialDate, NEWS, NEWS_CATEGORIES} from "@/lib/academy"
import type {Language} from "@/lib/academy"
import Frame from "./frame"
import Catalog from "./catalog"

export default function AcademyIndex({lang}:{lang:Language}) {
 const es=lang==="es",base=academyPath(lang),cards=cardsFor(lang);
 const categories=CATEGORY_IDS.map(id=>({id,label:CATEGORIES[id].label[lang],description:CATEGORIES[id].description[lang]}));
 const guide=es?[["Lee una idea","Entiende el término con una analogía."],["Mira el ejemplo","Observa los pasos y el resultado esperado."],["Prueba el microlab","Experimenta, responde y recibe feedback."]]:[["Read one idea","Understand the term through an analogy."],["See the example","Follow the steps and expected result."],["Try the micro-lab","Experiment, answer and get feedback."]];
 return <Frame lang={lang}>
  <header className="academy-hero">
   <div><p className="academy-kicker"><span className="academy-dot"/> {es?"LABORATORIO / APRENDIZAJE INICIAL":"LABORATORY / BEGINNER LEARNING"}</p><h1>{es?"Aprende tecnología":"Build your technology"}<br/><em>{es?"desde los cimientos.":"foundations."}</em></h1>
    <p className="academy-lede">{es?"Lecciones cortas y prácticas, sin suponer conocimientos previos. De la seguridad de tus cuentas al uso responsable de IA en el desarrollo.":"Short, practical lessons that assume no prior knowledge. From protecting your accounts to responsibly using AI in development."}</p>
    <div className="academy-hero-actions"><a className="academy-button" href="#lecciones">{es?"Explorar lecciones":"Explore lessons"}<ArrowDown size={18} aria-hidden="true"/></a><a className="academy-text-link" href="#boletin">{es?"Boletín y repositorios":"News & repositories"}<Newspaper size={18} aria-hidden="true"/></a></div>
    <div className="academy-edition"><Clock3 size={15} aria-hidden="true"/>{es?"Edición inicial ·":"First edition ·"} <time dateTime={EDITION_DATE}>{formatEditorialDate(EDITION_DATE,lang)}</time><span>· {cards.length} {es?"lecciones":"lessons"}</span></div>
   </div>
   <aside className="academy-guide"><div className="academy-guide-top"><Compass size={24} aria-hidden="true"/><span>{es?"TU RUTA DE APRENDIZAJE":"YOUR LEARNING PATH"}</span></div><h2>{es?"Una idea a la vez.":"One idea at a time."}</h2><ol>{guide.map(([title,body],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{title}</strong><p>{body}</p></div></li>)}</ol><p className="academy-guide-note"><CheckCircle2 size={18} aria-hidden="true"/>{es?"Ejemplos seguros y fuentes para profundizar.":"Safe examples and sources for further study."}</p></aside>
  </header>
  <section id="lecciones" className="academy-section" aria-labelledby="academy-lessons-heading">
    <p className="academy-kicker"><BookOpen size={17} aria-hidden="true"/> {es?"01 / ACADEMIA":"01 / ACADEMY"}</p><h2 id="academy-lessons-heading">{es?"Elige por dónde empezar.":"Choose where to begin."}</h2><p className="academy-section-desc">{es?"Filtra por tema, busca una palabra o sigue el orden sugerido. Cada lección contiene explicaciones, un microlaboratorio interactivo, preguntas y lecturas de referencia.":"Filter by topic, search for a word or follow the suggested order. Each lesson includes explanations, an interactive micro-lab, questions and reference reading."}</p>
    <Catalog lang={lang} items={cards} categories={categories} base={base}/>
  </section>
  <section id="boletin" className="academy-section academy-news" aria-labelledby="academy-news-heading"><p className="academy-kicker"><Newspaper size={17} aria-hidden="true"/> {es?"02 / BOLETÍN CURADO":"02 / CURATED BULLETIN"}</p><h2 id="academy-news-heading">{es?"Entérate y explora.":"Stay informed and explore."}</h2><p className="academy-section-desc">{es?"Noticias y proyectos abiertos seleccionados para entender qué está cambiando. No es un feed en tiempo real. Consulta la fecha y abre la fuente original.":"Selected news and open projects to help understand what's changing. Not a real-time feed. Check the date and open the original source."}</p>
   <div className="academy-bulletin-label"><span className="academy-dot"/>{es?"Selección editorial revisada el":"Editorial selection reviewed on"} <time dateTime={EDITION_DATE}>{formatEditorialDate(EDITION_DATE,lang)}</time></div>
   <div className="academy-news-grid">{NEWS.map(item=><article key={item.id} className="academy-news-card"><div className="academy-news-meta"><span>{NEWS_CATEGORIES[item.category][lang]}</span><time dateTime={item.date}>{formatEditorialDate(item.date,lang)}</time></div><h3>{item.title[lang]}</h3><p>{item.summary[lang]}</p><div className="academy-why"><strong>{es?"Por qué te interesa":"Why it matters"}</strong><p>{item.why[lang]}</p></div><a className="academy-source-link" href={item.source.url} target="_blank" rel="noopener noreferrer">{es?"Fuente":"Source"}: {item.source.title}<ArrowUpRight size={16} aria-hidden="true"/><span className="academy-visually-hidden"> {es?"(nueva pestaña)":"(new tab)"}</span></a></article>)}</div>
  </section>
  <section className="academy-next"><Terminal size={24} aria-hidden="true"/><div><h2>{es?"Practicar también es aprender.":"Practice is part of learning."}</h2><p>{es?"Después de una lección, prueba los experimentos del laboratorio. Son demostraciones aisladas con información ficticia.":"After a lesson, try the lab experiments. They are isolated demonstrations with fictional data."}</p></div><Link className="academy-button" href={es?"/lab#it-support":"/en/lab#it-support"}>{es?"Probar soporte TI":"Try IT support"}<ArrowUpRight size={17} aria-hidden="true"/></Link></section>
 </Frame>
}
