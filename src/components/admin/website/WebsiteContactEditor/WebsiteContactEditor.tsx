"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  getWebsiteSingleType,
  updateWebsiteSingleType,
} from "@/services/admin/website.service";
import { useToast } from "@/hooks/admin";
import { WebsiteFormShell, websiteFormStyles } from "../WebsiteFormShell";
import type { WebsiteContactEditorProps } from "./WebsiteContactEditor.types";
import styles from "./WebsiteContactEditor.module.scss";

type AnyObj = Record<string, unknown>;

export function WebsiteContactEditor({ readOnly }: WebsiteContactEditorProps) {
  const { showToast } = useToast();
  const [contactDoc, setContactDoc] = useState<AnyObj | null>(null);
  const [globalDoc, setGlobalDoc] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [cRes, gRes] = await Promise.all([
      getWebsiteSingleType<AnyObj>("contact"),
      getWebsiteSingleType<AnyObj>("global-setting"),
    ]);

    if (!cRes.ok || !cRes.data?.data) {
      setError(cRes.error?.message || "Failed to load Contact Settings.");
    } else {
      setContactDoc(cRes.data.data);
      setGlobalDoc(gRes.data?.data ?? null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const contactDetails = Array.isArray(contactDoc?.contactDetails)
    ? (contactDoc!.contactDetails as AnyObj[])
    : [];
  const socialLinks = Array.isArray(globalDoc?.socialLinks)
    ? (globalDoc!.socialLinks as AnyObj[])
    : [];

  const handleSave = async (publish: boolean) => {
    if (!contactDoc) return;
    setSaving(true);

    const cRes = await updateWebsiteSingleType(
      "contact",
      {
        hero: contactDoc.hero,
        infoTitle: contactDoc.infoTitle,
        infoDescription: contactDoc.infoDescription,
        contactDetails,
        formTitle: contactDoc.formTitle,
        formDescription: contactDoc.formDescription,
        enquiryCategories: contactDoc.enquiryCategories,
        successTitle: contactDoc.successTitle,
        successMessage: contactDoc.successMessage,
      },
      publish
    );

    let gOk = true;
    if (globalDoc) {
      const globalChannels = contactDetails.map((item) => ({
        label: String(item.title || "Contact"),
        value: String(item.value || ""),
        type:
          item.channelType === "email"
            ? "email"
            : item.channelType === "phone"
            ? "phone"
            : item.channelType === "hours"
            ? "hours"
            : "address",
        href: item.href || undefined,
      }));

      const gRes = await updateWebsiteSingleType(
        "global-setting",
        {
          footerDescription: globalDoc.footerDescription,
          copyrightText: globalDoc.copyrightText,
          contactDetails: globalChannels,
          socialLinks,
        },
        true
      );
      gOk = gRes.ok;
    }

    setSaving(false);
    if (!cRes.ok || !gOk) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: cRes.error?.message || "Could not update Contact / Footer.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Contact & Footer published" : "Draft saved",
      description: "Public /contact and global Footer revalidated.",
    });
  };

  return (
    <WebsiteFormShell
      title="Contact, Footer & Social Links Management"
      subtitle="Manage Office Address, Phone, Official Emails, Website info, Footer details, and Social Links."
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
            Contact Channels (Office, Phone, Email)
          </h3>
          {!readOnly ? (
            <button
              type="button"
              onClick={() =>
                setContactDoc((p) =>
                  p
                    ? {
                        ...p,
                        contactDetails: [
                          ...contactDetails,
                          { title: "", value: "", secondaryValue: "", channelType: "email", href: "" },
                        ],
                      }
                    : p
                )
              }
              className={websiteFormStyles.btnSecondary}
            >
              <Plus className="h-4 w-4" />
              <span>Add Channel</span>
            </button>
          ) : null}
        </div>

        <div className={websiteFormStyles.gridTwo}>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Contact Heading</label>
            <input
              className={websiteFormStyles.input}
              value={String(contactDoc?.infoTitle || "")}
              disabled={readOnly}
              onChange={(e) =>
                setContactDoc((p) => (p ? { ...p, infoTitle: e.target.value } : p))
              }
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Info / Website Description</label>
            <input
              className={websiteFormStyles.input}
              value={String(contactDoc?.infoDescription || "")}
              disabled={readOnly}
              onChange={(e) =>
                setContactDoc((p) => (p ? { ...p, infoDescription: e.target.value } : p))
              }
            />
          </div>
        </div>

        {contactDetails.map((item, idx) => (
          <div key={idx} className={websiteFormStyles.repeatItem}>
            <div className={websiteFormStyles.repeatHeader}>
              <span className={websiteFormStyles.repeatTitle}>
                Channel #{idx + 1} · {String(item.title || "Channel")}
              </span>
              {!readOnly ? (
                <button
                  type="button"
                  onClick={() =>
                    setContactDoc((p) =>
                      p
                        ? {
                            ...p,
                            contactDetails: contactDetails.filter((_, i) => i !== idx),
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
                placeholder="Label (e.g. Corporate Office)"
                value={String(item.title || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setContactDoc((p) =>
                    p
                      ? {
                          ...p,
                          contactDetails: contactDetails.map((c, i) =>
                            i === idx ? { ...c, title: e.target.value } : c
                          ),
                        }
                      : p
                  )
                }
              />
              <select
                className={websiteFormStyles.input}
                value={String(item.channelType || "office")}
                disabled={readOnly}
                onChange={(e) =>
                  setContactDoc((p) =>
                    p
                      ? {
                          ...p,
                          contactDetails: contactDetails.map((c, i) =>
                            i === idx ? { ...c, channelType: e.target.value } : c
                          ),
                        }
                      : p
                  )
                }
              >
                <option value="office">Office / Address</option>
                <option value="phone">Phone</option>
                <option value="email">Email</option>
                <option value="hours">Working Hours</option>
              </select>
              <input
                className={websiteFormStyles.input}
                placeholder="Primary Value"
                value={String(item.value || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setContactDoc((p) =>
                    p
                      ? {
                          ...p,
                          contactDetails: contactDetails.map((c, i) =>
                            i === idx ? { ...c, value: e.target.value } : c
                          ),
                        }
                      : p
                  )
                }
              />
              <input
                className={websiteFormStyles.input}
                placeholder="Link (tel: / mailto:)"
                value={String(item.href || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setContactDoc((p) =>
                    p
                      ? {
                          ...p,
                          contactDetails: contactDetails.map((c, i) =>
                            i === idx ? { ...c, href: e.target.value } : c
                          ),
                        }
                      : p
                  )
                }
              />
            </div>
          </div>
        ))}
        <p className={styles.note}>
          Saving Contact Channels also updates Global Footer contact links automatically.
        </p>
      </section>

      {globalDoc ? (
        <section className={websiteFormStyles.sectionCard}>
          <div className={websiteFormStyles.repeatHeader}>
            <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
              Footer Details &amp; Social Links
            </h3>
            {!readOnly ? (
              <button
                type="button"
                onClick={() =>
                  setGlobalDoc((p) =>
                    p
                      ? {
                          ...p,
                          socialLinks: [
                            ...socialLinks,
                            { platform: "linkedin", label: "LinkedIn", url: "https://" },
                          ],
                        }
                      : p
                  )
                }
                className={websiteFormStyles.btnSecondary}
              >
                <Plus className="h-4 w-4" />
                <span>Add Social Link</span>
              </button>
            ) : null}
          </div>

          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Footer Company Description</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(globalDoc.footerDescription || "")}
              disabled={readOnly}
              onChange={(e) =>
                setGlobalDoc((p) => (p ? { ...p, footerDescription: e.target.value } : p))
              }
            />
          </div>

          {socialLinks.map((soc, idx) => (
            <div key={idx} className={websiteFormStyles.repeatItem}>
              <div className={websiteFormStyles.repeatHeader}>
                <span className={websiteFormStyles.repeatTitle}>
                  Social #{idx + 1} · {String(soc.label || soc.platform || "Link")}
                </span>
                {!readOnly ? (
                  <button
                    type="button"
                    onClick={() =>
                      setGlobalDoc((p) =>
                        p
                          ? { ...p, socialLinks: socialLinks.filter((_, i) => i !== idx) }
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
                  placeholder="Platform (linkedin, twitter, youtube)"
                  value={String(soc.platform || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setGlobalDoc((p) =>
                      p
                        ? {
                            ...p,
                            socialLinks: socialLinks.map((s, i) =>
                              i === idx ? { ...s, platform: e.target.value, label: e.target.value } : s
                            ),
                          }
                        : p
                    )
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="https://..."
                  value={String(soc.url || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setGlobalDoc((p) =>
                      p
                        ? {
                            ...p,
                            socialLinks: socialLinks.map((s, i) =>
                              i === idx ? { ...s, url: e.target.value } : s
                            ),
                          }
                        : p
                    )
                  }
                />
              </div>
            </div>
          ))}
        </section>
      ) : null}
    </WebsiteFormShell>
  );
}
