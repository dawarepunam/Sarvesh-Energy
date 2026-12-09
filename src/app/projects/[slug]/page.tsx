import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StatePanel } from "@/components/ui/StatePanel";
import { buildMetadataFromSeo } from "@/lib/seo";
import {
  ProjectCTA,
  ProjectDetails,
  ProjectGallery,
  ProjectHero,
  ProjectLocation,
  ProjectSpecifications,
  getProjectBySlug,
} from "@/modules/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getProjectBySlug(slug);
  return buildMetadataFromSeo(data?.seo, {
    title: data?.title || "Project Details",
    description: data?.summary || "Sarvesh Energy renewable energy project details.",
    path: `/projects/${slug}`,
  });
}

async function ProjectDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: project, error } = await getProjectBySlug(slug);

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Project"
          description={error.message}
        />
      </section>
    );
  }

  if (!project) {
    notFound();
  }

  return (
    <>
      <ProjectHero
        title={project.title}
        subtitle={`${project.projectType} • ${project.capacityLabel} • ${project.projectStatus}`}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />
      <ProjectDetails project={project} />
      <ProjectSpecifications specifications={project.specifications} />
      <ProjectGallery gallery={project.gallery} projectTitle={project.title} />
      <ProjectLocation project={project} />
      <ProjectCTA project={project} />
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-24" />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
