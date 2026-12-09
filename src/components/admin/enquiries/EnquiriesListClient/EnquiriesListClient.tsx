"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Mail, Phone } from "lucide-react";
import {
  listAdminEnquiries,
  type AdminEnquiryRecord,
} from "@/services/admin/enquiry.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import type { EnquiriesListClientProps } from "./EnquiriesListClient.types";
import styles from "./EnquiriesListClient.module.scss";

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Qualified",
  "Quotation Sent",
  "Follow-up",
  "Converted",
  "Closed",
  "In Review",
  "Responded",
  "Archived",
];

function badgeTone(status: string) {
  if (status === "New") return "gold" as const;
  if (status === "Converted" || status === "Responded") return "emerald" as const;
  if (status === "Closed" || status === "Archived") return "charcoal" as const;
  return "forest" as const;
}

export function EnquiriesListClient({ initialStatusFilter = "" }: EnquiriesListClientProps) {
  const { showToast } = useToast();
  const [items, setItems] = useState<AdminEnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    const res = await listAdminEnquiries({ status: statusFilter, search });
    if (res.ok && Array.isArray(res.data?.data)) {
      setItems(res.data.data);
    } else {
      showToast({
        variant: "error",
        title: "Failed to load enquiries",
        description: res.error?.message,
      });
    }
    setLoading(false);
  }, [statusFilter, search, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Customer & Partner Leads"
        title="Enquiry Inbox & Workflow"
        description="Manage incoming corporate enquiries, assign owners, track follow-ups, and advance workflow statuses."
      />

      <div className={styles.tabs}>
        <button
          type="button"
          onClick={() => setStatusFilter("New")}
          className={`${styles.tabBtn} ${statusFilter === "New" ? styles.tabActive : ""}`}
        >
          New Inbox
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter("")}
          className={`${styles.tabBtn} ${statusFilter === "" ? styles.tabActive : ""}`}
        >
          All Enquiries
        </button>
      </div>

      <div className={styles.filters}>
        <input
          type="search"
          className={styles.input}
          placeholder="Search name, company, email, subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={styles.input}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton variant="table" rows={5} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No enquiries found"
          description="Submitted enquiries from the public /contact page appear here automatically."
        />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Contact</th>
                <th>Category &amp; Subject</th>
                <th>Assigned To</th>
                <th>Follow-up</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((enq) => (
                <tr key={enq.documentId}>
                  <td>
                    <Link
                      href={`/admin/enquiries/${enq.documentId}`}
                      className={styles.nameLink}
                    >
                      {enq.fullName}
                    </Link>
                    <span className={styles.subText}>
                      {enq.companyName || enq.email}
                    </span>
                  </td>
                  <td>
                    <strong>{enq.enquiryCategory}</strong>
                    <span className={styles.subText}>{enq.subject}</span>
                  </td>
                  <td>{enq.assignedTo || "Unassigned"}</td>
                  <td>{enq.followUpDate || "—"}</td>
                  <td>
                    <StatusBadge
                      label={enq.enquiryStatus || "New"}
                      tone={badgeTone(enq.enquiryStatus || "New")}
                    />
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1.5">
                      <Link
                        href={`/admin/enquiries/${enq.documentId}`}
                        className={styles.viewBtn}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Manage</span>
                      </Link>
                      <a href={`mailto:${enq.email}`} className={styles.viewBtn} title="Email">
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                      <a href={`tel:${enq.phone}`} className={styles.viewBtn} title="Call">
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
