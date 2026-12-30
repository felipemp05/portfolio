import AcademyNews from "@/components/academy/news"
import {newsMetadata} from "@/lib/academy"

export const metadata=newsMetadata("en")
export default function Page(){return <AcademyNews lang="en"/>}
