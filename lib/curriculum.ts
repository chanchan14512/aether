export type CurriculumSection = { id: string; title: string; description: string };

/**
 * Single source of truth for the WSC 2027 curriculum.
 * Replace the placeholder titles and descriptions when the official subtopics are released.
 * The public Repository and Aether Pro both read from this list.
 */
export const curriculumSections: CurriculumSection[] = Array.from({ length: 8 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `section-${number}`,
    title: `Curriculum subtopic ${number}`,
    description: "The official WSC 2027 subtopic description will appear here when the curriculum is released.",
  };
});

export const curriculumTheme = "How Did We Get Here?";
