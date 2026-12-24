import { Intro, Tags, Contact } from "../../components/Showcase";
import { skills } from "../../data/projects";
export const metadata={title:"About",description:"Background and technical skills of Beka Betsunaidze."};
export default function About(){
 return <><Intro title="About me">Computing graduate based in Dublin, Ireland.</Intro><section className="about-copy"><h2>Building useful software.</h2><div><p>I focus on backend, full-stack and real-time systems. I enjoy taking projects through design, development, troubleshooting, testing and deployment.</p><p>Since graduating from TU Dublin in 2025, I have continued developing independent projects, including a mobile app published on Google Play, multiplayer web applications and a C++ game engine.</p><p>I am interested in junior development roles where I can contribute, learn from experienced engineers and build software that solves practical problems.</p></div></section><section className="detail-section"><h2>Technical skills</h2><div className="skills-grid">{Object.entries(skills).map(([name,items])=><article key={name}><h3>{name}</h3><Tags items={items}/></article>)}</div></section><Contact/></>;
}
