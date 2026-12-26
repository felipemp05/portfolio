import type { Metadata } from "next";
import Professional from "@/components/portfolio/professional";
export const metadata: Metadata = {
 title: "Felipe Muñoz | Software Development & Application Support",
 description: "Felipe Muñoz's professional portfolio, frontend development and application support in Colombia.",
 alternates: { canonical: "/en", languages: { es: "/", en: "/en" } },
};
export default function Page() { return <Professional lang="en" />; }
