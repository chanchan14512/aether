import NetworkFooter from "@/app/components/network-footer";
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
    <header className="inner-header pro-header"><Link href="/" className="inner-brand">aether<span>.</span><small>RESEARCH</small></Link><nav><Link href="/pro">Aether Advance library</Link><Link href="/repository">Public Repository</Link></nav></header>
    <section className="inner-hero pro-inner-hero">
      <Link href="/pro" className="back-link"><ArrowLeft size={14}/> AETHER ADVANCE LIBRARY</Link>
      <div className="section-kicker">AETHER ADVANCE · WSC 2027 · {curriculumTheme.toUpperCase()}</div>
      <h1>{section.title}<span>.</span></h1>
      <p>{section.description}</p>
    </section>
    <section className="topic-section pro-topic-section">
      <div className="section-kicker">ADVANCED ACADEMIC NOTES</div>
      <h2>In-depth research.</h2>
      <div className="empty-library pro-empty"><BookOpen size={20}/><div><strong>Advance notes are being prepared.</strong><p>This section is reserved for the advanced Aether Advance collection. Detailed notes will appear here once they are ready for publication.</p></div></div>
      <Link href="/pro" className="text-link">Return to the Advance library</Link>
    </section>
    <NetworkFooter />
  </main>;
}