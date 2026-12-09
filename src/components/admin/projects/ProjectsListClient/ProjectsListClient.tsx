"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import {
  deleteAdminProject,
  listAdminProjects,
  publishAdminProject,
  unpublishAdminProject,
  type AdminProjectRecord,
} from "@/services/admin/project.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { StatusBadge } from "@/components/admin/common/StatusBadge";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { EmptyState } from "@/components/admin/common/EmptyState";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import type { ProjectsListClientProps } from "./ProjectsListClient.types";
import styles from "./ProjectsListClient.module.scss";

const PAGE_SIZE = 10;

export function ProjectsListClient({ readOnly }: ProjectsListClientProps) {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState<"updated" | "title">("updated");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<AdminProjectRecord | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    const res = await listAdminProjects();
    if (res.ok && Array.isArray(res.data?.data)) {
      setProjects(res.data.data);
    } else {
      showToast({
        variant: "error",
        title: "Failed to load projects",
        description: res.error?.message || "Check backend connection.",
      });
    }
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (typeFilter && p.projectType !== typeFilter) return false;
      if (statusFilter && p.projectStatus !== statusFilter) return false;
      if (q) {
        const hay = `${p.title} ${p.location} ${p.stateRegion || ""} ${p.capacityLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    });
  }, [projects, search, typeFilter, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const togglePublish = async (project: AdminProjectRecord) => {
    const isPub = project.publicationState === "published";
    const res = isPub
      ? await unpublishAdminProject(project.documentId)
      : await publishAdminProject(project.documentId);

    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Action failed",
        description: res.error?.message || "Could not update publication state.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: isPub ? "Moved to Draft" : "Project Published",
      description: `${project.title} updated and public cache revalidated.`,
    });
    void loadProjects();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await deleteAdminProject(deleteTarget.documentId);
    setDeleteTarget(null);
    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Delete failed",
        description: res.error?.message || "Could not delete project.",
      });
      return;
    }
    showToast({ variant: "success", title: "Project deleted" });
    void loadProjects();
  };

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow="Portfolio & Pipeline"
        title="Project Management"
        description="Manage solar, wind, hybrid, and energy storage projects with draft/publish workflow and public route sync."
        actions={
          !readOnly ? (
            <Link href="/admin/projects/new" className={styles.addBtn}>
              <Plus className="h-4 w-4" />
              <span>Add Project</span>
            </Link>
          ) : null
        }
      />

      <div className={styles.filtersCard}>
        <input
          type="search"
          className={styles.input}
          placeholder="Search title, location, capacity..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <select
          className={styles.input}
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Categories</option>
          <option value="Solar">Solar</option>
          <option value="Wind">Wind</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Energy Storage">Energy Storage</option>
        </select>
        <select
          className={styles.input}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Statuses</option>
          <option value="Proposed">Proposed</option>
          <option value="Under Development">Under Development</option>
          <option value="In Progress">In Progress</option>
          <option value="Operational">Operational</option>
        </select>
        <select
          className={styles.input}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "updated" | "title")}
        >
          <option value="updated">Sort: Recently Updated</option>
          <option value="title">Sort: Title A–Z</option>
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton variant="table" rows={5} />
      ) : paged.length === 0 ? (
        <EmptyState
          title="No matching projects"
          description="Try adjusting your search or filter selections, or create a new project."
        />
      ) : (
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Project</th>
                <th>Category</th>
                <th>Capacity</th>
                <th>Location</th>
                <th>Project Status</th>
                <th>Publication</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((p) => (
                <tr key={p.documentId}>
                  <td>
                    <Link href={`/admin/projects/${p.documentId}`} className={styles.titleLink}>
                      {p.title}
                    </Link>
                    <span className={styles.slugText}>/{p.slug}</span>
                  </td>
                  <td>{p.projectType}</td>
                  <td>{p.capacityLabel}</td>
                  <td>
                    {p.location}
                    {p.stateRegion ? `, ${p.stateRegion}` : ""}
                  </td>
                  <td>
                    <StatusBadge
                      label={p.projectStatus}
                      tone={p.projectStatus === "Operational" ? "emerald" : "gold"}
                    />
                  </td>
                  <td>
                    <StatusBadge
                      label={p.publicationState === "published" ? "Published" : "Draft"}
                      tone={p.publicationState === "published" ? "forest" : "charcoal"}
                    />
                  </td>
                  <td>
                    <div className={styles.actionsCell}>
                      <Link
                        href={`/admin/projects/${p.documentId}`}
                        className={styles.actionBtn}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>{readOnly ? "View" : "Edit"}</span>
                      </Link>
                      {p.publicationState === "published" ? (
                        <Link
                          href={`/projects/${p.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionBtn}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}
                      {!readOnly ? (
                        <>
                          <button
                            type="button"
                            onClick={() => void togglePublish(p)}
                            className={styles.actionBtn}
                          >
                            {p.publicationState === "published" ? "Unpublish" : "Publish"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p)}
                            className={styles.deleteBtn}
                            aria-label={`Delete ${p.title}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.pagination}>
            <span>
              Showing {paged.length} of {filtered.length} projects (Page {page} of {totalPages})
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className={styles.actionBtn}
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className={styles.actionBtn}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        description={`Deleting "${deleteTarget?.title || ""}" removes it permanently from Strapi. Confirm only if intended.`}
        variant="danger"
        confirmLabel="Delete Project"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
