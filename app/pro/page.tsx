import NetworkFooter from "@/app/components/network-footer";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowLeft, ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { PRO_COOKIE, verifyProSession } from "@/lib/pro-auth";
import ProLoginForm from "./login-form";
import { curriculumSections, curriculumTheme } from "@/lib/curriculum";

export const dynamic = "force-dynamic";

export default async function ProPage() {
  const cookieStore = await cookies();
  const authorised = verifyProSession(cookieStore.get(PRO_COOKIE)?.value);
  const requestHref = "mailto:nathanchanjs@gmail.com?subject=Aether%20Advance%20Access%20Request";

  return <main className="inner-page pro-page">
    <header className="inner-header pro-header"><Link href="/" className="inner-brand">aether<span>.</span><small>RESEARCH</small></Link><nav><Link href="/repository">Repository</Link><Link href="/about">About</Link></nav></header>
    <section className="pro-gate pro-library-gate">
      <Link href="/" className="back-link"><ArrowLeft size={14}/> HOME</Link>
      <div className="advance-brand-lockup"><img src="https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png" alt="Aether Advance" /><div><span>AN AETHER RESEARCH DIVISION</span><strong>ADVANCED ACADEMIC COLLECTION</strong></div></div>
      <div className="section-kicker advance-kicker">RESTRICTED RESEARCH DIVISION</div>
      <h1>Aether <span>Advance.</span></h1>
      <p className="gate-lead">A deeper academic collection following the same WSC 2027 curriculum. Advance is reserved for approved readers and focuses on exceptionally detailed, advanced academic notes.</p>
      {!authorised ? <>
        <div className="gate-panel">
          <div className="gate-panel-title"><Mail size={17}/> REQUEST ACCESS</div>
          <p>Access is reviewed and provided manually. To request access, email:</p>
          <a className="pro-email" href={requestHref}>nathanchanjs@gmail.com <ArrowRight size={15}/></a>
          <p className="pro-footnote">Once your request has been approved, you will receive the access details. Existing members can sign in below.</p>
          <ProLoginForm />
        </div>
      </> : <>
        <p className="pro-approved"><LockKeyhole size={15}/> ACCESS APPROVED</p>
        <div className="pro-section-list">
          {curriculumSections.map((section,index)=><Link href={`/pro/${section.id}`} className="pro-curriculum-row" key={section.id}><span>{String(index+1).padStart(2,"0")}</span><div><strong>{section.title}</strong><small>ADVANCE NOTES · COMING SOON</small></div><ArrowRight size={17}/></Link>)}
        </div>
        <p className="pro-footnote">The Advance library follows the same curriculum structure as the public Repository, with a separate collection of more detailed notes.</p>
        <form action="/aether/api/pro/logout" method="post" className="pro-logout"><button type="submit">SIGN OUT</button></form>
      </>}
    </section>
    <NetworkFooter />
  </main>;
}