import Link from "next/link"
import {BookOpen,FlaskConical,Globe2,Newspaper} from "lucide-react"
import "./tech-header.css"

export type TechSection="lab"|"academy"|"news"
type Language="es"|"en"
export function sectionPath(lang:Language,section:TechSection){
 const lab=lang==="es"?"/lab":"/en/lab"
 return section==="lab"?lab:section==="academy"?lab+"/blog":lab+"/blog/"+(lang==="es"?"noticias":"news")
}
export default function TechHeader({lang,active,slug}:{lang:Language;active:TechSection;slug?:string}){
 const es=lang==="es",other=es?"en":"es";
 const items=[{key:"lab" as const,label:es?"Laboratorio":"Lab",icon:FlaskConical},{key:"academy" as const,label:es?"Academia":"Academy",icon:BookOpen},{key:"news" as const,label:es?"Noticias":"News",icon:Newspaper}];
 return <header className="tech-header">
  <div className="tech-header-top">
   <Link href={es?"/":"/en"} className="tech-brand" aria-label={es?"Felipe Muñoz, portafolio":"Felipe Muñoz, portfolio"}><span>FM<i>.</i></span><span>Felipe Muñoz</span></Link>
   <div className="tech-header-tools"><Link className="tech-portfolio" href={es?"/":"/en"}>{es?"Portafolio":"Portfolio"}</Link><Link className="tech-language" href={sectionPath(other,active)+(active==="academy"&&slug?"/"+slug:"")} hrefLang={other} lang={other} aria-label={es?"Read in English":"Leer en español"}><Globe2 size={16} aria-hidden="true"/><span>{es?"EN":"ES"}</span></Link></div>
  </div>
  <nav className="tech-section-nav" aria-label={es?"Secciones del espacio tecnológico":"Technology sections"}>
   {items.map(item=>{const Icon=item.icon;return <Link key={item.key} className={"tech-section-link "+(active===item.key?"tech-section-active":"")} href={sectionPath(lang,item.key)} aria-current={active===item.key?(slug?"location":"page"):undefined}><Icon size={18} aria-hidden="true"/><span>{item.label}</span></Link>})}
  </nav>
 </header>
}
