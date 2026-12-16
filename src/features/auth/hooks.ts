"use client";

import { useMutation } from "@tanstack/react-query";
import { loginAdmin, registerUser } from "./api";
import type { LoginPayload, RegisterPayload } from "./types";

export function useLoginMutation() {
  return useMutation<string, Error, LoginPayload>({
    mutationFn: loginAdmin,
  });
}

export function useRegisterMutation() {
  return useMutation<void, Error, RegisterPayload>({
    mutationFn: registerUser,
  });
}
