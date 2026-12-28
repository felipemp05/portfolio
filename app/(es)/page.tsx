import type { Metadata } from "next";
import Professional from "@/components/portfolio/professional";
export const metadata: Metadata = {
 title: "Felipe Muñoz | Desarrollo de software y soporte de aplicaciones",
 description: "Portafolio profesional de Felipe Muñoz, desarrollador frontend y soporte de aplicaciones en Colombia.",
 alternates: { canonical: "/", languages: { es: "/", en: "/en" } },
};
export default function Page() { return <Professional lang="es" />; }
