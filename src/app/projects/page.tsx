import type { Metadata } from "next";
import { unwrapCollection } from "@/lib/api-response";
import { ProjectCTA, ProjectGrid, ProjectHero, getProjects } from "@/modules/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Sarvesh Energy's solar, wind, hybrid, and energy storage projects across development and operational stages.",
};

export default async function ProjectsPage() {
  const result = await getProjects();
  const { items, isError, errorMessage } = unwrapCollection(result);

  return (
    <>
      <ProjectHero />
      <ProjectGrid
        projects={items}
        isError={isError}
        errorMessage={errorMessage}
      />
      <ProjectCTA />
    </>
  );
}
