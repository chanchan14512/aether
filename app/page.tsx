import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, BookOpen, Sparkles } from "lucide-react";

const collections = [
  {
    number: "01",
    title: "Scholars Challenge",
    description: "Build subject knowledge, connect ideas and explore the context behind the questions.",
    tag: "SUBJECT KNOWLEDGE",
  },
  {
    number: "02",
    title: "Scholars Bowl",
    description: "Structured notes and wider reading for the curious, well-prepared scholar.",
    tag: "REVISION & RECALL",
  },
  {
    number: "03",
    title: "Debate",
    description: "Motions, case-building, evidence and the art of constructing a persuasive argument.",
    tag: "ARGUMENT & EVIDENCE",
  },
  {
    number: "04",
    title: "Collaborative Writing",
    description: "Writing techniques, prompts and resources for developing clear, original ideas.",
    tag: "WRITING & EXPRESSION",
  },
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Aether Research home">
          <Image
            src="/msource-logo.svg"
            alt="Msource logo"
            width={52}
            height={56}
            className="msource-mark"
            priority
            unoptimized
          />
          <span className="brand-divider" />
          <Image
            src="/aether-mark.svg"
            alt="Aether Research symbol"
            width={40}
            height={40}
            className="aether-header-mark"
            priority
            unoptimized
          />
          <span className="aether-wordmark">
            <span className="brand-aether">aether<span>.</span></span>
            <span className="aether-research-label">RESEARCH</span>
          </span>
          <span className="brand-by">A MSOURCE PROJECT</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#repository">Repository</Link>
          <Link href="#about">About</Link>
          <Link href="#approach">Our approach</Link>
        </nav>
        <Link className="header-cta" href="#repository">
          Explore resources <ArrowRight size={15} strokeWidth={1.8} />
        </Link>
      </header>

      <section className="hero">
        <div className="hero-orbit" aria-hidden="true">
          <Image src="/aether-mark.svg" alt="" fill priority />
        </div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> AN OPEN KNOWLEDGE REPOSITORY</p>
          <h1>
            aether
            <em>research</em>
          </h1>
          <p className="hero-description">
            A considered collection of knowledge, ideas and resources for the
            World Scholar&apos;s Cup.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="#repository">
              Enter the repository <ArrowDownRight size={17} />
            </Link>
            <Link className="text-link" href="#about">
              Discover Aether <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <div className="hero-foot">
          <span>INDEPENDENT THINKING. SHARED KNOWLEDGE.</span>
          <span>01 / 04</span>
        </div>
        <div className="hero-side-note">A MSOURCE PROJECT <span>·</span> EST. 2026</div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">01 — THE IDEA</div>
        <div className="intro-content">
          <h2>Knowledge should be <span>explored,</span> not just memorised.</h2>
          <div className="intro-aside">
            <p>
              Aether Research is a growing repository of WSC notes, research
              and learning resources. Built to make good information easier to
              find, understand and use.
            </p>
            <span className="byline"><Sparkles size={14} /> AN INITIATIVE BY MSOURCE</span>
          </div>
        </div>
      </section>

      <section className="repository-section" id="repository">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 — THE COLLECTION</div>
            <h2>The repository<span>.</span></h2>
          </div>
          <p>Four disciplines. One place to begin.</p>
        </div>
        <div className="collection-grid">
          {collections.map((item) => (
            <Link className="collection-card" href="#contact" key={item.number}>
              <div className="card-top">
                <span>{item.number}</span>
                <ArrowUpRightIcon />
              </div>
              <div>
                <span className="card-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <div className="card-bottom"><span>EXPLORE COLLECTION</span><ArrowRight size={15} /></div>
            </Link>
          ))}
        </div>
        <div className="repository-note">
          <BookOpen size={17} strokeWidth={1.6} />
          <p>New material will be added as the library grows.</p>
          <span>THE LIBRARY IS IN DEVELOPMENT</span>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="approach-graphic" aria-hidden="true">
          <Image src="/aether-mark.svg" alt="" fill />
        </div>
        <div className="approach-copy">
          <div className="section-kicker">03 — OUR APPROACH</div>
          <h2>Research with<br /><em>purpose.</em></h2>
          <p>
            We believe the best preparation goes beyond collecting facts. It
            comes from understanding the connections between them, questioning
            assumptions and following ideas further.
          </p>
          <Link className="text-link" href="#repository">Browse the collection <ArrowRight size={15} /></Link>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-brand">
          <span className="brand-aether">aether<span>.</span></span>
          <span>RESEARCH</span>
        </div>
        <div className="footer-credit">
          <span>A MSOURCE PROJECT</span>
          <span>© 2026 AETHER RESEARCH</span>
        </div>
        <Link href="#top" className="back-top">BACK TO TOP ↑</Link>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight className="card-arrow" size={20} />;
}
