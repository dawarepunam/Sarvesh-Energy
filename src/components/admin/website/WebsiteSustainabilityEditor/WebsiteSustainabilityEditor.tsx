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
import type { WebsiteSustainabilityEditorProps } from "./WebsiteSustainabilityEditor.types";
import styles from "./WebsiteSustainabilityEditor.module.scss";

type AnyObj = Record<string, unknown>;

function thumb(media: unknown): string | null {
  if (media && typeof media === "object" && "url" in media && typeof (media as AnyObj).url === "string") {
    const u = String((media as AnyObj).url);
    return u.startsWith("http") ? u : `${getStrapiBaseUrl()}${u}`;
  }
  return null;
}

export function WebsiteSustainabilityEditor({ readOnly }: WebsiteSustainabilityEditorProps) {
  const { showToast } = useToast();
  const [sustainDoc, setSustainDoc] = useState<AnyObj | null>(null);
  const [growthDoc, setGrowthDoc] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerTarget, setPickerTarget] = useState<null | { kind: "pillar" | "plan"; idx: number }>(
    null
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [sRes, gRes] = await Promise.all([
      getWebsiteSingleType<AnyObj>("sustainability"),
      getWebsiteSingleType<AnyObj>("future-growth"),
    ]);

    if (!sRes.ok || !sRes.data?.data) {
      setError(sRes.error?.message || "Failed to load Sustainability.");
    } else {
      setSustainDoc(sRes.data.data);
      setGrowthDoc(gRes.data?.data ?? null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const pillars = Array.isArray(sustainDoc?.environmentalInitiatives)
    ? (sustainDoc!.environmentalInitiatives as AnyObj[])
    : [];
  const plans = Array.isArray(growthDoc?.expansionPlans)
    ? (growthDoc!.expansionPlans as AnyObj[])
    : [];

  const handleSave = async (publish: boolean) => {
    if (!sustainDoc) return;
    setSaving(true);

    const sRes = await updateWebsiteSingleType(
      "sustainability",
      {
        hero: sustainDoc.hero,
        overview: sustainDoc.overview,
        initiativesEyebrow: sustainDoc.initiativesEyebrow,
        initiativesTitle: sustainDoc.initiativesTitle,
        environmentalInitiatives: pillars,
        responsibleDevelopmentTitle: sustainDoc.responsibleDevelopmentTitle,
        responsibleDevelopmentSummary: sustainDoc.responsibleDevelopmentSummary,
        responsibleDevelopmentBody: sustainDoc.responsibleDevelopmentBody,
        highlights: sustainDoc.highlights,
      },
      publish
    );

    let gOk = true;
    if (growthDoc) {
      const gRes = await updateWebsiteSingleType(
        "future-growth",
        {
          hero: growthDoc.hero,
          overview: growthDoc.overview,
          plansEyebrow: growthDoc.plansEyebrow,
          plansTitle: growthDoc.plansTitle,
          expansionPlans: plans,
          opportunitiesTitle: growthDoc.opportunitiesTitle,
          opportunitiesSummary: growthDoc.opportunitiesSummary,
          opportunitiesBody: growthDoc.opportunitiesBody,
        },
        publish
      );
      gOk = gRes.ok;
    }

    setSaving(false);
    if (!sRes.ok || !gOk) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: sRes.error?.message || "Could not update Sustainability or Future Growth.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Sustainability & Future Growth published" : "Draft saved",
      description: "Public /sustainability and /future-growth pages revalidated.",
    });
  };

  return (
    <>
      <WebsiteFormShell
        title="Sustainability & Future Initiatives"
        subtitle="Manage Sustainability pillars, descriptions, images, governance practices, and Future Growth strategy."
        loading={loading}
        saving={saving}
        error={error}
        readOnly={readOnly}
        onRetry={() => void loadData()}
        onSaveDraft={() => void handleSave(false)}
        onPublish={() => void handleSave(true)}
      >
        <section className={websiteFormStyles.sectionCard}>
          <div className={websiteFormStyles.repeatHeader}>
            <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
              Sustainability Pillars ({pillars.length})
            </h3>
            {!readOnly ? (
              <button
                type="button"
                onClick={() =>
                  setSustainDoc((prev) =>
                    prev
                      ? {
                          ...prev,
                          environmentalInitiatives: [
                            ...pillars,
                            {
                              title: "",
                              category: "Sustainability",
                              summary: "",
                              impactNote: "Committed Sustainability Pillar",
                              verificationStatus: "Committed Standard",
                            },
                          ],
                        }
                      : prev
                  )
                }
                className={websiteFormStyles.btnSecondary}
              >
                <Plus className="h-4 w-4" />
                <span>Add Pillar</span>
              </button>
            ) : null}
          </div>

          {pillars.map((pillar, idx) => (
            <div key={idx} className={websiteFormStyles.repeatItem}>
              <div className={websiteFormStyles.repeatHeader}>
                <span className={websiteFormStyles.repeatTitle}>
                  Pillar #{idx + 1} · {String(pillar.title || "Untitled")}
                </span>
                {!readOnly ? (
                  <button
                    type="button"
                    onClick={() =>
                      setSustainDoc((p) =>
                        p
                          ? {
                              ...p,
                              environmentalInitiatives: pillars.filter((_, i) => i !== idx),
                            }
                          : p
                      )
                    }
                    className={websiteFormStyles.removeBtn}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                ) : null}
              </div>

              <div className={websiteFormStyles.mediaRow}>
                {thumb(pillar.image) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumb(pillar.image)!}
                    alt={String(pillar.title || "Pillar")}
                    className={websiteFormStyles.mediaThumb}
                  />
                ) : null}
                {!readOnly ? (
                  <button
                    type="button"
                    onClick={() => setPickerTarget({ kind: "pillar", idx })}
                    className={websiteFormStyles.btnSecondary}
                  >
                    <ImageIcon className="h-4 w-4" />
                    <span>Select Image</span>
                  </button>
                ) : null}
              </div>

              <div className={websiteFormStyles.gridTwo}>
                <input
                  className={websiteFormStyles.input}
                  placeholder="Pillar Title"
                  value={String(pillar.title || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setSustainDoc((p) =>
                      p
                        ? {
                            ...p,
                            environmentalInitiatives: pillars.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item
                            ),
                          }
                        : p
                    )
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="Category"
                  value={String(pillar.category || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setSustainDoc((p) =>
                      p
                        ? {
                            ...p,
                            environmentalInitiatives: pillars.map((item, i) =>
                              i === idx ? { ...item, category: e.target.value } : item
                            ),
                          }
                        : p
                    )
                  }
                />
              </div>
              <textarea
                className={websiteFormStyles.textarea}
                placeholder="Pillar Description"
                value={String(pillar.summary || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setSustainDoc((p) =>
                    p
                      ? {
                          ...p,
                          environmentalInitiatives: pillars.map((item, i) =>
                            i === idx ? { ...item, summary: e.target.value } : item
                          ),
                        }
                      : p
                  )
                }
              />
            </div>
          ))}
        </section>

        {growthDoc ? (
          <section className={websiteFormStyles.sectionCard}>
            <div className={websiteFormStyles.repeatHeader}>
              <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
                Future Growth &amp; Initiatives ({plans.length})
              </h3>
              {!readOnly ? (
                <button
                  type="button"
                  onClick={() =>
                    setGrowthDoc((prev) =>
                      prev
                        ? {
                            ...prev,
                            expansionPlans: [
                              ...plans,
                              {
                                title: "",
                                horizon: "Proposed Initiative",
                                targetCapacity: "",
                                planStatus: "Proposed",
                                summary: "",
                                region: "India",
                              },
                            ],
                          }
                        : prev
                    )
                  }
                  className={websiteFormStyles.btnSecondary}
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Future Initiative</span>
                </button>
              ) : null}
            </div>

            {plans.map((plan, idx) => (
              <div key={idx} className={websiteFormStyles.repeatItem}>
                <div className={websiteFormStyles.repeatHeader}>
                  <span className={websiteFormStyles.repeatTitle}>
                    Initiative #{idx + 1} · {String(plan.title || "Untitled")}
                  </span>
                  {!readOnly ? (
                    <button
                      type="button"
                      onClick={() =>
                        setGrowthDoc((p) =>
                          p
                            ? {
                                ...p,
                                expansionPlans: plans.filter((_, i) => i !== idx),
                              }
                            : p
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
                    placeholder="Initiative Title"
                    value={String(plan.title || "")}
                    disabled={readOnly}
                    onChange={(e) =>
                      setGrowthDoc((p) =>
                        p
                          ? {
                              ...p,
                              expansionPlans: plans.map((item, i) =>
                                i === idx ? { ...item, title: e.target.value } : item
                              ),
                            }
                          : p
                      )
                    }
                  />
                  <input
                    className={websiteFormStyles.input}
                    placeholder="Target Capacity / Scope"
                    value={String(plan.targetCapacity || "")}
                    disabled={readOnly}
                    onChange={(e) =>
                      setGrowthDoc((p) =>
                        p
                          ? {
                              ...p,
                              expansionPlans: plans.map((item, i) =>
                                i === idx ? { ...item, targetCapacity: e.target.value } : item
                              ),
                            }
                          : p
                      )
                    }
                  />
                </div>
                <textarea
                  className={websiteFormStyles.textarea}
                  placeholder="Summary"
                  value={String(plan.summary || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setGrowthDoc((p) =>
                      p
                        ? {
                            ...p,
                            expansionPlans: plans.map((item, i) =>
                              i === idx ? { ...item, summary: e.target.value } : item
                            ),
                          }
                        : p
                    )
                  }
                />
              </div>
            ))}
            <p className={styles.note}>
              Proposed and under-process capacities remain clearly separated from operational figures.
            </p>
          </section>
        ) : null}
      </WebsiteFormShell>

      <MediaPickerModal
        open={pickerTarget !== null}
        title="Select Sustainability Image"
        imagesOnly
        onClose={() => setPickerTarget(null)}
        onSelect={(file) => {
          if (!pickerTarget) return;
          const mediaObj = { id: file.id, url: file.url };
          if (pickerTarget.kind === "pillar") {
            setSustainDoc((p) =>
              p
                ? {
                    ...p,
                    environmentalInitiatives: pillars.map((item, i) =>
                      i === pickerTarget.idx ? { ...item, image: mediaObj } : item
                    ),
                  }
                : p
            );
          }
        }}
      />
    </>
  );
}
