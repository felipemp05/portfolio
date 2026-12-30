import Link from "next/link"
import {ArrowLeft} from "lucide-react"
import {labPath} from "@/lib/academy"
import type {Language} from "@/lib/academy"
import type {ReactNode} from "react"
import TechHeader from "@/components/navigation/tech-header"
import "./academy.css"

export default function Frame({lang,slug,news=false,children}:{lang:Language;slug?:string;news?:boolean;children:ReactNode}){
 const es=lang==="es"
 return <div className={"academy-site "+(news?"academy-news-page":"academy-learning-page")} lang={lang}>
  <a className="academy-skip" href="#academy-content">{es?"Ir al contenido":"Skip to content"}</a>
  <div className="academy-shell">
   <TechHeader lang={lang} active={news?"news":"academy"} slug={slug}/>
   <main id="academy-content" tabIndex={-1}>{children}</main>
   <footer className="academy-footer"><div><strong>{news?(es?"Noticias · fuentes · contexto":"News · sources · context"):(es?"Aprender · practicar · verificar":"Learn · practice · verify")}</strong><p>{news?(es?"Selección editorial fechada; consulta la fuente original.":"Dated editorial selection; check the original source."):(es?"Material introductorio. Practica con datos ficticios y consulta la documentación oficial.":"Introductory material. Practice with fictional data and check official documentation.")}</p></div><Link href={labPath(lang)}>{es?"Volver al laboratorio":"Back to the lab"}<ArrowLeft size={17} aria-hidden="true"/></Link></footer>
  </div>
 </div>
}
