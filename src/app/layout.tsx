import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Pravartana | Operations Club, IRMA", description: "Where operations thinking meets rural realities. The Operations Club of the Institute of Rural Management Anand.", metadataBase: new URL("https://pravartana-irma-website.vercel.app"), openGraph: { title: "Pravartana | Operations Club, IRMA", description: "Turning operational questions into real-world understanding.", type: "website" } };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
