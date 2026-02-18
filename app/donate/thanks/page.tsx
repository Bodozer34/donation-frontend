"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ThanksPage() {
  const router = useRouter();

  useEffect(() => {
    // clear pending donation data
    try {
      sessionStorage.removeItem("pendingDonation");
      sessionStorage.removeItem("paymentResult");
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <a href="/" className="text-lg font-semibold tracking-tight text-slate-900">Fair Sharing</a>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700">
          Thank you for your kindness
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Your support makes a real difference</h1>
        <p className="mt-4 text-sm text-slate-600">
          Your donation is being recorded with our local partners. Families in Myanmar will feel this support in very
          practical ways — food on the table, access to care and dignified clothing.
        </p>

        <div className="mt-10 flex justify-center">
          <button
            onClick={() => router.push("/")}
            className="rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-amber-500/40 transition hover:bg-amber-700"
          >
            Return home
          </button>
        </div>
      </section>
    </main>
  );
}
