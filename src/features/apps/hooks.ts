"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createApps,
  createCategory,
  fetchApps,
  fetchCategories,
  updateApp,
} from "./api";
import type {
  CreateAppPayload,
  CreateCategoryPayload,
  UpdateAppPayload,
} from "./types";

export const APPS_QUERY_KEY = ["apps"] as const;
export const CATEGORIES_QUERY_KEY = ["categories"] as const;

export function useAppsQuery() {
  return useQuery({
    queryKey: APPS_QUERY_KEY,
    queryFn: fetchApps,
  });
}

export function useCategoriesQuery() {
  return useQuery({
    queryKey: CATEGORIES_QUERY_KEY,
    queryFn: fetchCategories,
  });
}

export function useCreateAppMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateAppPayload[]) => createApps(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: APPS_QUERY_KEY });
    },
  });
}

export function useUpdateAppMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateAppPayload) => updateApp(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: APPS_QUERY_KEY });
    },
  });
}

export function useCreateCategoryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCategoryPayload) => createCategory(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATEGORIES_QUERY_KEY });
    },
  });
}
