import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { curriculumSections, curriculumTheme } from "@/lib/curriculum";
import SectionList from "./section-list";

export default function RepositoryPage() {
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link href="/" className="inner-brand">aether<span>.</span><small>RESEARCH</small></Link>
        <nav><Link href="/about">About</Link><Link href="/pro">Aether Pro</Link></nav>
      </header>
      <section className="inner-hero">
        <Link href="/" className="back-link"><ArrowLeft size={14}/> HOME</Link>
        <div className="section-kicker">THE 2027 WSC ACADEMIC LIBRARY</div>
        <h1>The repository<span>.</span></h1>
        <p className="theme-line">2027 THEME: <strong>{curriculumTheme}</strong></p>
        <p>Browse every curriculum subtopic from one place. Each section will open its own page, where long-form academic notes will be published as they are prepared.</p>
      </section>
      <section className="subject-list">
        <div className="section-kicker list-kicker">ALL CURRICULUM SECTIONS · {curriculumSections.length} PLACEHOLDERS</div>
        <SectionList sections={curriculumSections} />
      </section>
      <p className="content-note">The section structure is ready. Official subtopic titles and academic notes will be added when released.</p>
      <footer className="inner-footer"><span>AETHER RESEARCH · A MSOURCE PROJECT</span><span>© 2026 AETHER RESEARCH</span></footer>
    </main>
  );
}