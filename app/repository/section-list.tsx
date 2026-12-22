"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import type { CurriculumSection } from "@/lib/curriculum";

export default function SectionList({ sections }: { sections: CurriculumSection[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return sections;
    return sections.filter((section) =>
      `${section.title} ${section.description}`.toLowerCase().includes(term)
    );
  }, [query, sections]);

  return (
    <>
      <div className="curriculum-search">
        <Search size={17} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search curriculum sections"
          aria-label="Search curriculum sections"
        />
        {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
      </div>
      <div className="curriculum-list">
        {filtered.map((section, index) => (
          <Link className="curriculum-row" href={`/repository/${section.id}`} key={section.id}>
            <span className="curriculum-number">{String(index + 1).padStart(2, "0")}</span>
            <BookOpen size={19} />
            <div><h2>{section.title}</h2><p>{section.description}</p><small>NOTES COMING SOON</small></div>
            <ArrowRight size={18} />
          </Link>
        ))}
        {filtered.length === 0 && <p className="search-empty">No curriculum sections match “{query}”.</p>}
      </div>
    </>
  );
}
