import Link from "next/link";
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, MapPin, Layers3, Network, Smartphone } from "lucide-react";
export const social = { github:"https://github.com/B00147423", linkedin:"https://www.linkedin.com/in/beka-betsunaidze-76b612292", email:"mailto:betsunaidzeb@gmail.com" };
export function Header(){
 return <header className="site-header"><div className="container nav">
  <Link href="/" className="brand"><span className="brand-mark">B.</span><span>Beka Betsunaidze</span></Link>
  <nav aria-label="Main navigation"><Link href="/#projects">Projects</Link><Link href="/about">About</Link><Link href="/resume">Experience</Link></nav>
  <a className="nav-contact" href={social.email}>Contact <ArrowUpRight size={15}/></a>
 </div></header>;
}
export function Footer(){
 return <footer><div className="container footer"><div><strong>Beka Betsunaidze</strong><p><MapPin size={14}/> Dublin, Ireland</p></div><div className="social"><a href={social.github} aria-label="GitHub"><Github size={19}/><span>GitHub</span></a><a href={social.linkedin} aria-label="LinkedIn"><Linkedin size={19}/><span>LinkedIn</span></a><a href={social.email}><Mail size={19}/><span>Email</span></a></div></div></footer>;
}
export function Tags({items}){return <ul className="tags" aria-label="Technologies">{items.map(x=><li key={x}>{x}</li>)}</ul>}
const flows = {
 tracket:[["React Native / Expo","Data requests","Supabase"],["Supabase","SQL data access","PostgreSQL"]],
 guessio:[["Browser client","REST / OAuth","FastAPI"],["Browser client","WebSocket events","Game server"],["Game server","Join / guess commands","Twitch IRC"],["FastAPI","SQL","PostgreSQL"]],
 jigsaw:[["Browser clients","WebSocket messages","Django Channels"],["Django application","Session / score persistence","PostgreSQL"]],
 tile2dengine:[["ImGui editor","Scene edits","Scene state"],["Scene state","Render data","OpenGL renderer"],["Scene state","Save / load","Serialization"]]
};
export function Diagram({project,compact=false}){
 const Icon=project.slug==="tile2dengine"?Layers3:project.slug==="tracket"?Smartphone:Network;
 return <div className={"diagram "+(compact?"diagram-compact":"")} aria-label={project.name+" architecture diagram"}>
  <div className="diagram-caption"><Icon size={16}/> Architecture overview</div>
  <ol>{project.diagram.map(([title,desc])=><li key={title}><div><strong>{title}</strong><small>{desc}</small></div></li>)}</ol>
  {!compact&&<ul className="flow-list" aria-label="System connections">{flows[project.slug].map(([from,relation,to])=><li key={from+to}><strong>{from}</strong><span>{relation} <ArrowRight size={14}/></span><strong>{to}</strong></li>)}</ul>}
 </div>
}
// The image URLs are authentic public Play Store assets or original repository screenshots.
// Native images avoid requiring a third-party host allowlist in Next configuration.
/* eslint-disable @next/next/no-img-element */
export function ProjectMedia({project}){
 if(project.slug==="tracket")return <div className="project-media phone-media">{project.images.slice(0,3).map(([src,alt])=><img key={src} src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer"/>)}</div>;
 if(project.images.length)return <div className="project-media screen-media"><img src={project.images[0][0]} alt={project.images[0][1]} loading="lazy"/></div>;
 return <div className="project-media diagram-media"><Diagram project={project} compact/></div>;
}
export function ProjectCard({project}){
 return <article className="project-card">
  <Link href={"/projects/"+project.slug} className="media-link" aria-label={"Explore "+project.name}><ProjectMedia project={project}/></Link>
  <div className="card-content"><div className="card-meta"><span>{project.category}</span><span className={project.slug==="tracket"?"published":"project-status"}>{project.status}</span></div>
  <h3><Link href={"/projects/"+project.slug}>{project.name}<ArrowUpRight size={23}/></Link></h3><p className="project-subtitle">{project.subtitle}</p>
  <p>{project.summary}</p>{project.fact&&<p className="project-fact">{project.fact}</p>}
  <Tags items={project.stack}/><div className="card-links"><Link href={"/projects/"+project.slug}>Case study <ArrowRight size={16}/></Link><a href={project.link}>{project.slug==="tracket"?"Google Play":"GitHub"} <ArrowUpRight size={15}/></a></div></div>
 </article>
}
export function Contact(){return <section className="contact-block"><div><h2>Let’s connect.</h2><p>Open to graduate and junior software engineering opportunities.</p></div><a className="button primary" href={social.email}>Get in touch <ArrowUpRight size={18}/></a></section>}
export function Intro({title,children}){return <section className="page-intro"><h1>{title}</h1>{children&&<p>{children}</p>}</section>}
