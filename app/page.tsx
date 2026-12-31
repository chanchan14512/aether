import NetworkFooter from "@/app/components/network-footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDownRight, LockKeyhole } from "lucide-react";
import { curriculumTheme } from "@/lib/curriculum";
import WelcomeOverlay from "@/app/components/welcome-overlay";

export default function Home() {
  return (
    <main id="top">
      <WelcomeOverlay />
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Aether Research home">
          <img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/msource-logo-2026.png" alt="Msource logo" width={52} height={56} className="msource-mark" />
          <span className="brand-divider" />
          <img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png" alt="Aether Research" className="aether-header-full-logo" />
          <span className="brand-by">A MSOURCE PROJECT</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation"><Link href="/repository">Repository</Link><Link href="/about">About</Link><Link href="/pro">Aether Advance</Link></nav>
        <Link className="header-cta" href="/repository">Explore notes <ArrowRight size={15} /></Link>
      </header>
      <section className="hero">
        <div className="hero-orbit" aria-hidden="true"><img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png" alt="" className="aether-hero-full-logo" /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> THE WSC ACADEMIC KNOWLEDGE REPOSITORY</p>
          <h1>aether<em>research</em></h1>
          <p className="hero-description">A comprehensive library of long-form academic notes built around the World Scholar&apos;s Cup curriculum.</p>
          <div className="hero-theme"><span>2027 WORLD SCHOLAR&apos;S CUP THEME</span><strong>{curriculumTheme}</strong></div>
          <div className="hero-actions"><Link className="button-primary" href="/repository">Enter the repository <ArrowDownRight size={17} /></Link><Link className="text-link" href="/about">Discover Aether <ArrowRight size={15} /></Link></div>
        </div>
        <div className="hero-foot"><span>UNDERSTAND MORE. CONNECT IDEAS.</span><span>01 / 04</span></div>
        <div className="hero-side-note">A MSOURCE PROJECT <span>·</span> EST. 2026</div>
      </section>
      <section className="home-library">
        <div className="section-kicker">THE 2027 ACADEMIC LIBRARY</div>
        <div className="home-library-heading"><h2>How did we<br /><em>get here?</em></h2><p>The Repository follows the official WSC curriculum. Every subtopic has its own page, ready to hold carefully developed long-form academic notes.</p></div>
        <div className="library-explainer"><img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png" alt="Aether Research" className="aether-explainer-logo" /><div><strong>One curriculum. Individual research sections.</strong><p>Browse all subtopics from the Repository. Official titles and notes will be added when the curriculum is released.</p></div><Link className="text-link" href="/repository">Browse all sections <ArrowRight size={15}/></Link></div>
      </section>
      <section className="home-split">
        <div><div className="section-kicker">ACADEMIC KNOWLEDGE</div><h2>What scholars<br />need to <em>know.</em></h2><p>Aether is focused on the academic content itself: substantial notes that explain subjects, provide context and connect ideas across the WSC curriculum.</p><Link className="text-link" href="/repository">Browse the notes <ArrowRight size={15} /></Link></div>
        <div><div className="section-kicker">SKILLS & PREPARATION</div><h2>How scholars<br />learn to <em>compete.</em></h2><p>Msource provides the wider infrastructure for WSC preparation, including skills, strategies and practical competition guidance.</p><Link className="text-link" href="/about">See how Msource fits in <ArrowRight size={15} /></Link></div>
      </section>
      <section className="home-pro"><div className="pro-icon advance-home-logo"><img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png" alt="Aether Advance" /></div><div><div className="section-kicker advance-kicker">A SEPARATE RESEARCH DIVISION</div><h2>Aether Advance</h2><p>Advanced academic notes following the same curriculum, with additional depth. Access is available by request.</p></div><Link className="button-primary" href="/pro">Request access <ArrowRight size={15} /></Link></section>
      <NetworkFooter />
    </main>
  );
}