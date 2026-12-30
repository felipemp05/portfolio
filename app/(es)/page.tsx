import type { Metadata } from "next"
import Professional from "@/components/portfolio/professional"
const title="Felipe Muñoz | Desarrollo de software y soporte de aplicaciones"
const description="Portafolio profesional de Felipe Muñoz, desarrollador frontend y soporte de aplicaciones en Colombia."
export const metadata: Metadata = {
  title, description,
  alternates:{canonical:"/",languages:{es:"/",en:"/en","x-default":"/"}},
  openGraph:{type:"website",siteName:"Felipe Muñoz",title,description,url:"/",locale:"es_CO",alternateLocale:["en_US"],images:[{url:"/perfil.webp",alt:"Retrato de Felipe Muñoz"}]},
  twitter:{card:"summary",title,description,images:[{url:"/perfil.webp",alt:"Retrato de Felipe Muñoz"}]},
};
export default function Page(){ return <Professional lang="es" /> }
