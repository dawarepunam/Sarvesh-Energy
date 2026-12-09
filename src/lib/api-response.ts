import type { StrapiPagination, StrapiResult } from "@/types/strapi";

export function unwrapEntity<T>(result: StrapiResult<T>): {
  item: T | null;
  isError: boolean;
  errorMessage: string | null;
} {
  if (result.error) {
    return {
      item: null,
      isError: true,
      errorMessage: result.error.message,
    };
  }
  return {
    item: result.data,
    isError: false,
    errorMessage: null,
  };
}

export function unwrapCollection<T>(result: StrapiResult<T[]>): {
  items: T[];
  pagination: StrapiPagination | null;
  isError: boolean;
  errorMessage: string | null;
} {
  if (result.error) {
    return {
      items: [],
      pagination: null,
      isError: true,
      errorMessage: result.error.message,
    };
  }
  return {
    items: result.data ?? [],
    pagination: result.meta?.pagination ?? null,
    isError: false,
    errorMessage: null,
  };
}
