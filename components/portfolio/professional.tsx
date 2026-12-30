import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ArrowRight, Download, Github, MapPin, FlaskConical, Code2, Server, Workflow } from "lucide-react";
import ContactPanel from "@/components/portfolio/contact-panel";
import "./professional.css";

type Lang = "es" | "en";
const copy = {
 es: {
   nav: ["Inicio", "Experiencia", "Proyectos", "Contacto"],
   skip: "Ir al contenido", cv: "CV público", lab: "Laboratorio", location: "Colombia · Trabajo remoto",
   role: "Desarrollador de software / Soporte de aplicaciones",
   intro: "Construyo interfaces que simplifican el trabajo y ayudo a que los sistemas que las sostienen funcionen de forma fiable.",
   introDetail: "Mi experiencia combina desarrollo frontend con soporte técnico de segundo nivel, resolución de incidencias y automatización.",
   work: "Ver experiencia", contact: "Hablemos", portrait: "Retrato de Felipe Muñoz",
   facts: [["1,5+ años", "En desarrollo de software"], ["25+ clínicas", "En mi experiencia de soporte L2"], ["React · TypeScript", "Tecnologías principales"]],
   casesTitle: "Del problema a la solución.", casesLabel: "01 / Trabajo seleccionado",
   casesIntro: "Tres ámbitos de trabajo que muestran cómo conecto el desarrollo, la operación y la automatización.",
   cases: [
      { number: "01", category: "Desarrollo · Experiencia profesional", title: "Sistemas de gestión", summary: "Interfaces para dos sistemas de gestión, uno de una tienda departamental y otro universitario.", details: "Desarrollo frontend en React y TypeScript, consumo de APIs REST en Laravel, validación con Postman y documentación técnica.", tools: ["React", "TypeScript", "Laravel", "Postman"], visual: "Sistemas", visualSub: "Interfaz / API / Datos", caption: "Esquema ilustrativo · No muestra datos ni pantallas de clientes." },
      { number: "02", category: "Operación · Experiencia profesional", title: "Soporte de aplicaciones", summary: "Atención de incidencias y coordinación de soporte L2 para más de 25 clínicas.", details: "Diagnóstico de fallos, gestión de tickets y escalamiento con proveedores; soporte a usuarios, equipos y aplicaciones.", tools: ["SQL", "Ticketing", "GLPI (laboratorio)", "PowerShell"], visual: "Operación", visualSub: "Incidencia / Diagnóstico / Resolución", caption: "Flujo de trabajo ilustrativo · Sin información operativa real." },
      { number: "03", category: "Automatización · Prototipos", title: "IA y herramientas locales", summary: "Exploración de asistentes y herramientas que puedan ejecutarse localmente.", details: "Experimentación con tres modelos locales, ComfyUI y automatización con PowerShell; laboratorio de servicios usando Docker.", tools: ["Docker", "PowerShell", "IA local", "ComfyUI"], visual: "Automatización", visualSub: "Entrada / Proceso / Salida", caption: "Diagrama conceptual · Prototipos, no despliegues de producción." },
   ],
   expLabel: "02 / Trayectoria", expTitle: "Experiencia profesional", expIntro: "Desarrollo soluciones y también trabajo en el otro lado de la pantalla: donde las aplicaciones tienen que responder.",
   jobs: [
      {company:"Tica Solutions", role:"Desarrollo frontend", period:"Mar 2025 — Actualidad", desc:"React, TypeScript y shadcn/ui en dos sistemas de gestión. Integración con APIs de Laravel, pruebas con Postman, Docker, documentación Docusaurus y trabajo con Scrum/Jira."},
      {company:"Almotores SAS", role:"Soporte de TI", period:"Sep 2026 — Actualidad", desc:"Soporte a usuarios, equipos y aplicaciones. Laboratorio de GLPI y cPanel con Docker; desarrollo de un agente PowerShell."},
      {company:"Oyarce Group", role:"Soporte técnico L2", period:"Ago 2025 — Sep 2026", desc:"Coordinación de personal, incidencias, ticketing y proveedores en inglés para más de 25 clínicas. Exploración de tres modelos locales y ComfyUI."},
      {company:"E-com", role:"Soporte técnico L2", period:"Mar 2023 — Sep 2023", desc:"Resolución de incidencias de E-force para facturación; consultas y revisión de código en PHP, PostgreSQL, HTML y SMARTY."},
   ],
   edu:"Formación", degree:"Tecnología en Sistemas de Información", university:"Universidad del Valle · 2023", english:"Inglés técnico intermedio",
   tech:"Herramientas de trabajo", techGroups:[["Frontend","React, TypeScript, shadcn/ui"],["Integración","REST APIs, Postman, SQL"],["Operación","Docker, PowerShell, Docusaurus, Jira"]],
   labLabel:"03 / Fuera del trabajo", labTitle:"Un espacio para experimentar.", labText:"El laboratorio reúne exploraciones creativas y prototipos independientes del trabajo profesional.", labCta:"Explorar laboratorio",
   contactLabel:"04 / Contacto", contactTitle:"Conversemos.", contactText:"Me interesa participar en proyectos de desarrollo de software y soporte de aplicaciones. Puedes conocer mi trabajo público en GitHub y descargar mi hoja de vida.", github:"Perfil de GitHub", footer:"Desarrollo de software · Soporte de aplicaciones"
 },
 en: {
   nav: ["Home", "Experience", "Projects", "Contact"],
   skip: "Skip to content", cv: "Public résumé", lab: "Lab", location: "Colombia · Remote work",
   role: "Software Developer / Application Support",
   intro: "I build interfaces that make work simpler and help keep the systems behind them running reliably.",
   introDetail: "My experience combines frontend development with second-level technical support, incident resolution and automation.",
   work: "View experience", contact: "Get in touch", portrait: "Portrait of Felipe Muñoz",
   facts: [["1.5+ years", "In software development"], ["25+ clinics", "In my L2 support experience"], ["React · TypeScript", "Core technologies"]],
   casesTitle: "From problem to solution.", casesLabel: "01 / Selected work",
   casesIntro: "Three areas of work that show how I connect development, operations and automation.",
   cases: [
      { number: "01", category: "Development · Professional experience", title: "Management systems", summary: "Interfaces for two management systems, one for a department store and another for a university.", details: "Frontend development with React and TypeScript, Laravel REST API integration, validation with Postman and technical documentation.", tools: ["React", "TypeScript", "Laravel", "Postman"], visual: "Systems", visualSub: "Interface / API / Data", caption: "Illustrative diagram · No client data or screenshots." },
      { number: "02", category: "Operations · Professional experience", title: "Application support", summary: "Incident resolution and L2 support coordination for more than 25 clinics.", details: "Troubleshooting, ticket management and provider escalation; support for users, devices and applications.", tools: ["SQL", "Ticketing", "GLPI (lab)", "PowerShell"], visual: "Operations", visualSub: "Incident / Diagnosis / Resolution", caption: "Illustrative workflow · No real operational data." },
      { number: "03", category: "Automation · Prototypes", title: "AI and local tools", summary: "Exploring assistants and tools that can run locally.", details: "Experiments with three local models, ComfyUI and PowerShell automation; a Docker-based services lab.", tools: ["Docker", "PowerShell", "Local AI", "ComfyUI"], visual: "Automation", visualSub: "Input / Process / Output", caption: "Concept diagram · Prototypes, not production deployments." },
   ],
   expLabel: "02 / Career", expTitle: "Professional experience", expIntro: "I build solutions and also work on the other side of the screen: where applications need to deliver.",
   jobs: [
      {company:"Tica Solutions", role:"Frontend development", period:"Mar 2025 — Present", desc:"React, TypeScript and shadcn/ui across two management systems. Laravel API integration, Postman testing, Docker, Docusaurus documentation and Scrum/Jira workflows."},
      {company:"Almotores SAS", role:"IT support", period:"Sep 2026 — Present", desc:"Support for users, devices and applications. A GLPI and cPanel lab with Docker; development of a PowerShell agent."},
      {company:"Oyarce Group", role:"L2 technical support", period:"Aug 2025 — Sep 2026", desc:"Staff coordination, incident resolution, ticketing and English-language provider communication for over 25 clinics. Exploration of three local models and ComfyUI."},
      {company:"E-com", role:"L2 technical support", period:"Mar 2023 — Sep 2023", desc:"Incident resolution for E-force billing software; queries and code review in PHP, PostgreSQL, HTML and SMARTY."},
   ],
   edu:"Education", degree:"Information Systems Technology", university:"Universidad del Valle · 2023", english:"Intermediate technical English",
   tech:"Tools I work with", techGroups:[["Frontend","React, TypeScript, shadcn/ui"],["Integration","REST APIs, Postman, SQL"],["Operations","Docker, PowerShell, Docusaurus, Jira"]],
   labLabel:"03 / Beyond work", labTitle:"A space for experiments.", labText:"The lab gathers creative explorations and prototypes, separate from my professional work.", labCta:"Explore the lab",
   contactLabel:"04 / Contact", contactTitle:"Let's connect.", contactText:"I'm interested in software development and application support projects. Explore my public work on GitHub or download my résumé.", github:"GitHub profile", footer:"Software development · Application support"
 }
} as const;

