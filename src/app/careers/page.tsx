import type { Metadata } from "next";
import { unwrapCollection } from "@/lib/api-response";
import { CareersHero, JobListing, getJobs } from "@/modules/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career openings at Sarvesh Energy across renewable energy engineering, project development, and operations.",
};

export default async function CareersPage() {
  const result = await getJobs();
  const { items, isError, errorMessage } = unwrapCollection(result);

  return (
    <>
      <CareersHero />
      <JobListing jobs={items} isError={isError} errorMessage={errorMessage} />
    </>
  );
}
