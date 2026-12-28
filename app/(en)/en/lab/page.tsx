import type { Metadata } from "next"
import Laboratory from "@/components/portfolio/laboratory"
export const metadata: Metadata = { title: "Project laboratory | Felipe Muñoz", description: "Interactive experiments in game design, automation and interfaces.", alternates: { canonical: "/en/lab", languages: { es: "/lab", en: "/en/lab" } } }
export default function LabPage() { return <Laboratory lang="en" /> }
