"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import filkomLogo from "@/assets/filkom-logo.png";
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
  const [rememberMe, setRememberMe] = useState(false);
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
      setValidationError("Email dan password wajib diisi.");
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
    <div className="flex min-h-screen w-full flex-col bg-[#F6F8FA] lg:flex-row">
      {/* Left Brand Panel */}
      <aside className="relative flex w-full shrink-0 flex-col justify-between overflow-hidden bg-[#057D9E] px-8 py-8 lg:min-h-screen lg:w-[500px] lg:px-12 lg:py-10">
        {/* Decorative Circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[65px] -right-[70px] h-[180px] w-[180px] rounded-full bg-white/[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[540px] left-[300px] hidden h-[250px] w-[250px] rounded-full bg-[#2999B2]/[0.22] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[630px] left-[360px] hidden h-[110px] w-[110px] rounded-full bg-white/10 lg:block"
        />

        {/* Top Logo */}
        <div className="relative z-10">
          <Link href="/" className="inline-block">
            <Image
              src={filkomLogo}
              alt="FILKOM UB"
              width={160}
              height={64}
              priority
              className="h-16 w-40 object-contain object-left"
            />
          </Link>
        </div>

        {/* Brand Copy */}
        <div className="relative z-10 my-10 flex max-w-[390px] flex-col gap-5 lg:my-auto">
          <h1 className="text-[30px] font-bold leading-[1.35] text-white sm:text-[36px] sm:leading-[1.45]">
            Ulasan lebih mudah dipahami.
          </h1>
          <p className="max-w-[365px] text-[17px] font-bold leading-[1.45] text-white/95 sm:text-[20px]">
            Masuk ke workspace untuk menganalisis review, mengevaluasi aplikasi,
            dan menemukan insight yang berarti.
          </p>
        </div>

        <div className="hidden lg:block" />
      </aside>

      {/* Right White Panel */}
      <main className="flex flex-1 items-center justify-center bg-white px-6 py-12 sm:px-10">
        <div className="flex w-full max-w-[444px] flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-[24px] font-medium leading-[1.45] text-[#1F2429]">
              Selamat datang kembali
            </h2>
            <p className="text-[14px] font-normal leading-[1.45] text-[#7A858F]">
              Masuk untuk mengakses insight dan evaluasi aplikasi.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="login-email"
                className="text-[18px] font-medium leading-[1.45] text-[#1F2429]"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nama@email.com"
                autoComplete="email"
                className="h-[42px] w-full rounded-[7px] border border-[#E0E5EB] bg-white px-[13px] text-[14px] text-[#1F2429] placeholder:text-[#7A858F] outline-none transition-colors focus:border-[#057D9E]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="login-password"
                className="text-[18px] font-medium leading-[1.45] text-[#1F2429]"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Masukkan password"
                autoComplete="current-password"
                className="h-[42px] w-full rounded-[7px] border border-[#E0E5EB] bg-white px-[13px] text-[14px] text-[#1F2429] placeholder:text-[#7A858F] outline-none transition-colors focus:border-[#057D9E]"
              />
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label
                htmlFor="remember-me"
                className="inline-flex cursor-pointer items-center gap-3 select-none"
              >
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 rounded-[3px] border border-[#E0E5EB] accent-[#057D9E]"
                />
                <span className="text-[12px] font-semibold leading-[1.45] text-[#7A858F]">
                  Ingat saya
                </span>
              </label>

              <Link
                href="/login"
                className="text-[12px] font-bold text-[#057D9E] hover:underline"
              >
                Lupa password?
              </Link>
            </div>

            {errorMessage ? (
              <p className="rounded-[7px] border border-danger/30 bg-danger-soft px-3.5 py-2 text-[13px] text-danger">
                {errorMessage}
              </p>
            ) : null}

            <div className="mt-4 flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#007AA8] px-4 text-[14px] font-medium leading-[1.45] text-white transition-colors hover:bg-[#057D9E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loginMutation.isPending ? "Memverifikasi..." : "Masuk"}
              </button>

              <span className="text-center text-[10px] font-bold tracking-wider text-[#7A858F]">
                ATAU
              </span>

              <div className="flex items-center justify-center gap-1.5 text-[12px] font-semibold leading-[1.45]">
                <span className="text-[#7A858F]">Belum punya akun?</span>
                <Link href="/" className="text-[#057D9E] hover:underline">
                  Daftar sekarang
                </Link>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
