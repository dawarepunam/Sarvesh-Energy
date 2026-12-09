import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { requireAdminSession } from "@/lib/admin/session";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import styles from "./CareersPage.module.scss";

export const metadata: Metadata = { title: "Careers Management" };

async function PageInner() {
  await requireAdminSession("careers");

  return (
    <div>
      <PageHeader
        eyebrow="Recruitment & HR Operations"
        title="Careers Management"
        description="Manage open corporate positions and screen candidate job applications with secure resume downloads."
      />

      <div className={styles.grid}>
        <Link href="/admin/careers/jobs" className={styles.card}>
          <div>
            <h3 className={styles.title}>Job Openings</h3>
            <p className={styles.desc}>
              Create, edit, publish, unpublish, and set deadlines for public career listings.
            </p>
          </div>
          <div className={styles.foot}>
            <span>Manage Jobs</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Link>

        <Link href="/admin/careers/applications" className={styles.card}>
          <div>
            <h3 className={styles.title}>Candidate Applications</h3>
            <p className={styles.desc}>
              Review applicant resumes, update shortlisting/interview stages, and store HR notes.
            </p>
          </div>
          <div className={styles.foot}>
            <span>Review Applications</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function AdminCareersPage() {
  return (
    <Suspense fallback={<LoadingSkeleton variant="cards" rows={2} />}>
      <PageInner />
    </Suspense>
  );
}
