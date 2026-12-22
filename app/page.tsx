import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDownRight, BookOpen, Layers3, ExternalLink, LockKeyhole } from "lucide-react";

const areas = [
  { title: "History", slug: "history", description: "People, periods, civilisations and events." },
  { title: "Science", slug: "science", description: "Concepts, discoveries, theories and developments." },
  { title: "Literature", slug: "literature", description: "Authors, works, movements and ideas." },
  { title: "Art & Music", slug: "arts-music", description: "Artists, composers, movements and cultural context." },
  { title: "Social Studies", slug: "social-studies", description: "Societies, politics, economics and global issues." },
  { title: "Interdisciplinary Topics", slug: "interdisciplinary", description: "Geography, technology, philosophy and connected ideas." },
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Aether Research home">
          <Image src="/msource-logo.svg" alt="Msource logo" width={52} height={56} className="msource-mark" priority unoptimized />
          <span className="brand-divider" />
          <Image src="/aether-mark.svg" alt="Aether Research symbol" width={40} height={40} className="aether-header-mark" priority unoptimized />
          <span className="aether-wordmark"><span className="brand-aether">aether<span>.</span></span><span className="aether-research-label">RESEARCH</span></span>
          <span className="brand-by">A MSOURCE PROJECT</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/repository">Repository</Link><Link href="/about">About</Link><Link href="/pro">Aether Pro</Link>
        </nav>
        <Link className="header-cta" href="/repository">Explore notes <ArrowRight size={15} /></Link>
      </header>

      <section className="hero">
        <div className="hero-orbit" aria-hidden="true"><Image src="/aether-mark.svg" alt="" fill priority /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> THE WSC ACADEMIC KNOWLEDGE REPOSITORY</p>
          <h1>aether<em>research</em></h1>
          <p className="hero-description">A comprehensive library of long-form academic notes covering the World Scholar&apos;s Cup curriculum, written for WSC scholars.</p>
          <div className="hero-actions"><Link className="button-primary" href="/repository">Enter the repository <ArrowDownRight size={17} /></Link><Link className="text-link" href="/about">Discover Aether <ArrowRight size={15} /></Link></div>
        </div>
        <div className="hero-foot"><span>UNDERSTAND MORE. CONNECT IDEAS.</span><span>01 / 04</span></div>
        <div className="hero-side-note">A MSOURCE PROJECT <span>·</span> EST. 2026</div>
      </section>

      <section className="home-library">
        <div className="section-kicker">THE ACADEMIC LIBRARY</div>
        <div className="home-library-heading"><h2>Explore the<br /><em>curriculum.</em></h2><p>Long-form notes across the subject areas of the World Scholar&apos;s Cup. Browse by discipline and explore the ideas in depth.</p></div>
        <div className="home-area-grid">
          {areas.map((area, i) => <Link className="home-area" href={`/repository/${area.slug}`} key={area.slug}><span>0{i + 1}</span><div><h3>{area.title}</h3><p>{area.description}</p></div><ArrowRight size={17} /></Link>)}
        </div>
        <Link className="text-link home-all-link" href="/repository">View the full repository <ArrowRight size={15} /></Link>
      </section>

      <section className="home-split">
        <div><div className="section-kicker">ACADEMIC KNOWLEDGE</div><h2>What scholars<br />need to <em>know.</em></h2><p>Aether is focused on the content itself: substantial notes that explain subjects, provide context and connect ideas across the WSC curriculum.</p><Link className="text-link" href="/repository">Browse the notes <ArrowRight size={15} /></Link></div>
        <div><div className="section-kicker">SKILLS & PREPARATION</div><h2>How scholars<br />learn to <em>compete.</em></h2><p>Debate guidance, writing techniques, event preparation and wider WSC skills are covered by Msource, the platform behind Aether.</p><Link className="text-link" href="/about">See how Msource fits in <ArrowRight size={15} /></Link></div>
      </section>

      <section className="home-pro"><div className="pro-icon"><LockKeyhole size={22} /></div><div><div className="section-kicker">A SEPARATE RESTRICTED COLLECTION</div><h2>Aether Pro</h2><p>Additional academic material. Access is available upon request.</p></div><Link className="button-primary" href="/pro">Aether Pro access <ArrowRight size={15} /></Link></section>
      <footer className="site-footer"><div className="footer-brand"><span className="brand-aether">aether<span>.</span></span><span>RESEARCH</span></div><div className="footer-credit"><span>A MSOURCE PROJECT</span><span>© 2026 AETHER RESEARCH</span></div><Link href="#top" className="back-top">BACK TO TOP ↑</Link></footer>
    </main>
  );
}
