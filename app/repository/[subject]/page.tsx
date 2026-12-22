import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";

const subjects: Record<string,{title:string;intro:string;topics:string[]}> = {
  "history": {title:"History",intro:"Explore the people, periods, civilisations and events that have shaped societies. The notes aim to place historical developments in context and explain why they matter.",topics:["Historical periods and civilisations","People and influential figures","Major events and turning points","Ideas, movements and historical change"]},
  "science": {title:"Science",intro:"Build a deeper understanding of scientific ideas, discoveries and theories, including the people and developments that have shaped scientific knowledge.",topics:["Core scientific concepts","Discoveries and inventions","Scientific theories and debates","Scientists and their contributions"]},
  "literature": {title:"Literature",intro:"Explore literary works and the contexts around them, from authors and movements to recurring themes, forms and interpretations.",topics:["Authors and influential works","Literary movements and periods","Themes, styles and techniques","Cultural and historical context"]},
  "arts-music": {title:"Art & Music",intro:"Study the artists, composers, works and movements that have influenced visual culture and music across different periods and societies.",topics:["Artists and composers","Artistic and musical movements","Influential works and compositions","Cultural context and interpretation"]},
  "social-studies": {title:"Social Studies",intro:"Understand how societies function and change through notes on politics, economics, culture, institutions and global issues.",topics:["Political systems and institutions","Economic ideas and developments","Societies, cultures and identity","Global issues and international relations"]},
  "interdisciplinary": {title:"Interdisciplinary Topics",intro:"Some of the most interesting questions cross subject boundaries. This area brings together topics from geography, technology, philosophy and connected fields.",topics:["Geography and the environment","Technology and innovation","Philosophy and ideas","Connections between disciplines"]}
};

export function generateStaticParams(){ return Object.keys(subjects).map(subject=>({subject})); }
export default async function SubjectPage({params}:{params:Promise<{subject:string}>}) {
  const {subject}=await params; const data=subjects[subject]; if(!data) notFound();
  return <main className="inner-page"><header className="inner-header"><Link href="/" className="inner-brand">aether<span>.</span> <small>RESEARCH</small></Link><nav><Link href="/repository">Repository</Link><Link href="/about">About</Link></nav></header>
    <section className="inner-hero subject-hero"><Link href="/repository" className="back-link"><ArrowLeft size={14}/> ALL SUBJECTS</Link><div className="section-kicker">WSC CURRICULUM / SUBJECT NOTES</div><h1>{data.title}<span>.</span></h1><p>{data.intro}</p></section>
    <section className="topic-section"><div className="section-kicker">WITHIN THIS SUBJECT</div><h2>Explore the field.</h2><div className="topic-grid">{data.topics.map((topic,i)=><article className="topic-card" key={topic}><span>0{i+1}</span><h3>{topic}</h3><p>Long-form academic notes for this topic will be organised here as the library is populated.</p></article>)}</div><div className="empty-library"><BookOpen size={20}/><div><strong>Notes are being added.</strong><p>This subject page is the home for its notes. Individual articles will appear here as they are published.</p></div></div></section>
    <footer className="inner-footer">A MSOURCE PROJECT <span>© 2026 AETHER RESEARCH</span></footer>
  </main>;
}