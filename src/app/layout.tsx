import type { Metadata } from "next";import "./globals.css";
export const metadata:Metadata={title:"Site Forge — Forge exceptional digital experiences",description:"An AI-powered creative studio for building art-directed websites from a client brief."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}