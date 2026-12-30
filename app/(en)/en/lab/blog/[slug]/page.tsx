import {notFound} from "next/navigation"
import AcademyArticle from "@/components/academy/article"
import {academyMetadata,getLesson,LESSONS} from "@/lib/academy"
type PageProps={params:Promise<{slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return LESSONS.map(lesson=>({slug:lesson.slug}))}
export async function generateMetadata({params}:PageProps){const {slug}=await params;const lesson=getLesson(slug);if(!lesson)notFound();return academyMetadata("en",lesson)}
export default async function Page({params}:PageProps){const {slug}=await params;const lesson=getLesson(slug);if(!lesson)notFound();return <AcademyArticle lang="en" lesson={lesson}/>}
