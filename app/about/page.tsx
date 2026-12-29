import NetworkFooter from "@/app/components/network-footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Trophy } from "lucide-react";
import { curriculumTheme } from "@/lib/curriculum";

const achievements = [
  { place: "01", title: "Champion Scholar", event: "Global Round", detail: "Ranked No. 1 overall as an individual scholar." },
  { place: "05", title: "Individual Challenge", event: "Global Round", detail: "Fifth place in the individual Scholars Challenge." },
  { place: "01", title: "Champion Challenge Team", event: "Regional Round", detail: "First place in the team Scholars Challenge." },
  { place: "02", title: "Overall Team", event: "Global Round", detail: "Second place overall as a team." },
];

export default function AboutPage() {
  return <main className="inner-page">
    <header className="inner-header"><Link href="/" className="inner-brand">aether<span>.</span><small>RESEARCH</small></Link><nav><Link href="/repository">Repository</Link><Link href="/pro">Aether Pro</Link></nav></header>
    <section className="inner-hero"><Link href="/" className="back-link"><ArrowLeft size={14}/> HOME</Link><div className="section-kicker">ABOUT THE PROJECT</div><h1>Knowledge with<br/><em>context.</em></h1><p>Aether Research is the academic knowledge repository for the World Scholar&apos;s Cup. For 2027, its library is organised around the theme: {curriculumTheme}.</p></section>

    <section className="founder-section">
      <div className="founder-heading"><div className="section-kicker">FOUNDER & EDITOR</div><h2>Built by a scholar.<br/><em>For scholars.</em></h2><p>Aether Research was founded by Nathanael Chan, a World Scholar&apos;s Cup competitor whose experience across Regional and Global Rounds informs the project&apos;s focus on ambitious, high-quality academic preparation.</p></div>
      <div className="achievement-list">
        <div className="achievement-intro"><Trophy size={17}/><span>SELECTED WORLD SCHOLAR&apos;S CUP RESULTS</span></div>
        {achievements.map((item)=><article className="achievement-row" key={item.title}><span className="achievement-place">{item.place}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><span className="achievement-event">{item.event}</span></article>)}
      </div>
    </section>

    <section className="about-columns">
      <article><div className="section-kicker">THE ACADEMIC CONTENT</div><div className="about-logo"><img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png" alt="Aether Research" className="aether-about-logo"/></div><h2>Aether Research</h2><p>Aether is the knowledge repository. It focuses on what scholars need to know: detailed, long-form academic notes organised by the official WSC curriculum subtopics. Each subtopic has its own section, with resources added as they are prepared.</p><p className="pronunciation">AETHER · PRONOUNCED “EE-THƏR”</p><Link href="/repository" className="text-link">Explore the repository <ArrowRight size={15}/></Link></article>
      <article><div className="section-kicker">THE WIDER PLATFORM</div><div className="about-logo msource-wordmark">MS</div><h2>Msource</h2><p>Msource is the wider platform and infrastructure supporting WSC preparation. It focuses on study methods, competition skills, debate, writing, Scholars Challenge and Scholars Bowl preparation. Aether complements Msource by concentrating on academic curriculum knowledge.</p><a className="button-primary" href="https://msource-delta.vercel.app" target="_blank" rel="noreferrer">Visit Msource <ExternalLink size={15}/></a></article>
    </section>
    <section className="about-note"><div className="section-kicker">THE 2027 THEME</div><h2>{curriculumTheme}<span>.</span></h2><p>The official curriculum subtopics will form the individual sections of Aether Research. The structure is prepared in advance, while article content will be added once the curriculum is available and the notes are ready.</p></section>
    <NetworkFooter />
  </main>;
}