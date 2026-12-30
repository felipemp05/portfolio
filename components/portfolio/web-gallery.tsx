import { ArrowUpRight, Building2, Leaf, Recycle } from "lucide-react"
import { visibleWebProjects } from "@/lib/web-projects.mjs"
import type { ProjectLang } from "@/lib/web-projects.mjs"
import "./web-gallery.css"

const icons = { acs:Building2, essencia:Leaf, bioruta:Recycle }

export default function WebGallery({lang}:{lang:ProjectLang}) {
  const opens=lang==="es"?"Abre en una pestaña nueva":"Opens in a new tab"
  return <section className="lab-web-gallery" aria-label={lang==="es"?"Proyectos web seleccionados":"Selected web projects"}>
    <div className="lab-web-grid">
      {visibleWebProjects().map(project=>{
        const t=project[lang], Icon=icons[project.id]
        return <article key={project.id} className={"lab-web-card lab-web-"+project.id} aria-labelledby={"web-project-"+project.id}>
          <div className="lab-web-card-top">
            <span className="lab-web-icon"><Icon size={25} aria-hidden="true"/></span>
            <div><p className="lab-web-category">{t.category}</p><span className="lab-web-domain">{project.domain}</span></div>
            <span className={"lab-web-badge"+(project.temporary?" temporary":"")}>{t.status}</span>
          </div>
          <h4 id={"web-project-"+project.id}>{project.name}</h4>
          <p className="lab-web-description">{t.description}</p>
          <ul className="lab-web-features">{t.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
          <p className="lab-web-note">{t.note}</p>
          <div className="lab-web-links">{project.links.map(link=><a key={link.href} href={link.href} target="_blank" rel={"noopener noreferrer"+(link.nofollow?" nofollow":"")} aria-label={link[lang]+" · "+project.name+" · "+opens}>{link[lang]}<ArrowUpRight size={17} aria-hidden="true"/></a>)}</div>
        </article>
      })}
    </div>
    <p className="lab-web-caption">{opens}.</p>
  </section>
}