const icons = [Code2, Server, Workflow];
function CaseGraphic({ index, label, sub }: { index: number; label: string; sub: string }) {
 const Icon = icons[index];
 return <div className={`pf-graphic pf-graphic-${index + 1}`} aria-hidden="true">
   <div className="pf-graphic-header"><Icon size={20}/><span>FM / {label}</span><span className="pf-graphic-number">0{index+1}</span></div>
   {index === 0 ? <div className="pf-mock"><div className="pf-mock-top"><i/><i/><i/></div><div className="pf-mock-body"><div className="pf-mock-sidebar"><i/><i/><i/><i/></div><div className="pf-mock-content"><div className="pf-mock-bars"><i/><i/><i/></div><div className="pf-mock-table"><i/><i/><i/></div></div></div></div>
   : index===1 ? <div className="pf-network"><div className="pf-network-root"><Server size={30}/></div><div className="pf-network-line"/><div className="pf-network-children"><span><i/><i/></span><span><i/><i/></span><span><i/><i/></span></div></div>
   : <div className="pf-flow"><span><i/><i/></span><ArrowRight size={20}/><span className="pf-flow-core"><Workflow size={33}/></span><ArrowRight size={20}/><span><i/><i/></span></div>}
   <div className="pf-graphic-footer">{sub}</div>
 </div>
}

