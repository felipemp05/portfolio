import AcademyNews from "@/components/academy/news"
import {newsMetadata} from "@/lib/academy"

export const metadata=newsMetadata("es")
export default function Page(){return <AcademyNews lang="es"/>}
