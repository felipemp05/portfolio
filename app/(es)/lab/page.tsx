import type { Metadata } from "next"
import Laboratory from "@/components/portfolio/laboratory"
const title="Laboratorio de proyectos | Felipe Muñoz"
const description="Prueba un simulador de soporte TI, herramientas de diagnóstico local, diseño de videojuegos y automatización. Demos interactivas sin datos reales."
export const metadata: Metadata = {
  title, description,
  alternates:{canonical:"/lab",languages:{es:"/lab",en:"/en/lab","x-default":"/lab"}},
  openGraph:{type:"website",siteName:"Felipe Muñoz",title,description,url:"/lab",locale:"es_CO",alternateLocale:["en_US"],images:[{url:"/perfil.webp",alt:"Retrato de Felipe Muñoz"}]},
  twitter:{card:"summary",title,description,images:[{url:"/perfil.webp",alt:"Retrato de Felipe Muñoz"}]},
};
export default function Page(){ return <Laboratory lang="es" /> }
