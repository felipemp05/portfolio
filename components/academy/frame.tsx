import Link from "next/link"
import {ArrowLeft, BookOpen, Globe2} from "lucide-react"
import {academyPath,labPath} from "@/lib/academy"
import type {Language} from "@/lib/academy"
import type {ReactNode} from "react"
import "./academy.css"
export default function Frame({lang,slug,children}:{lang:Language;slug?:string;children:ReactNode}){
 const es=lang==="es",other=es?"en":"es";
 return <div className="academy-site" lang={lang}>
  <a className="academy-skip" href="#academy-content">{es?"Ir al contenido":"Skip to content"}</a>
  <div className="academy-shell">
   <nav className="academy-nav" aria-label={es?"Navegación de la academia":"Academy navigation"}>
    <Link className="academy-brand" href={labPath(lang)}><span>FM<i>.</i></span><span>Felipe Muñoz<small>{es?"Laboratorio":"Laboratory"}</small></span></Link>
    <div className="academy-nav-links">
      <Link href={labPath(lang)}><ArrowLeft size={16} aria-hidden="true"/>{es?"Laboratorio":"Laboratory"}</Link>
      <Link href={academyPath(lang)} aria-current={slug?undefined:"page"}><BookOpen size={17} aria-hidden="true"/>{es?"Blog y academia":"Blog & academy"}</Link>
      <Link href={academyPath(other,slug)} hrefLang={other} lang={other}><Globe2 size={16} aria-hidden="true"/>{es?"English":"Español"}</Link>
    </div>
   </nav>
   <main id="academy-content" tabIndex={-1}>{children}</main>
   <footer className="academy-footer"><div><strong>{es?"Aprender · practicar · verificar":"Learn · practice · verify"}</strong><p>{es?"Material introductorio y editorial. No sustituye formación, documentación oficial ni validación en tu entorno.":"Introductory editorial learning material. It does not replace training, official documentation or validation in your environment."}</p></div><Link href={labPath(lang)}>{es?"Volver al laboratorio":"Back to the lab"}<ArrowLeft size={17} aria-hidden="true"/></Link></footer>
  </div>
 </div>
}
