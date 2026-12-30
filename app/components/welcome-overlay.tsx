"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X, LockKeyhole, BookOpen, GraduationCap } from "lucide-react";

export default function WelcomeOverlay() {
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("aether-welcome-seen") !== "1") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  function close() {
    try { window.sessionStorage.setItem("aether-welcome-seen", "1"); } catch {}
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="welcome-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section className="welcome-modal" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <button className="welcome-close" onClick={close} aria-label="Close introduction"><X size={19}/></button>
        <div className="welcome-topline"><span>AETHER RESEARCH</span><span>INTRODUCTION · 0{slide + 1} / 02</span></div>
        {slide === 0 ? (
          <div className="welcome-slide">
            <div className="welcome-symbol"><LockKeyhole size={25}/></div>
            <div className="section-kicker">THE ADVANCED COLLECTION</div>
            <h2 id="welcome-title">Meet Aether <em>Advance.</em></h2>
            <p className="welcome-lead">Go further than the syllabus.</p>
            <p>Aether Advance is the advanced library within Aether Research: exceptionally detailed academic notes, deeper context and richer connections, organised around the same World Scholar’s Cup curriculum.</p>
            <p>It is designed for scholars who want to explore a subject well beyond a quick revision sheet. Access is available by request.</p>
            <Link className="welcome-inline-link" href="/pro" onClick={close}>Discover Aether Advance <ArrowRight size={15}/></Link>
          </div>
        ) : (
          <div className="welcome-slide">
            <div className="welcome-symbol welcome-msource-symbol"><GraduationCap size={27}/></div>
            <div className="section-kicker">THE PLATFORM BEHIND THE REPOSITORY</div>
            <h2 id="welcome-title">This is <em>Msource.</em></h2>
            <p className="welcome-lead">A wider toolkit for World Scholar’s Cup preparation.</p>
            <p>Msource supports scholars beyond academic notes. It brings together preparation resources, competition skills, study methods and practical guidance for Debate, Scholars Challenge, Scholars Bowl and collaborative learning.</p>
            <p>Aether Research is part of that ecosystem: Aether focuses on what scholars learn, while Msource helps them prepare, practise and compete.</p>
            <a className="welcome-inline-link" href="https://msource-delta.vercel.app" target="_blank" rel="noreferrer">Explore Msource <ArrowRight size={15}/></a>
          </div>
        )}
        <div className="welcome-controls">
          <div className="welcome-dots" aria-label={`Slide ${slide + 1} of 2`}><span className={slide === 0 ? "active" : ""}/><span className={slide === 1 ? "active" : ""}/></div>
          <div className="welcome-buttons">
            {slide === 1 && <button className="welcome-back" onClick={() => setSlide(0)}><ArrowLeft size={14}/> BACK</button>}
            {slide === 0 ? <button className="welcome-next" onClick={() => setSlide(1)}>NEXT <ArrowRight size={15}/></button> : <button className="welcome-next" onClick={close}>START EXPLORING <ArrowRight size={15}/></button>}
          </div>
        </div>
        <div className="welcome-footer"><BookOpen size={13}/> A MSOURCE PROJECT <span>·</span> WSC 2027</div>
      </section>
    </div>
  );
}
