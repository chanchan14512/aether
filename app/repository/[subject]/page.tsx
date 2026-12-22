import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, LockKeyhole } from "lucide-react";
import { curriculumSections, curriculumTheme } from "@/lib/curriculum";

export function generateStaticParams() {
  return curriculumSections.map((section) => ({ subject: section.id }));
}

export default async function CurriculumSectionPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  const section = curriculumSections.find((item) => item.id === subject);
  if (!section) notFound();

  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link href="/" className="inner-brand">aether<span>.</span><small>RESEARCH</small></Link>
        <nav><Link href="/repository">Repository</Link><Link href="/pro">Aether Pro</Link></nav>
      </header>
      <section className="inner-hero">
        <Link href="/repository" className="back-link"><ArrowLeft size={14}/> ALL CURRICULUM SECTIONS</Link>
        <div className="section-kicker">WSC 2027 · {curriculumTheme.toUpperCase()}</div>
        <h1>{section.title}<span>.</span></h1>
        <p>{section.description}</p>
      </section>
      <section className="topic-section">
        <div className="section-kicker">ACADEMIC NOTES</div>
        <h2>Explore the notes.</h2>
        <div className="empty-library">
          <BookOpen size={20}/>
          <div><strong>Resources coming soon.</strong><p>Long-form academic notes for this curriculum subtopic will appear here as they are written and reviewed.</p></div>
        </div>
        <Link className="pro-related-link" href={`/pro/${section.id}`}><LockKeyhole size={16}/><span>Looking for the advanced collection?</span><strong>Explore this section in Aether Pro <span aria-hidden="true">→</span></strong></Link>
      </section>
      <footer className="inner-footer"><span>AETHER RESEARCH · A MSOURCE PROJECT</span><span>© 2026 AETHER RESEARCH</span></footer>
    </main>
  );
}