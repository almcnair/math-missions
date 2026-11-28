import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Mission } from "@/lib/mission-schema";
import { getUserLocale } from "@/i18n/locale-actions";
import dividingFractions from "@/content/missions/dividing-fractions-v1.json";
import equivalentFractions from "@/content/missions/equivalent-fractions-v1.json";
import ratiosIntro from "@/content/missions/ratios-intro-v1.json";
import ratiosLab from "@/content/missions/ratios-lab-v1.json";
import scalingRatios from "@/content/missions/scaling-ratios-v1.json";
import cargoCalibrationV1 from "@/content/missions/cargo-calibration-v1.json";
// Spanish variants (i18n Phase 3, 2026-11-28). Each mirrors its English
// sibling's schema exactly — only translatable prose differs. Falls back to
// English below if a given mission has no Spanish file yet.
import dividingFractionsEs from "@/content/missions/dividing-fractions-v1.es.json";
import equivalentFractionsEs from "@/content/missions/equivalent-fractions-v1.es.json";
import ratiosIntroEs from "@/content/missions/ratios-intro-v1.es.json";
import ratiosLabEs from "@/content/missions/ratios-lab-v1.es.json";
import scalingRatiosEs from "@/content/missions/scaling-ratios-v1.es.json";
import cargoCalibrationV1Es from "@/content/missions/cargo-calibration-v1.es.json";
import PlayClient from "./client";
import { loadMissionRun } from "./run-actions";

const REGISTRY_EN: Record<string, Mission> = {
  "dividing-fractions-v1":      dividingFractions   as Mission,
  "equivalent-fractions-v1":    equivalentFractions as Mission,
  "ratios-intro-v1":            ratiosIntro         as Mission,
  "ratios-lab-v1":              ratiosLab           as Mission,
  "scaling-ratios-v1":          scalingRatios       as Mission,
  "cargo-calibration-v1":       cargoCalibrationV1  as Mission,
};

const REGISTRY_ES: Record<string, Mission> = {
  "dividing-fractions-v1":      dividingFractionsEs   as Mission,
  "equivalent-fractions-v1":    equivalentFractionsEs as Mission,
  "ratios-intro-v1":            ratiosIntroEs         as Mission,
  "ratios-lab-v1":              ratiosLabEs           as Mission,
  "scaling-ratios-v1":          scalingRatiosEs       as Mission,
  "cargo-calibration-v1":       cargoCalibrationV1Es  as Mission,
};

export default async function PlayPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const locale = await getUserLocale();
  // Fall back to English for any mission id without a Spanish file yet —
  // keeps this from hard-failing as new missions get added ahead of their
  // translation.
  const mission = (locale === "es" ? REGISTRY_ES[id] : undefined) ?? REGISTRY_EN[id];
  if (!mission) notFound();

  // Server-side load of any saved mid-mission run for this user. Returns
  // null for anonymous (demo) visitors or when nothing is saved. Passed as
  // a prop so MissionPlayer can show the Resume? prompt on mount without
  // another round-trip.
  const savedRun = await loadMissionRun(id);

  // Suspense boundary required because PlayClient calls useSearchParams() to
  // resolve the Home button's return target (?from=author|bridge|teacher).
  return (
    <Suspense fallback={null}>
      <PlayClient mission={mission} savedRun={savedRun} />
    </Suspense>
  );
}
