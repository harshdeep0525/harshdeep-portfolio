"use client";

import { useEffect } from "react";
import { track } from "@/app/lib/analytics";

export default function TrackView({ project }: { project: string }) {
  useEffect(() => { track("case_study_viewed", { project }); }, [project]);
  return null;
}
