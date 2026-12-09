"use client";

import { useCallback, useEffect, useState } from "react";
import { Image as ImageIcon, Plus, Trash2 } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  getWebsiteSingleType,
  updateWebsiteSingleType,
} from "@/services/admin/website.service";
import { useToast } from "@/hooks/admin";
import { MediaPickerModal } from "@/components/admin/media/MediaPickerModal";
import { WebsiteFormShell, websiteFormStyles } from "../WebsiteFormShell";
import type { WebsiteCompanyEditorProps } from "./WebsiteCompanyEditor.types";
import styles from "./WebsiteCompanyEditor.module.scss";

type AnyObj = Record<string, unknown>;

function thumb(media: unknown): string | null {
  if (media && typeof media === "object" && "url" in media && typeof (media as AnyObj).url === "string") {
    const u = String((media as AnyObj).url);
    return u.startsWith("http") ? u : `${getStrapiBaseUrl()}${u}`;
  }
  return null;
}

export function WebsiteCompanyEditor({ readOnly }: WebsiteCompanyEditorProps) {
  const { showToast } = useToast();
  const [doc, setDoc] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await getWebsiteSingleType<AnyObj>("company");
    if (!res.ok || !res.data?.data) {
      setError(res.error?.message || "Failed to load Company Single Type.");
    } else {
      setDoc(res.data.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSave = async (publish: boolean) => {
    if (!doc) return;
    setSaving(true);
    const res = await updateWebsiteSingleType(
      "company",
      {
        hero: doc.hero,
        aboutTitle: doc.aboutTitle,
        aboutSummary: doc.aboutSummary,
        aboutBody: doc.aboutBody,
        aboutImage: doc.aboutImage,
        overview: doc.overview,
        visionMission: doc.visionMission,
        coreValuesEyebrow: doc.coreValuesEyebrow,
        coreValuesTitle: doc.coreValuesTitle,
        coreValues: doc.coreValues,
        highlightsTitle: doc.highlightsTitle,
        highlights: doc.highlights,
      },
      publish
    );
    setSaving(false);

    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: res.error?.message || "Could not save Company settings.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Company profile published" : "Draft saved",
      description: "Public /company page updated and revalidated.",
    });
  };

  const overview = (doc?.overview as AnyObj) || {};
  const vm = (doc?.visionMission as AnyObj) || {};
  const coreValues = Array.isArray(doc?.coreValues) ? (doc!.coreValues as AnyObj[]) : [];

  return (
    <>
      <WebsiteFormShell
        title="Company Overview, Vision, Mission, Core Values & Governance"
        subtitle="Manage Company Overview, CRS Group narrative, Vision & Mission, 6 Core Values, and Governance & Management."
        loading={loading}
        saving={saving}
        error={error}
        readOnly={readOnly}
        onRetry={() => void loadData()}
        onSaveDraft={() => void handleSave(false)}
        onPublish={() => void handleSave(true)}
      >
        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>About Company</h3>
          <div className={websiteFormStyles.mediaRow}>
            {thumb(doc?.aboutImage) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb(doc?.aboutImage)!} alt="About Company" className={websiteFormStyles.mediaThumb} />
            ) : null}
            {!readOnly ? (
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className={websiteFormStyles.btnSecondary}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Select Company Image</span>
              </button>
            ) : null}
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>About Title</label>
            <input
              className={websiteFormStyles.input}
              value={String(doc?.aboutTitle || "")}
              disabled={readOnly}
              onChange={(e) => setDoc((d) => (d ? { ...d, aboutTitle: e.target.value } : d))}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>About Summary</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(doc?.aboutSummary || "")}
              disabled={readOnly}
              onChange={(e) => setDoc((d) => (d ? { ...d, aboutSummary: e.target.value } : d))}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>About Body (CRS Group &amp; Strategy)</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(doc?.aboutBody || "")}
              disabled={readOnly}
              onChange={(e) => setDoc((d) => (d ? { ...d, aboutBody: e.target.value } : d))}
            />
          </div>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>Governance &amp; Management</h3>
          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Section Eyebrow</label>
              <input
                className={websiteFormStyles.input}
                value={String(overview.eyebrow || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setDoc((d) => (d ? { ...d, overview: { ...overview, eyebrow: e.target.value } } : d))
                }
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Governance Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(overview.title || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setDoc((d) => (d ? { ...d, overview: { ...overview, title: e.target.value } } : d))
                }
              />
            </div>
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Governance Summary</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(overview.summary || "")}
              disabled={readOnly}
              onChange={(e) =>
                setDoc((d) => (d ? { ...d, overview: { ...overview, summary: e.target.value } } : d))
              }
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Collaborative Execution &amp; Management Details</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(overview.body || "")}
              disabled={readOnly}
              onChange={(e) =>
                setDoc((d) => (d ? { ...d, overview: { ...overview, body: e.target.value } } : d))
              }
            />
          </div>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>Vision &amp; Mission</h3>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Vision Statement</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(vm.visionStatement || "")}
              disabled={readOnly}
              onChange={(e) =>
                setDoc((d) =>
                  d ? { ...d, visionMission: { ...vm, visionStatement: e.target.value } } : d
                )
              }
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Mission Statement</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(vm.missionStatement || "")}
              disabled={readOnly}
              onChange={(e) =>
                setDoc((d) =>
                  d ? { ...d, visionMission: { ...vm, missionStatement: e.target.value } } : d
                )
              }
            />
          </div>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <div className={websiteFormStyles.repeatHeader}>
            <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
              Core Values ({coreValues.length})
            </h3>
            {!readOnly ? (
              <button
                type="button"
                onClick={() =>
                  setDoc((d) =>
                    d
                      ? {
                          ...d,
                          coreValues: [
                            ...coreValues,
                            { title: "", description: "", iconName: "shield" },
                          ],
                        }
                      : d
                  )
                }
                className={websiteFormStyles.btnSecondary}
              >
                <Plus className="h-4 w-4" />
                <span>Add Core Value</span>
              </button>
            ) : null}
          </div>

          {coreValues.map((val, idx) => (
            <div key={idx} className={websiteFormStyles.repeatItem}>
              <div className={websiteFormStyles.repeatHeader}>
                <span className={websiteFormStyles.repeatTitle}>
                  Value #{idx + 1} · {String(val.title || "Untitled")}
                </span>
                {!readOnly ? (
                  <button
                    type="button"
                    onClick={() =>
                      setDoc((d) =>
                        d
                          ? { ...d, coreValues: coreValues.filter((_, i) => i !== idx) }
                          : d
                      )
                    }
                    className={websiteFormStyles.removeBtn}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                ) : null}
              </div>
              <div className={websiteFormStyles.gridTwo}>
                <input
                  className={websiteFormStyles.input}
                  placeholder="Title"
                  value={String(val.title || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setDoc((d) =>
                      d
                        ? {
                            ...d,
                            coreValues: coreValues.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item
                            ),
                          }
                        : d
                    )
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="Icon (leaf, shield, sparkles, award, layers)"
                  value={String(val.iconName || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setDoc((d) =>
                      d
                        ? {
                            ...d,
                            coreValues: coreValues.map((item, i) =>
                              i === idx ? { ...item, iconName: e.target.value } : item
                            ),
                          }
                        : d
                    )
                  }
                />
              </div>
              <textarea
                className={websiteFormStyles.textarea}
                placeholder="Description"
                value={String(val.description || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setDoc((d) =>
                    d
                      ? {
                          ...d,
                          coreValues: coreValues.map((item, i) =>
                            i === idx ? { ...item, description: e.target.value } : item
                          ),
                        }
                      : d
                  )
                }
              />
            </div>
          ))}
          <p className={styles.hint}>
            Note: Directors &amp; Promoters are managed on the dedicated Directors Management page.
          </p>
        </section>
      </WebsiteFormShell>

      <MediaPickerModal
        open={pickerOpen}
        title="Select Company Overview Image"
        imagesOnly
        onClose={() => setPickerOpen(false)}
        onSelect={(file) =>
          setDoc((d) => (d ? { ...d, aboutImage: { id: file.id, url: file.url } } : d))
        }
      />
    </>
  );
}
