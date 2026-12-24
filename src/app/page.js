import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, MapPin, GraduationCap, Code2 } from "lucide-react";
import { projects } from "../data/projects";
import { ProjectCard, Contact, social } from "../components/Showcase";

export default function Home(){
 return <>
 <section className="hero">
  <div className="hero-content"><p className="availability"><span/> Available for graduate & junior roles</p>
   <h1>Beka Betsunaidze<span>.</span></h1>
   <h2>Software Developer</h2>
   <p className="hero-description">Computing graduate building practical software across backend systems, real-time applications and mobile development. I enjoy turning ideas into working products, from development to testing and release.</p>
   <div className="actions"><a className="button primary" href="#projects">Explore my work <ArrowRight size={19}/></a><a className="button secondary" href={social.github}><Github size={19}/> GitHub <ArrowUpRight size={15}/></a></div>
  </div>
  <div className="hero-aside"><div className="hero-stat"><span className="stat-label"><GraduationCap size={17}/> Education</span><strong>TU Dublin</strong><p>B.Sc. (Hons.) Computing · 2025</p></div><div className="hero-stat"><span className="stat-label"><MapPin size={17}/> Based in</span><strong>Dublin, Ireland</strong><p>Open to on-site and hybrid roles</p></div><div className="hero-stat"><span className="stat-label"><Code2 size={17}/> Technical focus</span><strong>Backend & full-stack</strong><p>Python · TypeScript · C++</p></div></div>
 </section>
 <section id="projects" className="work-section"><div className="section-heading"><div><h2>Selected projects</h2><p>Independent development, from mobile products to real-time systems.</p></div></div><div className="project-grid">{projects.map(project=><ProjectCard key={project.slug} project={project}/>)}</div></section>
 <Contact/>
 </>;
}
