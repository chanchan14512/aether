import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import { ArrowLeft, BookOpen, LockKeyhole } from "lucide-react";
import { PRO_COOKIE, verifyProSession } from "@/lib/pro-auth";
import { curriculumSections, curriculumTheme } from "@/lib/curriculum";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return curriculumSections.map((section) => ({ subject: section.id }));
}

export default async function ProCurriculumPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  const section = curriculumSections.find((item) => item.id === subject);
  if (!section) notFound();

  const cookieStore = await cookies();
  if (!verifyProSession(cookieStore.get(PRO_COOKIE)?.value)) redirect("/pro");

  return <main className="inner-page pro-page">
    <header className="inner-header pro-header"><Link href="/" className="inner-brand">aether<span>.</span><small>RESEARCH</small></Link><nav><Link href="/pro">Aether Pro library</Link><Link href="/repository">Public Repository</Link></nav></header>
    <section className="inner-hero pro-inner-hero">
      <Link href="/pro" className="back-link"><ArrowLeft size={14}/> AETHER PRO LIBRARY</Link>
      <div className="section-kicker">AETHER PRO · WSC 2027 · {curriculumTheme.toUpperCase()}</div>
      <h1>{section.title}<span>.</span></h1>
      <p>{section.description}</p>
    </section>
    <section className="topic-section pro-topic-section">
      <div className="section-kicker">ADVANCED ACADEMIC NOTES</div>
      <h2>In-depth research.</h2>
      <div className="empty-library pro-empty"><BookOpen size={20}/><div><strong>Pro notes are being prepared.</strong><p>This section is reserved for the advanced Aether Pro collection. Detailed notes will appear here once they are ready for publication.</p></div></div>
      <Link href="/pro" className="text-link">Return to the Pro library</Link>
    </section>
    <footer className="inner-footer"><span>AETHER PRO · A MSOURCE PROJECT</span><span>© 2026 AETHER RESEARCH</span></footer>
  </main>;
}