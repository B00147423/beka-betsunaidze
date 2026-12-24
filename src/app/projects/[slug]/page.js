import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../../../data/projects";
import { Tags, Diagram, Contact } from "../../../components/Showcase";
/* eslint-disable @next/next/no-img-element */
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}){
 const {slug}=await params; const project=projects.find(p=>p.slug===slug);
 return project?{title:project.name,description:project.summary}:{};
}
export default async function ProjectPage({params}){
 const {slug}=await params;const project=projects.find(p=>p.slug===slug);if(!project)notFound();
 const next=projects[(projects.indexOf(project)+1)%projects.length];
 return <article className="detail-page">
  <Link href="/#projects" className="back"><ArrowLeft size={17}/> All projects</Link>
  <div className="detail-header"><div><p className="eyebrow">{project.category} · {project.status}</p><h1>{project.name}<span>.</span></h1><h2>{project.subtitle}</h2><p className="lead">{project.summary}</p><Tags items={project.stack}/><a className="button primary" href={project.link}>{project.linkText}<ArrowUpRight size={17}/></a></div>{project.fact&&<aside className="detail-fact"><strong>{project.fact}</strong><p>{project.factNote}</p></aside>}</div>
  {project.images.length>0&&<section className="detail-section"><h2>Project screenshots</h2><div className={"gallery "+(project.slug==="tracket"?"mobile-gallery":"wide-gallery")}>{project.images.map(([src,alt])=><figure key={src}><a href={src} aria-label={"Open "+alt}><img src={src} alt={alt} referrerPolicy="no-referrer" loading="lazy"/></a><figcaption>{alt}</figcaption></figure>)}</div></section>}
  <div className="detail-columns"><section className="detail-section"><h2>The challenge</h2><p>{project.challenge}</p></section><section className="detail-section"><h2>Implementation</h2><ul className="bullets">{project.implementation.map(x=><li key={x}>{x}</li>)}</ul></section></div>
  <section className="detail-section"><h2>System design</h2><Diagram project={project}/></section>
  <section className="detail-section"><h2>Outcome</h2><p>{project.outcome}</p>{project.benchmark&&<figure className="benchmark"><a href={project.benchmark}><img src={project.benchmark} alt="Original Locust chart: requests per second, response times and simulated users" loading="lazy"/></a><figcaption>Original Locust report from the GuessIO repository. Simulated load, not a production usage metric.</figcaption></figure>}</section>
  <Link className="next-project" href={"/projects/"+next.slug}><div><small>Next project</small><strong>{next.name}</strong></div><ArrowUpRight size={24}/></Link><Contact/>
 </article>
}
