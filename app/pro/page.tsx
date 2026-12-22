import Link from "next/link";
import { ArrowLeft, LockKeyhole, LogOut } from "lucide-react";
import { cookies } from "next/headers";
import { PRO_COOKIE, verifyProSession } from "@/lib/pro-auth";
import ProLoginForm from "./login-form";

export const dynamic = "force-dynamic";

export default async function ProPage() {
  const cookieStore = await cookies();
  const authorised = verifyProSession(cookieStore.get(PRO_COOKIE)?.value);

  return (
    <main className="inner-page pro-page">
      <header className="inner-header">
        <Link href="/" className="inner-brand">aether<span>.</span> <small>RESEARCH</small></Link>
        <nav><Link href="/repository">Repository</Link><Link href="/about">About</Link></nav>
      </header>
      <section className="pro-gate">
        <Link href="/" className="back-link"><ArrowLeft size={14}/> HOME</Link>
        <div className="gate-lock"><LockKeyhole size={28}/></div>
        <div className="section-kicker">RESTRICTED COLLECTION</div>
        <h1>Aether Pro<span>.</span></h1>
        {authorised ? (
          <>
            <p className="gate-lead">You are signed in. Welcome to the Aether Pro area.</p>
            <div className="gate-panel pro-unlocked">
              <div className="gate-panel-title"><LockKeyhole size={17}/> ACCESS GRANTED</div>
              <h2>Your Pro collection</h2>
              <p>This protected area is ready for additional Aether material. Pro documents and resources can be added here as they are prepared.</p>
              <p className="pro-placeholder">No Pro documents have been published yet.</p>
            </div>
            <form action="/api/pro/logout" method="post" className="pro-logout">
              <button type="submit"><LogOut size={14}/> SIGN OUT</button>
            </form>
          </>
        ) : (
          <>
            <p className="gate-lead">A separate collection of additional academic material for WSC scholars.</p>
            <div className="gate-panel">
              <div className="gate-panel-title"><LockKeyhole size={17}/> MEMBER ACCESS</div>
              <p>Enter the access password to open the Aether Pro collection.</p>
              <ProLoginForm />
            </div>
            <p className="pro-footnote">Access is limited to people who have been given the password.</p>
          </>
        )}
      </section>
      <footer className="inner-footer">A MSOURCE PROJECT <span>© 2026 AETHER RESEARCH</span></footer>
    </main>
  );
}
