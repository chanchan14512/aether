import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, BookOpen, LockKeyhole, ExternalLink, Sparkles } from "lucide-react";

const collections = [
  { number: "01", title: "History", description: "Long-form notes on people, periods, civilisations, events and the forces that have shaped the world.", tag: "HISTORY & CIVILISATION" },
  { number: "02", title: "Science", description: "Detailed explanations of scientific ideas, discoveries, theories and the people behind them.", tag: "SCIENCE & DISCOVERY" },
  { number: "03", title: "Literature", description: "Notes exploring authors, texts, literary movements, themes and the contexts surrounding them.", tag: "TEXTS & IDEAS" },
  { number: "04", title: "Art & Music", description: "Explore artists, composers, movements, influential works and their cultural significance.", tag: "ARTS & CULTURE" },
  { number: "05", title: "Social Studies", description: "Understand societies, politics, economics, cultures and the issues shaping the modern world.", tag: "SOCIETY & THE WORLD" },
  { number: "06", title: "Interdisciplinary Topics", description: "Connected notes across geography, technology, philosophy and other areas of the WSC curriculum.", tag: "IDEAS & CONNECTIONS" },
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Aether Research home">
          <Image src="/msource-logo.svg" alt="Msource logo" width={52} height={56} className="msource-mark" priority unoptimized />
          <span className="brand-divider" />
          <Image src="/aether-mark.svg" alt="Aether Research symbol" width={40} height={40} className="aether-header-mark" priority unoptimized />
          <span className="aether-wordmark">
            <span className="brand-aether">aether<span>.</span></span>
            <span className="aether-research-label">RESEARCH</span>
          </span>
          <span className="brand-by">A MSOURCE PROJECT</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#repository">The notes</Link>
          <Link href="#msource">Msource</Link>
          <Link href="#pro">Aether Pro</Link>
        </nav>
        <Link className="header-cta" href="#repository">Explore the notes <ArrowRight size={15} strokeWidth={1.8} /></Link>
      </header>

      <section className="hero">
        <div className="hero-orbit" aria-hidden="true"><Image src="/aether-mark.svg" alt="" fill priority /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> THE WSC ACADEMIC KNOWLEDGE REPOSITORY</p>
          <h1>aether<em>research</em></h1>
          <p className="hero-description">A comprehensive library of long-form academic notes covering the World Scholar&apos;s Cup curriculum, written for WSC scholars.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="#repository">Explore the notes <ArrowDownRight size={17} /></Link>
            <Link className="text-link" href="#about">Discover Aether <ArrowRight size={15} /></Link>
          </div>
        </div>
        <div className="hero-foot"><span>UNDERSTAND MORE. CONNECT IDEAS.</span><span>01 / 03</span></div>
        <div className="hero-side-note">A MSOURCE PROJECT <span>·</span> EST. 2026</div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">01 — WHAT IS AETHER?</div>
        <div className="intro-content">
          <h2>More than facts.<br /><span>Knowledge in depth.</span></h2>
          <div className="intro-aside">
            <p>Aether Research brings the WSC curriculum together in one organised academic repository. Its notes are written in long form, giving scholars the context and depth to understand a subject rather than simply memorise isolated facts.</p>
            <span className="byline"><Sparkles size={14} /> WRITTEN FOR WORLD SCHOLAR&apos;S CUP SCHOLARS</span>
          </div>
        </div>
      </section>

      <section className="repository-section" id="repository">
        <div className="section-heading">
          <div><div className="section-kicker">02 — THE ACADEMIC LIBRARY</div><h2>The notes<span>.</span></h2></div>
          <p>One curriculum. A connected body of knowledge.</p>
        </div>
        <p className="repository-intro">The repository covers the subject areas and wider knowledge explored through the World Scholar&apos;s Cup. Each area is developed through substantial notes, organised by topic and written to be read, revisited and built upon.</p>
        <div className="collection-grid">
          {collections.map((item) => (
            <article className="collection-card" key={item.number}>
              <div className="card-top"><span>{item.number}</span><BookOpen className="card-arrow" size={19} /></div>
              <div><span className="card-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.description}</p></div>
              <div className="card-bottom"><span>CURRICULUM NOTES</span><span>LONG-FORM</span></div>
            </article>
          ))}
        </div>
        <div className="repository-note">
          <BookOpen size={17} strokeWidth={1.6} />
          <p>Notes are organised by academic subject and topic, not by individual WSC event.</p>
          <span>ACADEMIC KNOWLEDGE LIBRARY</span>
        </div>
      </section>

      <section className="msource-section" id="msource">
        <div className="msource-copy">
          <div className="section-kicker">03 — PART OF A WIDER PLATFORM</div>
          <h2>Need to know <em>how</em> to do it?</h2>
          <p className="msource-lead">That is where Msource comes in.</p>
          <p>Aether focuses on what scholars need to know: the academic content and subject knowledge behind the WSC curriculum. Msource covers the skills and practical side of taking part in the competition.</p>
          <p>Find guidance on how to debate, build arguments, approach Collaborative Writing, prepare for Scholars Challenge and Scholars Bowl, and develop the skills needed to compete with confidence.</p>
          <Link className="button-primary msource-button" href="https://msource-delta.vercel.app" target="_blank" rel="noopener noreferrer">Explore Msource <ExternalLink size={15} /></Link>
        </div>
        <div className="msource-panel">
          <div className="msource-panel-top"><span>THE WIDER MSOURCE PLATFORM</span><ExternalLink size={16} /></div>
          <div className="msource-feature"><span>01</span><div><h3>How to debate</h3><p>Debate structure, argumentation and practical guidance.</p></div></div>
          <div className="msource-feature"><span>02</span><div><h3>How to write</h3><p>Guidance for planning and developing Collaborative Writing responses.</p></div></div>
          <div className="msource-feature"><span>03</span><div><h3>How to prepare</h3><p>Skills and preparation support for the different WSC events.</p></div></div>
          <div className="msource-feature"><span>04</span><div><h3>How to compete</h3><p>Wider resources and infrastructure for the WSC experience.</p></div></div>
          <Link className="msource-panel-link" href="https://msource-delta.vercel.app" target="_blank" rel="noopener noreferrer">VISIT MSOURCE <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="pro-section" id="pro">
        <div className="pro-icon"><LockKeyhole size={23} strokeWidth={1.5} /></div>
        <div className="pro-copy">
          <div className="section-kicker">A SEPARATE, RESTRICTED COLLECTION</div>
          <h2>Aether Pro<span>.</span></h2>
          <p>Aether Pro is a password-protected section containing additional academic material. Access is available upon request. It is kept separate from the open repository.</p>
        </div>
        <div className="pro-access"><span>ACCESS</span><strong>AVAILABLE ON REQUEST</strong><span className="pro-lock"><LockKeyhole size={14} /> PASSWORD PROTECTED</span></div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><span className="brand-aether">aether<span>.</span></span><span>RESEARCH</span></div>
        <div className="footer-credit"><span>A MSOURCE PROJECT</span><span>© 2026 AETHER RESEARCH</span></div>
        <Link href="#top" className="back-top">BACK TO TOP ↑</Link>
      </footer>
    </main>
  );
}
