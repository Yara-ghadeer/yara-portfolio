import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GATE_COOKIE, sitePassword } from "@/lib/gate";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  title: `${profile.name}`,
  // The gate is never worth indexing, whatever the main page says.
  robots: { index: false, follow: false },
};

async function unlock(formData: FormData) {
  "use server";

  const entered = String(formData.get("password") ?? "").trim();
  if (entered !== sitePassword()) redirect("/gate?error=1");

  const store = await cookies();
  store.set(GATE_COOKIE, sitePassword(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  redirect("/");
}

export default async function GatePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-[520px] rounded-hero bg-white px-6 py-14 text-center sm:px-12 sm:py-16">
        <h1 className="text-name">{profile.name}</h1>
        <p className="mt-2 text-tagline text-subtle">{profile.title}</p>

        <form action={unlock} className="mt-10">
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
            placeholder="Password"
            aria-describedby={error ? "gate-error" : undefined}
            className="w-full rounded-full border border-line bg-canvas px-6 py-4 text-center text-[17px] tracking-[-0.01em] outline-none placeholder:text-subtle focus-visible:border-ink"
          />

          {error ? (
            <p id="gate-error" role="alert" className="mt-4 text-tagline text-ink">
              That password isn&apos;t right — try again.
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-6 inline-flex h-[52px] w-full items-center justify-center rounded-full bg-ink px-6 text-[17px] font-medium text-white transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98]"
          >
            Enter
          </button>
        </form>
      </div>
    </main>
  );
}
