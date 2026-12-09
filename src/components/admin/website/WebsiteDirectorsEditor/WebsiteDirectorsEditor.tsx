"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Image as ImageIcon, Plus, Trash2 } from "lucide-react";
import { getStrapiBaseUrl } from "@/lib/strapi";
import {
  getWebsiteSingleType,
  updateWebsiteSingleType,
} from "@/services/admin/website.service";
import { useToast } from "@/hooks/admin";
import { MediaPickerModal } from "@/components/admin/media/MediaPickerModal";
import { WebsiteFormShell, websiteFormStyles } from "../WebsiteFormShell";
import type { LeaderDraft } from "./WebsiteDirectorsEditor.types";
import styles from "./WebsiteDirectorsEditor.module.scss";

function resolveImg(photo: LeaderDraft["photo"]): string | null {
  if (photo && typeof photo === "object" && "url" in photo && photo.url) {
    return photo.url.startsWith("http")
      ? photo.url
      : `${getStrapiBaseUrl()}${photo.url}`;
  }
  return null;
}

export function WebsiteDirectorsEditor({ readOnly }: { readOnly?: boolean }) {
  const { showToast } = useToast();
  const [companyDoc, setCompanyDoc] = useState<Record<string, unknown> | null>(null);
  const [eyebrow, setEyebrow] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [leaders, setLeaders] = useState<LeaderDraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerIndex, setPickerIndex] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await getWebsiteSingleType<Record<string, unknown>>("company");
    if (!res.ok || !res.data?.data) {
      setError(res.error?.message || "Failed to load Directors data from Strapi.");
    } else {
      const doc = res.data.data;
      setCompanyDoc(doc);
      setEyebrow(String(doc.leadershipEyebrow || ""));
      setTitle(String(doc.leadershipTitle || ""));
      setDescription(String(doc.leadershipDescription || ""));
      const raw = Array.isArray(doc.leaders) ? (doc.leaders as LeaderDraft[]) : [];
      setLeaders(
        raw.map((l, idx) => ({
          fullName: l.fullName || "",
          designation: l.designation || "Director",
          department: l.department || "",
          credentials: l.credentials || "",
          shortBio: l.shortBio || "",
          fullBio: l.fullBio || "",
          linkedinUrl: l.linkedinUrl || "",
          displayOrder: Number(l.displayOrder ?? idx + 1),
          photo: l.photo ?? null,
        }))
      );
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSave = async (publish: boolean) => {
    if (!companyDoc) return;
    setSaving(true);
    const sanitizedLeaders = leaders.map((l, idx) => ({
      fullName: l.fullName.trim(),
      designation: l.designation.trim(),
      department: l.department?.trim() || null,
      credentials: l.credentials?.trim() || null,
      shortBio: l.shortBio?.trim() || null,
      fullBio: l.fullBio?.trim() || null,
      linkedinUrl: l.linkedinUrl?.trim() || null,
      displayOrder: idx + 1,
      photo:
        l.photo && typeof l.photo === "object" && "id" in l.photo
          ? l.photo.id
          : typeof l.photo === "number"
          ? l.photo
          : null,
    }));

    const res = await updateWebsiteSingleType(
      "company",
      {
        leadershipEyebrow: eyebrow,
        leadershipTitle: title,
        leadershipDescription: description,
        leaders: sanitizedLeaders,
      },
      publish
    );

    setSaving(false);
    if (!res.ok) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: res.error?.message || "Could not update directors.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Directors published" : "Draft saved",
      description: "Changes synced to Strapi and public /company#leadership route.",
    });
  };

  const moveLeader = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= leaders.length) return;
    const copy = [...leaders];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setLeaders(copy);
  };

  return (
    <>
      <WebsiteFormShell
        title="Directors & Promoters Management"
        subtitle="Manage leadership profiles, professional backgrounds, portraits, and display order on /company#leadership."
        loading={loading}
        saving={saving}
        error={error}
        readOnly={readOnly}
        onRetry={() => void loadData()}
        onSaveDraft={() => void handleSave(false)}
        onPublish={() => void handleSave(true)}
      >
        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>Section Header</h3>
          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Eyebrow</label>
              <input
                className={websiteFormStyles.input}
                value={eyebrow}
                onChange={(e) => setEyebrow(e.target.value)}
                disabled={readOnly}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Title</label>
              <input
                className={websiteFormStyles.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={readOnly}
              />
            </div>
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Section Description</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={readOnly}
            />
          </div>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <div className={websiteFormStyles.repeatHeader}>
            <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
              Directors Directory ({leaders.length})
            </h3>
            {!readOnly ? (
              <button
                type="button"
                onClick={() =>
                  setLeaders((prev) => [
                    ...prev,
                    {
                      fullName: "",
                      designation: "Director",
                      department: "",
                      credentials: "",
                      shortBio: "",
                      fullBio: "",
                      linkedinUrl: "",
                      displayOrder: prev.length + 1,
                      photo: null,
                    },
                  ])
                }
                className={styles.addBtn}
              >
                <Plus className="h-4 w-4" />
                <span>Add Director</span>
              </button>
            ) : null}
          </div>

          {leaders.map((leader, idx) => {
            const imgUrl = resolveImg(leader.photo);
            return (
              <div key={idx} className={websiteFormStyles.repeatItem}>
                <div className={websiteFormStyles.repeatHeader}>
                  <span className={websiteFormStyles.repeatTitle}>
                    #{idx + 1} · {leader.fullName || "New Director"}
                  </span>
                  {!readOnly ? (
                    <div className={styles.orderBtns}>
                      <button
                        type="button"
                        onClick={() => moveLeader(idx, -1)}
                        disabled={idx === 0}
                        className={styles.orderBtn}
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveLeader(idx, 1)}
                        disabled={idx === leaders.length - 1}
                        className={styles.orderBtn}
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLeaders((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className={websiteFormStyles.removeBtn}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ) : null}
                </div>

                <div className={websiteFormStyles.mediaRow}>
                  {imgUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imgUrl} alt={leader.fullName} className={websiteFormStyles.mediaThumb} />
                  ) : null}
                  {!readOnly ? (
                    <button
                      type="button"
                      onClick={() => setPickerIndex(idx)}
                      className={websiteFormStyles.btnSecondary}
                    >
                      <ImageIcon className="h-4 w-4" />
                      <span>{imgUrl ? "Change Portrait" : "Select / Upload Portrait"}</span>
                    </button>
                  ) : null}
                </div>

                <div className={websiteFormStyles.gridTwo}>
                  <div className={websiteFormStyles.field}>
                    <label className={websiteFormStyles.label}>Full Name *</label>
                    <input
                      className={websiteFormStyles.input}
                      value={leader.fullName}
                      disabled={readOnly}
                      onChange={(e) =>
                        setLeaders((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, fullName: e.target.value } : item
                          )
                        )
                      }
                    />
                  </div>
                  <div className={websiteFormStyles.field}>
                    <label className={websiteFormStyles.label}>Designation *</label>
                    <input
                      className={websiteFormStyles.input}
                      value={leader.designation}
                      disabled={readOnly}
                      onChange={(e) =>
                        setLeaders((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, designation: e.target.value } : item
                          )
                        )
                      }
                    />
                  </div>
                  <div className={websiteFormStyles.field}>
                    <label className={websiteFormStyles.label}>Department / Focus</label>
                    <input
                      className={websiteFormStyles.input}
                      value={leader.department || ""}
                      disabled={readOnly}
                      onChange={(e) =>
                        setLeaders((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, department: e.target.value } : item
                          )
                        )
                      }
                    />
                  </div>
                  <div className={websiteFormStyles.field}>
                    <label className={websiteFormStyles.label}>Education / Credentials</label>
                    <input
                      className={websiteFormStyles.input}
                      value={leader.credentials || ""}
                      disabled={readOnly}
                      onChange={(e) =>
                        setLeaders((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, credentials: e.target.value } : item
                          )
                        )
                      }
                    />
                  </div>
                </div>

                <div className={websiteFormStyles.field}>
                  <label className={websiteFormStyles.label}>Short Biography</label>
                  <textarea
                    className={websiteFormStyles.textarea}
                    value={leader.shortBio || ""}
                    disabled={readOnly}
                    onChange={(e) =>
                      setLeaders((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, shortBio: e.target.value } : item
                        )
                      )
                    }
                  />
                </div>

                <div className={websiteFormStyles.field}>
                  <label className={websiteFormStyles.label}>Full Professional Background</label>
                  <textarea
                    className={websiteFormStyles.textarea}
                    value={leader.fullBio || ""}
                    disabled={readOnly}
                    onChange={(e) =>
                      setLeaders((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, fullBio: e.target.value } : item
                        )
                      )
                    }
                  />
                </div>
              </div>
            );
          })}
        </section>
      </WebsiteFormShell>

      <MediaPickerModal
        open={pickerIndex !== null}
        title="Select Director Portrait"
        imagesOnly
        onClose={() => setPickerIndex(null)}
        onSelect={(file) => {
          if (pickerIndex === null) return;
          setLeaders((prev) =>
            prev.map((l, i) =>
              i === pickerIndex ? { ...l, photo: { id: file.id, url: file.url, name: file.name } } : l
            )
          );
        }}
      />
    </>
  );
}
