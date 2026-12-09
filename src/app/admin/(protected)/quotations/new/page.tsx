import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAdminSession } from "@/lib/admin/session";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { QuotationBuilderForm } from "@/components/admin/quotations/QuotationBuilderForm";
import styles from "./NewQuotationPage.module.scss";

export const metadata: Metadata = { title: "Create Quotation" };

async function PageInner({
  searchParams,
}: {
  searchParams: Promise<{
    enquiryId?: string;
    name?: string;
    email?: string;
    company?: string;
    service?: string;
  }>;
}) {
  await requireAdminSession("quotations");
  const params = await searchParams;
  return (
    <div className={styles.page}>
      <QuotationBuilderForm
        initialEnquiryId={params.enquiryId}
        initialName={params.name}
        initialEmail={params.email}
        initialCompany={params.company}
        initialService={params.service}
      />
    </div>
  );
}

export default function AdminNewQuotationPage({
  searchParams,
}: {
  searchParams: Promise<{
    enquiryId?: string;
    name?: string;
    email?: string;
    company?: string;
    service?: string;
  }>;
}) {
  return (
    <Suspense fallback={<LoadingSkeleton variant="block" />}>
      <PageInner searchParams={searchParams} />
    </Suspense>
  );
}
