"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import {
  getWebsiteSingleType,
  updateWebsiteSingleType,
} from "@/services/admin/website.service";
import { useToast } from "@/hooks/admin";
import { WebsiteFormShell, websiteFormStyles } from "../WebsiteFormShell";
import type { WebsiteVerticalsEditorProps } from "./WebsiteVerticalsEditor.types";
import styles from "./WebsiteVerticalsEditor.module.scss";

type AnyObj = Record<string, unknown>;

export function WebsiteVerticalsEditor({ readOnly }: WebsiteVerticalsEditorProps) {
  const { showToast } = useToast();
  const [verticalDoc, setVerticalDoc] = useState<AnyObj | null>(null);
  const [processDoc, setProcessDoc] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [vRes, pRes] = await Promise.all([
      getWebsiteSingleType<AnyObj>("business-vertical"),
      getWebsiteSingleType<AnyObj>("development-process"),
    ]);

    if (!vRes.ok || !vRes.data?.data) {
      setError(vRes.error?.message || "Failed to load Business Verticals.");
    } else {
      setVerticalDoc(vRes.data.data);
      setProcessDoc(pRes.data?.data ?? null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const updateVerticalBlock = (key: string, field: string, value: unknown) => {
    setVerticalDoc((prev) => {
      if (!prev) return prev;
      const block = (prev[key] as AnyObj) || {};
      return { ...prev, [key]: { ...block, [field]: value } };
    });
  };

  const stages = Array.isArray(processDoc?.stages) ? (processDoc!.stages as AnyObj[]) : [];

  const moveStage = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= stages.length) return;
    const copy = [...stages];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setProcessDoc((prev) =>
      prev
        ? {
            ...prev,
            stages: copy.map((s, idx) => ({ ...s, stageNumber: idx + 1 })),
          }
        : prev
    );
  };

  const handleSave = async (publish: boolean) => {
    if (!verticalDoc) return;
    setSaving(true);

    const vRes = await updateWebsiteSingleType(
      "business-vertical",
      {
        hero: verticalDoc.hero,
        overview: verticalDoc.overview,
        windEnergy: verticalDoc.windEnergy,
        solarEnergy: verticalDoc.solarEnergy,
        generationCapacity: verticalDoc.generationCapacity,
        capacityMetrics: verticalDoc.capacityMetrics,
        highlightsTitle: verticalDoc.highlightsTitle,
        highlights: verticalDoc.highlights,
      },
      publish
    );

    let pOk = true;
    if (processDoc) {
      const pRes = await updateWebsiteSingleType(
        "development-process",
        {
          hero: processDoc.hero,
          overview: processDoc.overview,
          stagesEyebrow: processDoc.stagesEyebrow,
          stagesTitle: processDoc.stagesTitle,
          stages: stages.map((s, idx) => ({ ...s, stageNumber: idx + 1 })),
        },
        publish
      );
      pOk = pRes.ok;
    }

    setSaving(false);
    if (!vRes.ok || !pOk) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: vRes.error?.message || "Could not update Verticals or Development Process.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Verticals & Process published" : "Draft saved",
      description: "Public /business-verticals and /development-process revalidated.",
    });
  };

  const wind = (verticalDoc?.windEnergy as AnyObj) || {};
  const solar = (verticalDoc?.solarEnergy as AnyObj) || {};
  const cap = (verticalDoc?.generationCapacity as AnyObj) || {};

  return (
    <WebsiteFormShell
      title="Business Verticals & Development Process"
      subtitle="Manage Wind Energy, Solar Energy, Generation Capacity metrics, and the 5-stage Project Development Process."
      loading={loading}
      saving={saving}
      error={error}
      readOnly={readOnly}
      onRetry={() => void loadData()}
      onSaveDraft={() => void handleSave(false)}
      onPublish={() => void handleSave(true)}
    >
      <section className={websiteFormStyles.sectionCard}>
        <h3 className={websiteFormStyles.sectionTitle}>Wind Energy Vertical</h3>
        <div className={websiteFormStyles.gridTwo}>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Title</label>
            <input
              className={websiteFormStyles.input}
              value={String(wind.title || "")}
              disabled={readOnly}
              onChange={(e) => updateVerticalBlock("windEnergy", "title", e.target.value)}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Capacity / Scope Label</label>
            <input
              className={websiteFormStyles.input}
              value={String(wind.capacityLabel || "")}
              disabled={readOnly}
              onChange={(e) => updateVerticalBlock("windEnergy", "capacityLabel", e.target.value)}
            />
          </div>
        </div>
        <div className={websiteFormStyles.field}>
          <label className={websiteFormStyles.label}>Summary</label>
          <textarea
            className={websiteFormStyles.textarea}
            value={String(wind.summary || "")}
            disabled={readOnly}
            onChange={(e) => updateVerticalBlock("windEnergy", "summary", e.target.value)}
          />
        </div>
        <div className={websiteFormStyles.field}>
          <label className={websiteFormStyles.label}>Detailed Description</label>
          <textarea
            className={websiteFormStyles.textarea}
            value={String(wind.description || "")}
            disabled={readOnly}
            onChange={(e) => updateVerticalBlock("windEnergy", "description", e.target.value)}
          />
        </div>
      </section>

      <section className={websiteFormStyles.sectionCard}>
        <h3 className={websiteFormStyles.sectionTitle}>Solar Energy Vertical</h3>
        <div className={websiteFormStyles.gridTwo}>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Title</label>
            <input
              className={websiteFormStyles.input}
              value={String(solar.title || "")}
              disabled={readOnly}
              onChange={(e) => updateVerticalBlock("solarEnergy", "title", e.target.value)}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Capacity / Scope Label</label>
            <input
              className={websiteFormStyles.input}
              value={String(solar.capacityLabel || "")}
              disabled={readOnly}
              onChange={(e) => updateVerticalBlock("solarEnergy", "capacityLabel", e.target.value)}
            />
          </div>
        </div>
        <div className={websiteFormStyles.field}>
          <label className={websiteFormStyles.label}>Summary</label>
          <textarea
            className={websiteFormStyles.textarea}
            value={String(solar.summary || "")}
            disabled={readOnly}
            onChange={(e) => updateVerticalBlock("solarEnergy", "summary", e.target.value)}
          />
        </div>
        <div className={websiteFormStyles.field}>
          <label className={websiteFormStyles.label}>Detailed Description</label>
          <textarea
            className={websiteFormStyles.textarea}
            value={String(solar.description || "")}
            disabled={readOnly}
            onChange={(e) => updateVerticalBlock("solarEnergy", "description", e.target.value)}
          />
        </div>
      </section>

      <section className={websiteFormStyles.sectionCard}>
        <h3 className={websiteFormStyles.sectionTitle}>Generation Capacity</h3>
        <div className={websiteFormStyles.gridTwo}>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Title</label>
            <input
              className={websiteFormStyles.input}
              value={String(cap.title || "")}
              disabled={readOnly}
              onChange={(e) => updateVerticalBlock("generationCapacity", "title", e.target.value)}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Capacity Summary Badge</label>
            <input
              className={websiteFormStyles.input}
              value={String(cap.capacityLabel || "")}
              disabled={readOnly}
              onChange={(e) =>
                updateVerticalBlock("generationCapacity", "capacityLabel", e.target.value)
              }
            />
          </div>
        </div>
        <div className={websiteFormStyles.field}>
          <label className={websiteFormStyles.label}>Existing Licence &amp; Expansion Details</label>
          <textarea
            className={websiteFormStyles.textarea}
            value={String(cap.description || "")}
            disabled={readOnly}
            onChange={(e) =>
              updateVerticalBlock("generationCapacity", "description", e.target.value)
            }
          />
        </div>
      </section>

      {processDoc ? (
        <section className={websiteFormStyles.sectionCard}>
          <div className={websiteFormStyles.repeatHeader}>
            <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
              Development Process Stages ({stages.length})
            </h3>
            {!readOnly ? (
              <button
                type="button"
                onClick={() =>
                  setProcessDoc((prev) =>
                    prev
                      ? {
                          ...prev,
                          stages: [
                            ...stages,
                            {
                              stageNumber: stages.length + 1,
                              slug: `stage-${stages.length + 1}`,
                              title: "New Stage",
                              subtitle: "",
                              summary: "",
                              details: "",
                              deliverables: "",
                            },
                          ],
                        }
                      : prev
                  )
                }
                className={websiteFormStyles.btnSecondary}
              >
                <Plus className="h-4 w-4" />
                <span>Add Stage</span>
              </button>
            ) : null}
          </div>

          {stages.map((stage, idx) => (
            <div key={idx} className={websiteFormStyles.repeatItem}>
              <div className={websiteFormStyles.repeatHeader}>
                <span className={websiteFormStyles.repeatTitle}>
                  Stage 0{idx + 1} · {String(stage.title || "Untitled")}
                </span>
                {!readOnly ? (
                  <div className={styles.reorderGroup}>
                    <button
                      type="button"
                      onClick={() => moveStage(idx, -1)}
                      disabled={idx === 0}
                      className={styles.reorderBtn}
                      aria-label="Move stage up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveStage(idx, 1)}
                      disabled={idx === stages.length - 1}
                      className={styles.reorderBtn}
                      aria-label="Move stage down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setProcessDoc((prev) =>
                          prev
                            ? {
                                ...prev,
                                stages: stages.filter((_, i) => i !== idx),
                              }
                            : prev
                        )
                      }
                      className={websiteFormStyles.removeBtn}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                ) : null}
              </div>

              <div className={websiteFormStyles.gridTwo}>
                <input
                  className={websiteFormStyles.input}
                  placeholder="Stage Title"
                  value={String(stage.title || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setProcessDoc((p) =>
                      p
                        ? {
                            ...p,
                            stages: stages.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item
                            ),
                          }
                        : p
                    )
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="Slug"
                  value={String(stage.slug || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setProcessDoc((p) =>
                      p
                        ? {
                            ...p,
                            stages: stages.map((item, i) =>
                              i === idx ? { ...item, slug: e.target.value } : item
                            ),
                          }
                        : p
                    )
                  }
                />
              </div>
              <textarea
                className={websiteFormStyles.textarea}
                placeholder="Stage Summary"
                value={String(stage.summary || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setProcessDoc((p) =>
                    p
                      ? {
                          ...p,
                          stages: stages.map((item, i) =>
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
      ) : null}
    </WebsiteFormShell>
  );
}