export default function Professional({lang}: {lang: Lang}) {
 const t = copy[lang];
 const labHref = lang==="es" ? "/lab" : "/en/lab";
 return <div className="pf-professional" lang={lang}>
   <a className="pf-skip" href="#contenido">{t.skip}</a>
   <header className="pf-header"><div className="pf-container pf-head-inner">
     <Link className="pf-brand" href={lang==="es"?"/":"/en"} aria-label="Felipe Muñoz"><span className="pf-monogram">FM<span>.</span></span><span className="pf-brand-name">Felipe Muñoz</span></Link>
     <nav className="pf-nav" aria-label={lang==="es"?"Navegación principal":"Main navigation"}>{["inicio","experiencia","proyectos","contacto"].map((id,i)=><a key={id} href={`#${id}`}>{t.nav[i]}</a>)}</nav>
     <div className="pf-head-actions"><Link className="pf-language" href={lang==="es"?"/en":"/"} hrefLang={lang==="es"?"en":"es"} aria-label={lang==="es"?"View portfolio in English":"Ver portafolio en español"}><span className={lang==="es"?"pf-active-lang":""}>ES</span><span aria-hidden="true">/</span><span className={lang==="en"?"pf-active-lang":""}>EN</span></Link><a className="pf-download-small" href={lang==="es"?"/cv-publico.pdf":"/resume-public.pdf"} download><Download size={17} aria-hidden="true"/><span>{t.cv}</span></a></div>
   </div></header>
   <main id="contenido" tabIndex={-1}>
     <section className="pf-container pf-hero" id="inicio">
       <div className="pf-hero-copy"><div className="pf-location"><MapPin size={15} aria-hidden="true"/>{t.location}</div><h1>Felipe<br/>Muñoz<span>.</span></h1><p className="pf-role">{t.role}</p><p className="pf-intro">{t.intro}</p><p className="pf-muted pf-intro-detail">{t.introDetail}</p><div className="pf-cta-row"><a className="pf-button" href="#experiencia">{t.work}<ArrowDown size={18} aria-hidden="true"/></a><a className="pf-link" href="#contacto">{t.contact}<ArrowUpRight size={18} aria-hidden="true"/></a></div></div>
       <figure className="pf-portrait"><div className="pf-portrait-frame"><Image src="/perfil.webp" alt={t.portrait} fill sizes="(max-width: 720px) 88vw, (max-width: 1000px) 42vw, 440px" priority /></div><figcaption><span>FELIPE MUÑOZ</span><Link href={labHref}>{t.lab} <ArrowUpRight size={15} aria-hidden="true"/></Link></figcaption></figure>
     </section>
     <div className="pf-container pf-facts">{t.facts.map(([fact,label])=><div key={fact}><strong>{fact}</strong><span>{label}</span></div>)}</div>
     <section className="pf-section pf-container" id="proyectos"><div className="pf-section-label">{t.casesLabel}</div><div className="pf-section-heading"><h2>{t.casesTitle}</h2><p>{t.casesIntro}</p></div><div className="pf-case-list">{t.cases.map((item,index)=><article className="pf-case" key={item.number}><div><CaseGraphic index={index} label={item.visual} sub={item.visualSub}/><p className="pf-caption">{item.caption}</p></div><div className="pf-case-copy"><div className="pf-case-category">{item.category}</div><h3>{item.title}</h3><p className="pf-case-summary">{item.summary}</p><p className="pf-muted">{item.details}</p><ul className="pf-tags">{item.tools.map(tool=><li key={tool}>{tool}</li>)}</ul>{index===1&&<Link className="pf-link pf-case-lab-link" href={labHref+"#it-support"}>{lang==="es"?"Explorar simulador de soporte TI":"Explore the IT support simulator"}<ArrowUpRight size={17} aria-hidden="true"/></Link>}</div></article>)}</div></section>
     <section className="pf-experience" id="experiencia"><div className="pf-container pf-section"><div className="pf-section-label">{t.expLabel}</div><div className="pf-section-heading"><h2>{t.expTitle}</h2><p>{t.expIntro}</p></div><div className="pf-experience-grid"><div className="pf-jobs">{t.jobs.map(job=><article key={job.company} className="pf-job"><div className="pf-job-time">{job.period}</div><div><h3>{job.company}</h3><p className="pf-job-role">{job.role}</p><p className="pf-muted">{job.desc}</p></div></article>)}</div><aside className="pf-aside"><div><h3>{t.edu}</h3><strong>{t.degree}</strong><p>{t.university}</p><p>{t.english}</p></div><div><h3>{t.tech}</h3>{t.techGroups.map(([group,tools])=><div className="pf-tool-group" key={group}><strong>{group}</strong><p>{tools}</p></div>)}</div></aside></div></div></section>
     <section className="pf-container pf-lab"><div><div className="pf-section-label">{t.labLabel}</div><h2>{t.labTitle}</h2><p>{t.labText}</p></div><Link className="pf-link" href={labHref}><FlaskConical size={21} aria-hidden="true"/>{t.labCta}<ArrowUpRight size={19} aria-hidden="true"/></Link></section>
     <section className="pf-contact" id="contacto"><div className="pf-container pf-contact-inner"><div><div className="pf-section-label">{t.contactLabel}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><div className="pf-contact-actions"><a className="pf-button" href="https://github.com/felipemp05"><Github size={20} aria-hidden="true"/>{t.github}<ArrowUpRight size={18} aria-hidden="true"/></a><a className="pf-contact-download" href={lang==="es"?"/cv-publico.pdf":"/resume-public.pdf"} download><Download size={18} aria-hidden="true"/>{t.cv}</a></div><div className="pf-contact-panel"><ContactPanel lang={lang}/></div></div></section>
   </main>
   <footer className="pf-container pf-footer"><span><strong>FM.</strong> {t.footer}</span><a href="#inicio">{lang==="es"?"Volver arriba":"Back to top"} ↑</a></footer>
 </div>
}
