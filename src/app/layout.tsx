import type { Metadata } from "next";import "./globals.css";
export const metadata:Metadata={title:"Site Forge — Forge exceptional digital experiences",description:"A no-key creative studio for generating and editing responsive multi-page websites from a brief."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}