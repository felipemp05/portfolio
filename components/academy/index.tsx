import Link from "next/link"
import {ArrowUpRight,BookOpen,FlaskConical,Newspaper} from "lucide-react"
import {academyPath,cardsFor,CATEGORIES,CATEGORY_IDS} from "@/lib/academy"
import type {Language} from "@/lib/academy"
import {sectionPath} from "@/components/navigation/tech-header"
import Frame from "./frame"
import Catalog from "./catalog"

export default function AcademyIndex({lang}:{lang:Language}) {
 const es=lang==="es",base=academyPath(lang),cards=cardsFor(lang)
 const categories=CATEGORY_IDS.map(id=>({id,label:CATEGORIES[id].label[lang],description:CATEGORIES[id].description[lang]}))
 return <Frame lang={lang}>
  <header className="academy-learning-hero">
   <p className="academy-kicker"><BookOpen size={17} aria-hidden="true"/>{es?"APRENDE A TU RITMO":"LEARN AT YOUR PACE"}</p>
   <h1>{es?"Academia tecnológica":"Technology academy"}</h1>
   <p className="academy-lede">{es?"Entiende la teoría y ponla en práctica, desde cero.":"Understand the theory and put it into practice, from scratch."}</p>
   <p className="academy-learning-meta">{cards.length} {es?"lecciones · Inicial a técnico aplicado":"lessons · Beginner to applied"}</p>

  </header>
  <section id="lecciones" className="academy-learning-catalog" aria-labelledby="academy-lessons-heading">
    <h2 id="academy-lessons-heading">{es?"Elige un tema":"Choose a topic"}</h2>
    <p className="academy-section-desc">{es?"Abre una ruta para ver sus lecciones.":"Open a learning path to see its lessons."}</p>
    <Catalog lang={lang} items={cards} categories={categories} base={base}/>
   <details className="academy-how"><summary><FlaskConical size={17} aria-hidden="true"/>{es?"Cómo aprender aquí":"How to learn here"}</summary><p>{es?"Lee una explicación, experimenta en el microlaboratorio y comprueba tus respuestas. No necesitas instalar nada ni crear una cuenta.":"Read an explanation, experiment in the micro-lab and check your answers. No installation or account is needed."}</p></details>
  </section>
  <aside className="academy-related">
   <div id="boletin"><span id="noticias"/><Newspaper size={20} aria-hidden="true"/><div><strong>{es?"¿Quieres estar al día?":"Want to stay up to date?"}</strong><p>{es?"Consulta el blog de noticias y sus fuentes.":"Read the news blog and its sources."}</p></div></div>
   <Link href={sectionPath(lang,"news")} className="academy-related-link">{es?"Ir a Noticias":"Go to News"}<ArrowUpRight size={16} aria-hidden="true"/></Link>
  </aside>
 </Frame>
}
