import { Suspense } from "react";
import type { Metadata } from "next";
import { unwrapCollection } from "@/lib/api-response";
import { buildMetadataFromSeo } from "@/lib/seo";
import { StatePanel } from "@/components/ui/StatePanel";
import {
  ContactForm,
  ContactHero,
  ContactInformation,
  getContactPage,
} from "@/modules/contact";
import { getProjects } from "@/modules/projects";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getContactPage();
  return buildMetadataFromSeo(data?.seo, {
    title: "Contact & Enquiries",
    description:
      "Contact Sarvesh Energy for solar, wind, hybrid project partnerships, commercial enquiries, and corporate communications.",
    path: "/contact",
  });
}

async function ContactFormWrapper({
  searchParams,
  formTitle,
  formDescription,
  categories,
  successTitle,
  successMessage,
}: {
  searchParams: Promise<{ project?: string; category?: string }>;
  formTitle?: string | null;
  formDescription?: string | null;
  categories?: string[] | null;
  successTitle?: string | null;
  successMessage?: string | null;
}) {
  const resolved = await searchParams;
  const projectsResult = await getProjects({ pageSize: 50 });
  const { items: projects } = unwrapCollection(projectsResult);

  return (
    <ContactForm
      formTitle={formTitle}
      formDescription={formDescription}
      categories={categories}
      projects={projects}
      initialProjectId={resolved.project}
      initialCategory={resolved.category}
      successTitle={successTitle}
      successMessage={successMessage}
    />
  );
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string; category?: string }>;
}) {
  const { data, error } = await getContactPage();

  if (error) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-24">
        <StatePanel
          variant="error"
          title="Unable to Load Contact Information"
          description={error.message}
        />
      </section>
    );
  }

  return (
    <>
      <ContactHero hero={data?.hero} />

      <section className="py-16">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ContactInformation
                title={data?.infoTitle}
                description={data?.infoDescription}
                details={data?.contactDetails}
              />
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[520px] animate-pulse rounded-2xl bg-[#f2f0ea]" />
                }
              >
                <ContactFormWrapper
                  searchParams={searchParams}
                  formTitle={data?.formTitle}
                  formDescription={data?.formDescription}
                  categories={data?.enquiryCategories}
                  successTitle={data?.successTitle}
                  successMessage={data?.successMessage}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
