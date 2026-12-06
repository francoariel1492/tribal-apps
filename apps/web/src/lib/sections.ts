export const SECTION_SELECTOR = 'main section[id]';

/** Returns the id of the section that is nearest the top of the viewport. */
export function currentSectionId(): string | null {
  const sections = Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR));
  let best: { id: string; distance: number } | null = null;
  for (const section of sections) {
    const distance = Math.abs(section.getBoundingClientRect().top - 96);
    if (!best || distance < best.distance) best = { id: section.id, distance };
  }
  return best?.id ?? null;
}
