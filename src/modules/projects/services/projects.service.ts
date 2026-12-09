import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { fetchBySlug, fetchCollection } from "@/lib/strapi";
import type { StrapiResult } from "@/types/strapi";
import type { ProjectItem } from "../types/project.types";

export interface ProjectQueryFilters {
  projectType?: string;
  location?: string;
  projectStatus?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export async function getProjects(
  params: ProjectQueryFilters = {}
): Promise<StrapiResult<ProjectItem[]>> {
  "use cache";
  cacheTag(CACHE_TAGS.projects);
  cacheLife("minutes");

  const filters: Record<string, unknown> = {};

  if (params.projectType) {
    filters.projectType = { $eq: params.projectType };
  }
  if (params.location) {
    filters.location = { $containsi: params.location };
  }
  if (params.projectStatus) {
    filters.projectStatus = { $eq: params.projectStatus };
  }
  if (params.search) {
    filters.$or = [
      { title: { $containsi: params.search } },
      { location: { $containsi: params.search } },
      { summary: { $containsi: params.search } },
    ];
  }

  return fetchCollection<ProjectItem>("projects", {
    query: {
      filters,
      sort: ["featured:desc", "createdAt:desc"],
      pagination: {
        page: params.page ?? 1,
        pageSize: params.pageSize ?? 24,
      },
      populate: {
        heroImage: true,
      },
    },
  });
}

export async function getProjectBySlug(
  slug: string
): Promise<StrapiResult<ProjectItem>> {
  "use cache";
  cacheTag(CACHE_TAGS.projects);
  cacheLife("minutes");

  return fetchBySlug<ProjectItem>("projects", slug, {
    query: {
      populate: {
        heroImage: true,
        gallery: {
          populate: {
            image: true,
          },
        },
        specifications: true,
        highlights: true,
        seo: {
          populate: {
            ogImage: true,
          },
        },
      },
    },
  });
}
