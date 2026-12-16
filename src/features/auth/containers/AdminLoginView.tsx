"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { Button } from "@/shared/components/ui/Button";
import {
  getServerAdminSnapshot,
  readAdminSession,
  subscribeAdminSession,
} from "@/shared/lib/admin-auth";
import { getAccessToken } from "@/shared/services/api-client";
import { useLoginMutation } from "../hooks";

export function AdminLoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const safeNext =
    nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//")
      ? nextPath
      : "/admin/dashboard";

  const session = useSyncExternalStore(
    subscribeAdminSession,
    readAdminSession,
    getServerAdminSnapshot,
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const loginMutation = useLoginMutation();

  useEffect(() => {
    if (session && getAccessToken()) {
      router.replace(safeNext);
    }
  }, [session, safeNext, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setValidationError("Email dan kata sandi wajib diisi.");
      return;
    }

    setValidationError(null);
    try {
      await loginMutation.mutateAsync({
        email: trimmedEmail,
        password,
      });
      router.replace(safeNext);
    } catch {
      // Error state is handled via loginMutation.error
    }
  }

  const errorMessage =
    validationError ??
    (loginMutation.error ? loginMutation.error.message : null);

  return (
    <div className="flex flex-1 items-center justify-center px-5 py-12 md:px-8">
      <div className="w-full max-w-md rounded-[16px] border border-border bg-surface p-7 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-brand">
            Akses Khusus
          </span>
          <h1 className="text-[24px] font-bold leading-tight text-text-primary">
            Login Admin Data
          </h1>
          <p className="text-[13px] leading-[1.5] text-text-secondary">
            Masuk untuk mengelola katalog aplikasi, riwayat impor dataset, dan
            log aktivitas.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-email"
              className="text-[13px] font-medium text-text-primary"
            >
              Email Admin
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@keris.ub.ac.id"
              autoComplete="email"
              className="h-[42px] rounded-lg border border-border bg-surface px-3.5 text-[14px] text-text-primary outline-none transition-colors focus:border-brand"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-password"
              className="text-[13px] font-medium text-text-primary"
            >
              Kata Sandi
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan kata sandi"
              autoComplete="current-password"
              className="h-[42px] rounded-lg border border-border bg-surface px-3.5 text-[14px] text-text-primary outline-none transition-colors focus:border-brand"
            />
          </div>

          {errorMessage ? (
            <p className="rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-2 text-[13px] text-danger">
              {errorMessage}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="mt-1 w-full"
          >
            {loginMutation.isPending
              ? "Memverifikasi..."
              : "Masuk ke Dasbor Admin"}
          </Button>
        </form>

        <div className="mt-5 border-t border-border pt-4 text-center">
          <Link
            href="/"
            className="text-[13px] font-medium text-text-secondary transition-colors hover:text-brand"
          >
            Kembali ke halaman publik
          </Link>
        </div>
      </div>
    </div>
  );
}
