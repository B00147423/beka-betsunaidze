import "./globals.css";
import { Header, Footer } from "../components/Showcase";
export const metadata = {
 metadataBase:new URL("https://www.bekabetsunaidze.me"),
 title:{default:"Beka Betsunaidze | Software Developer",template:"%s | Beka Betsunaidze"},
 description:"Computing graduate in Dublin building backend, full-stack, mobile and real-time software. Explore selected projects and technical case studies.",
 openGraph:{type:"website",siteName:"Beka Betsunaidze",locale:"en_IE"}
};
export default function RootLayout({children}){
 return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" className="container">{children}</main><Footer/></body></html>;
}
