import type { Metadata } from "next"
import Professional from "@/components/portfolio/professional"
const title="Felipe Muñoz | Software Development & Application Support"
const description="Felipe Muñoz's professional portfolio, frontend development and application support in Colombia."
export const metadata: Metadata = {
  title, description,
  alternates:{canonical:"/en",languages:{es:"/",en:"/en","x-default":"/"}},
  openGraph:{type:"website",siteName:"Felipe Muñoz",title,description,url:"/en",locale:"en_US",alternateLocale:["es_CO"],images:[{url:"/perfil.webp",alt:"Portrait of Felipe Muñoz"}]},
  twitter:{card:"summary",title,description,images:[{url:"/perfil.webp",alt:"Portrait of Felipe Muñoz"}]},
};
export default function Page(){ return <Professional lang="en" /> }
