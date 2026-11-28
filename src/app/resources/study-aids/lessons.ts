// Lesson content for /resources/study-aids.
//
// Each lesson has a slide deck (viewable inline) and a graphic organizer
// (downloadable PDF). Missing files render as "Coming soon" states.
//
// PD101-cleanup note (2026-11-28): this file previously held 8 lessons that
// were all policy-debate curriculum ("What is debate?", "AFF Basics",
// "NEG + ITAPIN", etc.) inherited from the PD101 fork — not Math Missions
// content. Emptied. See study-aids/page.tsx for the empty-state render.
//
// File conventions (both live under /public/study-aids/):
//   decks/lesson-<n>-deck.pdf
//   organizers/lesson-<n>-organizer.pdf
// Where <n> is the id below (e.g. "1", "2-5", "3"...).

export type Lesson = {
  id: string;              // slug — matches file names
  number: string;          // display, e.g. "1", "2.5"
  title: string;           // display title
  deck?: string;           // path under /public, e.g. "/study-aids/decks/lesson-1-deck.pdf"
  organizer?: string;      // path under /public
};

export const LESSONS: Lesson[] = [];
