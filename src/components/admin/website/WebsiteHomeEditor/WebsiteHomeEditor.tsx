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
import type { WebsiteHomeEditorProps } from "./WebsiteHomeEditor.types";
import styles from "./WebsiteHomeEditor.module.scss";

type AnyObj = Record<string, unknown>;

function resolveMediaThumb(media: unknown): string | null {
  if (media && typeof media === "object" && "url" in media && typeof (media as AnyObj).url === "string") {
    const url = String((media as AnyObj).url);
    return url.startsWith("http") ? url : `${getStrapiBaseUrl()}${url}`;
  }
  return null;
}

export function WebsiteHomeEditor({ readOnly }: WebsiteHomeEditorProps) {
  const { showToast } = useToast();
  const [homeDoc, setHomeDoc] = useState<AnyObj | null>(null);
  const [globalDoc, setGlobalDoc] = useState<AnyObj | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mediaTarget, setMediaTarget] = useState<
    null | "hero" | "overview" | "verticals" | "sustainability" | "cta"
  >(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [homeRes, globalRes] = await Promise.all([
      getWebsiteSingleType<AnyObj>("home-page"),
      getWebsiteSingleType<AnyObj>("global-setting"),
    ]);

    if (!homeRes.ok || !homeRes.data?.data) {
      setError(homeRes.error?.message || "Failed to load Home Page from Strapi.");
    } else {
      setHomeDoc(homeRes.data.data);
      setGlobalDoc(globalRes.data?.data ?? null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const updateSection = (sectionKey: string, field: string, value: unknown) => {
    setHomeDoc((prev) => {
      if (!prev) return prev;
      const current = (prev[sectionKey] as AnyObj) || {};
      return { ...prev, [sectionKey]: { ...current, [field]: value } };
    });
  };

  const handleSave = async (publish: boolean) => {
    if (!homeDoc) return;
    setSaving(true);

    const payload: AnyObj = {
      hero: homeDoc.hero,
      companyOverview: homeDoc.companyOverview,
      highlightsEyebrow: homeDoc.highlightsEyebrow,
      highlightsTitle: homeDoc.highlightsTitle,
      companyHighlights: homeDoc.companyHighlights,
      verticalsShowcase: homeDoc.verticalsShowcase,
      verticalCards: homeDoc.verticalCards,
      capacitySectionEyebrow: homeDoc.capacitySectionEyebrow,
      capacitySectionTitle: homeDoc.capacitySectionTitle,
      capacitySectionDescription: homeDoc.capacitySectionDescription,
      capacityStats: homeDoc.capacityStats,
      projectsShowcase: homeDoc.projectsShowcase,
      technologyShowcase: homeDoc.technologyShowcase,
      developmentProcessPreview: homeDoc.developmentProcessPreview,
      leadershipPreview: homeDoc.leadershipPreview,
      sustainabilityPreview: homeDoc.sustainabilityPreview,
      futureGrowthPreview: homeDoc.futureGrowthPreview,
      enquiryCta: homeDoc.enquiryCta,
    };

    const res = await updateWebsiteSingleType("home-page", payload, publish);
    let globalOk = true;
    if (globalDoc) {
      const gRes = await updateWebsiteSingleType(
        "global-setting",
        {
          footerDescription: globalDoc.footerDescription,
          copyrightText: globalDoc.copyrightText,
        },
        true
      );
      globalOk = gRes.ok;
    }

    setSaving(false);
    if (!res.ok || !globalOk) {
      showToast({
        variant: "error",
        title: "Save failed",
        description: res.error?.message || "Could not update Home Page or Footer.",
      });
      return;
    }

    showToast({
      variant: "success",
      title: publish ? "Home Page published" : "Draft saved",
      description: "Public homepage cache has been revalidated.",
    });
  };

  const hero = (homeDoc?.hero as AnyObj) || {};
  const overview = (homeDoc?.companyOverview as AnyObj) || {};
  const verticals = (homeDoc?.verticalsShowcase as AnyObj) || {};
  const projectsShow = (homeDoc?.projectsShowcase as AnyObj) || {};
  const techShow = (homeDoc?.technologyShowcase as AnyObj) || {};
  const sustain = (homeDoc?.sustainabilityPreview as AnyObj) || {};
  const cta = (homeDoc?.enquiryCta as AnyObj) || {};
  const capacityStats = Array.isArray(homeDoc?.capacityStats)
    ? (homeDoc!.capacityStats as AnyObj[])
    : [];

  return (
    <>
      <WebsiteFormShell
        title="Home Page & Footer Management"
        subtitle="Edit Hero, Company Introduction, Business Verticals, Capacity Highlights, Project/Tech/Sustainability Previews, Call To Action, and Footer."
        loading={loading}
        saving={saving}
        error={error}
        readOnly={readOnly}
        onRetry={() => void loadAll()}
        onSaveDraft={() => void handleSave(false)}
        onPublish={() => void handleSave(true)}
      >
        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>Hero Section</h3>
          <div className={websiteFormStyles.mediaRow}>
            {resolveMediaThumb(hero.backgroundImage) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolveMediaThumb(hero.backgroundImage)!}
                alt="Hero Background"
                className={websiteFormStyles.mediaThumb}
              />
            ) : null}
            {!readOnly ? (
              <button
                type="button"
                onClick={() => setMediaTarget("hero")}
                className={websiteFormStyles.btnSecondary}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Select Hero Image</span>
              </button>
            ) : null}
          </div>

          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Eyebrow</label>
              <input
                className={websiteFormStyles.input}
                value={String(hero.eyebrow || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("hero", "eyebrow", e.target.value)}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Main Heading</label>
              <input
                className={websiteFormStyles.input}
                value={String(hero.heading || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("hero", "heading", e.target.value)}
              />
            </div>
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Subheading</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(hero.subheading || "")}
              disabled={readOnly}
              onChange={(e) => updateSection("hero", "subheading", e.target.value)}
            />
          </div>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>Company Introduction</h3>
          <div className={websiteFormStyles.mediaRow}>
            {resolveMediaThumb(overview.image) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolveMediaThumb(overview.image)!}
                alt="Overview"
                className={websiteFormStyles.mediaThumb}
              />
            ) : null}
            {!readOnly ? (
              <button
                type="button"
                onClick={() => setMediaTarget("overview")}
                className={websiteFormStyles.btnSecondary}
              >
                <ImageIcon className="h-4 w-4" />
                <span>Change Overview Image</span>
              </button>
            ) : null}
          </div>
          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Eyebrow</label>
              <input
                className={websiteFormStyles.input}
                value={String(overview.eyebrow || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("companyOverview", "eyebrow", e.target.value)}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(overview.title || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("companyOverview", "title", e.target.value)}
              />
            </div>
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Summary</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(overview.summary || "")}
              disabled={readOnly}
              onChange={(e) => updateSection("companyOverview", "summary", e.target.value)}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Extended Narrative</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(overview.body || "")}
              disabled={readOnly}
              onChange={(e) => updateSection("companyOverview", "body", e.target.value)}
            />
          </div>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <div className={websiteFormStyles.repeatHeader}>
            <h3 className="m-0 font-display text-base font-bold text-[#0f1412]">
              Generation Capacity Highlights ({capacityStats.length})
            </h3>
            {!readOnly ? (
              <button
                type="button"
                onClick={() =>
                  setHomeDoc((prev) => ({
                    ...prev,
                    capacityStats: [
                      ...capacityStats,
                      { value: "", label: "", caption: "", verificationNote: "" },
                    ],
                  }))
                }
                className={websiteFormStyles.btnSecondary}
              >
                <Plus className="h-4 w-4" />
                <span>Add Capacity Stat</span>
              </button>
            ) : null}
          </div>

          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Section Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(homeDoc?.capacitySectionTitle || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setHomeDoc((p) => (p ? { ...p, capacitySectionTitle: e.target.value } : p))
                }
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Section Description</label>
              <input
                className={websiteFormStyles.input}
                value={String(homeDoc?.capacitySectionDescription || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setHomeDoc((p) =>
                    p ? { ...p, capacitySectionDescription: e.target.value } : p
                  )
                }
              />
            </div>
          </div>

          {capacityStats.map((stat, idx) => (
            <div key={idx} className={websiteFormStyles.repeatItem}>
              <div className={websiteFormStyles.repeatHeader}>
                <span className={websiteFormStyles.repeatTitle}>Stat #{idx + 1}</span>
                {!readOnly ? (
                  <button
                    type="button"
                    onClick={() =>
                      setHomeDoc((prev) => ({
                        ...prev,
                        capacityStats: capacityStats.filter((_, i) => i !== idx),
                      }))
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
                  placeholder="Value (e.g. 80 MW)"
                  value={String(stat.value || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setHomeDoc((p) => ({
                      ...p,
                      capacityStats: capacityStats.map((item, i) =>
                        i === idx ? { ...item, value: e.target.value } : item
                      ),
                    }))
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="Label"
                  value={String(stat.label || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setHomeDoc((p) => ({
                      ...p,
                      capacityStats: capacityStats.map((item, i) =>
                        i === idx ? { ...item, label: e.target.value } : item
                      ),
                    }))
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="Caption"
                  value={String(stat.caption || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setHomeDoc((p) => ({
                      ...p,
                      capacityStats: capacityStats.map((item, i) =>
                        i === idx ? { ...item, caption: e.target.value } : item
                      ),
                    }))
                  }
                />
                <input
                  className={websiteFormStyles.input}
                  placeholder="Verification Note"
                  value={String(stat.verificationNote || "")}
                  disabled={readOnly}
                  onChange={(e) =>
                    setHomeDoc((p) => ({
                      ...p,
                      capacityStats: capacityStats.map((item, i) =>
                        i === idx ? { ...item, verificationNote: e.target.value } : item
                      ),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>
            Verticals, Projects, Technology &amp; Sustainability Highlights
          </h3>
          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Business Verticals Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(verticals.title || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("verticalsShowcase", "title", e.target.value)}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Projects Showcase Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(projectsShow.title || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("projectsShowcase", "title", e.target.value)}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Technology Showcase Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(techShow.title || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("technologyShowcase", "title", e.target.value)}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Sustainability Preview Title</label>
              <input
                className={websiteFormStyles.input}
                value={String(sustain.title || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("sustainabilityPreview", "title", e.target.value)}
              />
            </div>
          </div>
          <p className={styles.note}>
            Featured Projects, Technologies, and News items automatically pull from their
            respective published collections.
          </p>
        </section>

        <section className={websiteFormStyles.sectionCard}>
          <h3 className={websiteFormStyles.sectionTitle}>Enquiry Call To Action &amp; Footer</h3>
          <div className={websiteFormStyles.gridTwo}>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>CTA Heading</label>
              <input
                className={websiteFormStyles.input}
                value={String(cta.title || "")}
                disabled={readOnly}
                onChange={(e) => updateSection("enquiryCta", "title", e.target.value)}
              />
            </div>
            <div className={websiteFormStyles.field}>
              <label className={websiteFormStyles.label}>Footer Copyright Text</label>
              <input
                className={websiteFormStyles.input}
                value={String(globalDoc?.copyrightText || "")}
                disabled={readOnly}
                onChange={(e) =>
                  setGlobalDoc((g) => (g ? { ...g, copyrightText: e.target.value } : g))
                }
              />
            </div>
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>CTA Description</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(cta.description || "")}
              disabled={readOnly}
              onChange={(e) => updateSection("enquiryCta", "description", e.target.value)}
            />
          </div>
          <div className={websiteFormStyles.field}>
            <label className={websiteFormStyles.label}>Global Footer Summary</label>
            <textarea
              className={websiteFormStyles.textarea}
              value={String(globalDoc?.footerDescription || "")}
              disabled={readOnly}
              onChange={(e) =>
                setGlobalDoc((g) => (g ? { ...g, footerDescription: e.target.value } : g))
              }
            />
          </div>
        </section>
      </WebsiteFormShell>

      <MediaPickerModal
        open={mediaTarget !== null}
        title="Select Home Page Image"
        imagesOnly
        onClose={() => setMediaTarget(null)}
        onSelect={(file) => {
          const mediaObj = { id: file.id, url: file.url, name: file.name };
          if (mediaTarget === "hero") updateSection("hero", "backgroundImage", mediaObj);
          if (mediaTarget === "overview") updateSection("companyOverview", "image", mediaObj);
          if (mediaTarget === "verticals") updateSection("verticalsShowcase", "image", mediaObj);
          if (mediaTarget === "sustainability")
            updateSection("sustainabilityPreview", "image", mediaObj);
          if (mediaTarget === "cta") updateSection("enquiryCta", "backgroundImage", mediaObj);
        }}
      />
    </>
  );
}
