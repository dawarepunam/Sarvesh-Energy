"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Image as ImageIcon, Loader2, Plus, Save, Trash2, UploadCloud } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  createAdminProject,
  deleteAdminProject,
  getAdminProject,
  updateAdminProject,
  type AdminProjectRecord,
} from "@/services/admin/project.service";
import { useToast } from "@/hooks/admin";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { LoadingSkeleton } from "@/components/admin/common/LoadingSkeleton";
import { ConfirmDialog } from "@/components/admin/common/ConfirmDialog";
import { MediaPickerModal } from "@/components/admin/media/MediaPickerModal";
import type { ProjectEditorFormProps } from "./ProjectEditorForm.types";
import styles from "./ProjectEditorForm.module.scss";

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ProjectEditorForm({ documentId, readOnly }: ProjectEditorFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const isNew = !documentId;

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [projectType, setProjectType] = useState<AdminProjectRecord["projectType"]>("Solar");
  const [projectStatus, setProjectStatus] = useState<AdminProjectRecord["projectStatus"]>("Proposed");
  const [capacityLabel, setCapacityLabel] = useState("");
  const [location, setLocation] = useState("");
  const [stateRegion, setStateRegion] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const [heroImage, setHeroImage] = useState<{ id: number; url: string } | null>(null);
  const [specifications, setSpecifications] = useState<
    Array<{ label: string; value: string; unit?: string }>
  >([]);
  const [publicationState, setPublicationState] = useState<"published" | "draft">("draft");

  useEffect(() => {
    if (!documentId) return;
    setLoading(true);
    void getAdminProject(documentId).then((res) => {
      if (res.ok && res.data?.data) {
        const p = res.data.data;
        setTitle(p.title || "");
        setSlug(p.slug || "");
        setProjectType(p.projectType || "Solar");
        setProjectStatus(p.projectStatus || "Proposed");
        setCapacityLabel(p.capacityLabel || "");
        setLocation(p.location || "");
        setStateRegion(p.stateRegion || "");
        setLatitude(p.latitude != null ? String(p.latitude) : "");
        setLongitude(p.longitude != null ? String(p.longitude) : "");
        setSummary(p.summary || "");
        setDescription(p.description || "");
        setFeatured(Boolean(p.featured));
        setHeroImage(p.heroImage ? { id: p.heroImage.id, url: p.heroImage.url } : null);
        setSpecifications(
          Array.isArray(p.specifications)
            ? p.specifications.map((s) => ({
                label: s.label,
                value: s.value,
                unit: s.unit || "",
              }))
            : []
        );
        setPublicationState(p.publicationState || "draft");
      } else {
        showToast({
          variant: "error",
          title: "Project not found",
          description: res.error?.message || "Could not load project.",
        });
      }
      setLoading(false);
    });
  }, [documentId, showToast]);

  const handleSave = async (publish: boolean) => {
    if (!title.trim() || !location.trim() || !capacityLabel.trim() || !summary.trim()) {
      showToast({
        variant: "warning",
        title: "Validation required",
        description: "Title, Capacity Label, Location, and Summary are required.",
      });
      return;
    }

    setSaving(true);
    const payload = {
      title: title.trim(),
      slug: slug.trim() || slugify(title),
      projectType,
      projectStatus,
      capacityLabel: capacityLabel.trim(),
      location: location.trim(),
      stateRegion: stateRegion.trim() || null,
      latitude: latitude.trim() ? Number(latitude) : null,
      longitude: longitude.trim() ? Number(longitude) : null,
      summary: summary.trim(),
      description: description || "",
      featured,
      heroImage: heroImage?.id ?? null,
      specifications: specifications.map((s) => ({
        label: s.label.trim(),
        value: s.value.trim(),
        unit: s.unit?.trim() || null,
      })),
    };

    const res = documentId
      ? await updateAdminProject(documentId, payload, publish)
      : await createAdminProject(payload, publish);

    setSaving(false);
    if (!res.ok || !res.data?.data) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: res.error?.message || "Could not save project.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Project published" : "Draft saved",
      description: "Changes stored in Strapi and public cache refreshed.",
    });

    if (isNew) {
      router.replace(`/admin/projects/${res.data.data.documentId}`);
    } else {
      setPublicationState(publish ? "published" : "draft");
    }
  };

  const handleDelete = async () => {
    if (!documentId) return;
    const res = await deleteAdminProject(documentId);
    setConfirmDelete(false);
    if (!res.ok) {
      showToast({ variant: "error", title: "Delete failed", description: res.error?.message });
      return;
    }
    showToast({ variant: "success", title: "Project deleted" });
    router.replace("/admin/projects");
  };

  if (loading) {
    return <LoadingSkeleton variant="block" />;
  }

  return (
    <div className={styles.wrap}>
      <PageHeader
        eyebrow={isNew ? "New Portfolio Record" : `Slug: /${slug} (${publicationState})`}
        title={isNew ? "Create Renewable Energy Project" : title || "Edit Project"}
        description="Preserves project identifiers and specifications cleanly without inventing operational claims."
        backHref="/admin/projects"
        backLabel="All Projects"
        actions={
          <div className={styles.actions}>
            {!isNew && publicationState === "published" ? (
              <Link
                href={`/projects/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnSecondary}
              >
                <ExternalLink className="h-4 w-4" />
                <span>Preview Public</span>
              </Link>
            ) : null}
            {!readOnly ? (
              <>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSave(false)}
                  className={styles.btnSecondary}
                >
                  <Save className="h-4 w-4" />
                  <span>Save Draft</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSave(true)}
                  className={styles.btnGold}
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <UploadCloud className="h-4 w-4" />
                  )}
                  <span>{saving ? "Saving..." : "Save & Publish"}</span>
                </button>
                {!isNew ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className={styles.btnDanger}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                ) : null}
              </>
            ) : null}
          </div>
        }
      />

      <section className={styles.card}>
        <h3 className={styles.sectionTitle}>Core Project Information</h3>
        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label className={styles.label}>Project Title *</label>
            <input
              className={styles.input}
              value={title}
              disabled={readOnly}
              onChange={(e) => {
                setTitle(e.target.value);
                if (isNew) setSlug(slugify(e.target.value));
              }}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>URL Slug *</label>
            <input
              className={styles.input}
              value={slug}
              disabled={readOnly}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Category *</label>
            <select
              className={styles.input}
              value={projectType}
              disabled={readOnly}
              onChange={(e) => setProjectType(e.target.value as AdminProjectRecord["projectType"])}
            >
              <option value="Solar">Solar</option>
              <option value="Wind">Wind</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Energy Storage">Energy Storage</option>
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Project Status *</label>
            <select
              className={styles.input}
              value={projectStatus}
              disabled={readOnly}
              onChange={(e) =>
                setProjectStatus(e.target.value as AdminProjectRecord["projectStatus"])
              }
            >
              <option value="Proposed">Proposed</option>
              <option value="Under Development">Under Development</option>
              <option value="In Progress">In Progress</option>
              <option value="Operational">Operational</option>
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Capacity Label *</label>
            <input
              className={styles.input}
              placeholder="e.g. 150 MW (Proposed)"
              value={capacityLabel}
              disabled={readOnly}
              onChange={(e) => setCapacityLabel(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Featured on Homepage</label>
            <select
              className={styles.input}
              value={featured ? "yes" : "no"}
              disabled={readOnly}
              onChange={(e) => setFeatured(e.target.value === "yes")}
            >
              <option value="yes">Yes — Featured</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <h3 className={styles.sectionTitle}>Location, Coordinates &amp; Media</h3>
        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label className={styles.label}>Site Location *</label>
            <input
              className={styles.input}
              value={location}
              disabled={readOnly}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>State / Region</label>
            <input
              className={styles.input}
              value={stateRegion}
              disabled={readOnly}
              onChange={(e) => setStateRegion(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Latitude</label>
            <input
              type="number"
              step="any"
              className={styles.input}
              value={latitude}
              disabled={readOnly}
              onChange={(e) => setLatitude(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Longitude</label>
            <input
              type="number"
              step="any"
              className={styles.input}
              value={longitude}
              disabled={readOnly}
              onChange={(e) => setLongitude(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {heroImage?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={
                heroImage.url.startsWith("http")
                  ? heroImage.url
                  : `${getStrapiBaseUrl()}${heroImage.url}`
              }
              alt={title}
              className={styles.thumb}
            />
          ) : null}
          {!readOnly ? (
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className={styles.btnSecondary}
            >
              <ImageIcon className="h-4 w-4" />
              <span>{heroImage ? "Change Hero Image" : "Select / Upload Image"}</span>
            </button>
          ) : null}
        </div>
      </section>

      <section className={styles.card}>
        <h3 className={styles.sectionTitle}>Narrative &amp; Technical Specifications</h3>
        <div className={styles.field}>
          <label className={styles.label}>Summary *</label>
          <textarea
            className={styles.textarea}
            value={summary}
            disabled={readOnly}
            onChange={(e) => setSummary(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Full Project Outlook / Description</label>
          <textarea
            className={styles.textarea}
            value={description}
            disabled={readOnly}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-between">
          <strong className="text-sm text-[#0f1412]">
            Specifications &amp; Land Area ({specifications.length})
          </strong>
          {!readOnly ? (
            <button
              type="button"
              onClick={() =>
                setSpecifications((prev) => [...prev, { label: "", value: "", unit: "" }])
              }
              className={styles.btnSecondary}
            >
              <Plus className="h-4 w-4" />
              <span>Add Specification</span>
            </button>
          ) : null}
        </div>

        {specifications.map((spec, idx) => (
          <div key={idx} className={styles.specRow}>
            <input
              className={styles.input}
              placeholder="Label (e.g. Identified Land)"
              value={spec.label}
              disabled={readOnly}
              onChange={(e) =>
                setSpecifications((p) =>
                  p.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item))
                )
              }
            />
            <input
              className={styles.input}
              placeholder="Value (e.g. Approximately 400 acres)"
              value={spec.value}
              disabled={readOnly}
              onChange={(e) =>
                setSpecifications((p) =>
                  p.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item))
                )
              }
            />
            <input
              className={styles.input}
              placeholder="Unit / Note"
              value={spec.unit || ""}
              disabled={readOnly}
              onChange={(e) =>
                setSpecifications((p) =>
                  p.map((item, i) => (i === idx ? { ...item, unit: e.target.value } : item))
                )
              }
            />
            {!readOnly ? (
              <button
                type="button"
                onClick={() => setSpecifications((p) => p.filter((_, i) => i !== idx))}
                className={styles.btnSecondary}
                aria-label="Remove specification"
              >
                <Trash2 className="h-4 w-4 text-[#b91c1c]" />
              </button>
            ) : null}
          </div>
        ))}
      </section>

      <MediaPickerModal
        open={pickerOpen}
        title="Select Project Hero Image"
        imagesOnly
        onClose={() => setPickerOpen(false)}
        onSelect={(file) => setHeroImage({ id: file.id, url: file.url })}
      />

      <ConfirmDialog
        open={confirmDelete}
        title="Delete Project"
        description="Are you sure you want to permanently delete this project record?"
        variant="danger"
        confirmLabel="Delete"
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
