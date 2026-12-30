import type { Metadata } from "next"
import Laboratory from "@/components/portfolio/laboratory"
const title="Project laboratory | Felipe Muñoz"
const description="Explore an IT incident simulator, local diagnostics tools, game design and automation. Interactive demos with fictional data."
export const metadata: Metadata = {
  title, description,
  alternates:{canonical:"/en/lab",languages:{es:"/lab",en:"/en/lab","x-default":"/lab"}},
  openGraph:{type:"website",siteName:"Felipe Muñoz",title,description,url:"/en/lab",locale:"en_US",alternateLocale:["es_CO"],images:[{url:"/perfil.webp",alt:"Portrait of Felipe Muñoz"}]},
  twitter:{card:"summary",title,description,images:[{url:"/perfil.webp",alt:"Portrait of Felipe Muñoz"}]},
};
export default function Page(){ return <Laboratory lang="en" /> }
