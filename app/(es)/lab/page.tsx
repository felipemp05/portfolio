import type { Metadata } from "next"
import Laboratory from "@/components/portfolio/laboratory"
export const metadata: Metadata = { title: "Laboratorio de proyectos | Felipe Muñoz", description: "Experimentos interactivos de diseño de videojuegos, automatización e interfaces.", alternates: { canonical: "/lab", languages: { es: "/lab", en: "/en/lab" } } }
export default function LabPage() { return <Laboratory lang="es" /> }
