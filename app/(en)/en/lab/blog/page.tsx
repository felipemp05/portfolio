import AcademyIndex from "@/components/academy/index"
import {academyMetadata} from "@/lib/academy"
export const metadata=academyMetadata("en")
export default function Page(){return <AcademyIndex lang="en"/>}
