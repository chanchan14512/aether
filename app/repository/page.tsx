import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

const areas = [
  ["History","history","Historical periods, civilisations, people, events and their significance."],
  ["Science","science","Scientific concepts, discoveries, theories and developments."],
  ["Literature","literature","Authors, works, literary movements, themes and interpretation."],
  ["Art & Music","arts-music","Artists, composers, movements, influential works and cultural context."],
  ["Social Studies","social-studies","Societies, political systems, economics, cultures and global issues."],
  ["Interdisciplinary Topics","interdisciplinary","Geography, technology, philosophy and subjects that connect across disciplines."]
];

export default function RepositoryPage() {
  return <main className="inner-page"><header className="inner-header"><Link href="/" className="inner-brand">aether<span>.</span> <small>RESEARCH</small></Link><nav><Link href="/about">About</Link><Link href="/pro">Aether Pro</Link></nav></header>
    <section className="inner-hero"><Link href="/" className="back-link"><ArrowLeft size={14}/> HOME</Link><div className="section-kicker">THE ACADEMIC LIBRARY</div><h1>The repository<span>.</span></h1><p>A subject-organised collection of long-form notes covering the World Scholar&apos;s Cup curriculum. Choose an area to explore its academic topics.</p></section>
    <section className="subject-list">{areas.map(([title,slug,desc],i)=><Link className="subject-row" href={`/repository/${slug}`} key={slug}><span className="subject-number">0{i+1}</span><BookOpen size={19}/><div><h2>{title}</h2><p>{desc}</p></div><ArrowRight size={18}/></Link>)}</section>
    <p className="content-note">The library is being developed. Subject pages will grow as notes are added.</p>
    <footer className="inner-footer">A MSOURCE PROJECT <span>© 2026 AETHER RESEARCH</span></footer>
  </main>;
}