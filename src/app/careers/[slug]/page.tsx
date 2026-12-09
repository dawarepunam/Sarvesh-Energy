import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { unwrapCollection } from "@/lib/api-response";
import { buildMetadataFromSeo } from "@/lib/seo";
import { StatePanel } from "@/components/ui/StatePanel";
import {
  ApplicationForm,
  CareersHero,
  JobDetails,
  getJobBySlug,
  getJobs,
} from "@/modules/careers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getJobBySlug(slug);
  return buildMetadataFromSeo(data?.seo, {
    title: data?.title || "Career Opportunity",
    description: data?.summary || "Apply for open positions at Sarvesh Energy.",
    path: `/careers/${slug}`,
  });
}

async function CareerDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [{ data: job, error }, jobsResult] = await Promise.all([
    getJobBySlug(slug),
    getJobs(),
  ]);

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Position"
          description={error.message}
        />
      </section>
    );
  }

  if (!job) {
    notFound();
  }

  const { items: allJobs } = unwrapCollection(jobsResult);
  const selectableJobs =
    allJobs.some((item) => item.documentId === job.documentId)
      ? allJobs
      : [job, ...allJobs];

  return (
    <>
      <CareersHero
        title={job.title}
        subtitle={`${job.department} • ${job.location} • ${job.employmentType}`}
        breadcrumbs={[
          { label: "Careers", href: "/careers" },
          { label: job.title },
        ]}
      />

      <section className="py-14">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <JobDetails job={job} />
            </div>
            <div className="lg:col-span-5">
              <ApplicationForm
                jobs={selectableJobs}
                selectedJobDocumentId={job.documentId}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-24" />}>
      <CareerDetailContent params={params} />
    </Suspense>
  );
}
