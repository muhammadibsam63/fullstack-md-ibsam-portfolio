"use client";

import dynamic from "next/dynamic";
import type { Project } from "@/lib/queries";

const ProjectUniverse = dynamic(() => import("./ProjectUniverse"), {
  ssr: false,
  loading: () => null,
});

export default function ProjectUniverseClient({ projects }: { projects: Project[] }) {
  return <ProjectUniverse projects={projects} />;
}
