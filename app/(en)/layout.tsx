import type { Metadata } from "next";
import "../globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://fmportfolio.vercel.app"),
  icons: { icon: "/icon.svg" },
  openGraph: { type:"website", siteName:"Felipe Muñoz", title:"Felipe Muñoz · Software developer", images:["/perfil.webp"] },
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang="en"><body>{children}</body></html>;
}
