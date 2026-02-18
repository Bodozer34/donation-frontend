import Image from "next/image";
import AuthNav from "./components/AuthNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-amber-500/90 text-center text-sm font-bold text-white flex items-center justify-center">
              FS
            </div>
            <div className="text-lg font-semibold tracking-tight">Fair Sharing</div>
          </div>
          <AuthNav />
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-50 to-slate-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700">
              Our mission
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
              Find, support and empower{" "}
              <span className="text-amber-600">people in need</span>.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
              Fair Sharing connects compassionate donors with community-led projects
              across Myanmar. Your gift becomes food on the table, access to medical
              care, and safe clothing for families who are rebuilding their lives.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/donate"
                className="inline-flex items-center rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-amber-500/30 transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Donate now
              </a>
              <a
                href="/auth/signup"
                className="inline-flex items-center rounded-full border border-amber-600 px-6 py-3 text-sm font-semibold text-amber-700 bg-white/70 backdrop-blur-sm transition hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Join as a supporter
              </a>
              <a
                href="#causes"
                className="text-xs font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"
              >
                or explore our impact
              </a>
            </div>

            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 text-xs text-slate-700 md:text-sm">
              <div>
                <dt className="font-semibold text-slate-900">Local projects</dt>
                <dd className="mt-1 text-slate-600">Community-led initiatives we stand behind.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Transparent giving</dt>
                <dd className="mt-1 text-slate-600">Clear causes, simple checkout, real stories.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">People first</dt>
                <dd className="mt-1 text-slate-600">Respectful support, never charity from afar.</dd>
              </div>
            </dl>
          </div>

          <div className="relative h-72 w-full md:h-96">
            <div className="absolute inset-0 rounded-3xl bg-slate-900/10" />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/40 bg-slate-900/20 shadow-xl shadow-sky-900/30">
              <Image
                src="/hero-impact-children.png"
                alt="Children smiling together in a village setting"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 40rem, 100vw"
                priority
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent" />
              <div className="relative flex h-full w-full flex-col justify-between p-5 text-slate-50 md:p-6">
                <div className="max-w-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-200">
                    Impact snapshot
                  </p>
                  <p className="mt-2 text-sm font-medium md:text-base">
                    “Our children sleep safely and laugh together again.”
                  </p>
                  <p className="mt-1 text-[11px] text-slate-200">
                    — Community partner, Shan State
                  </p>
                </div>
                <dl className="mt-4 grid max-w-xs grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <dt className="text-slate-300">Children reached</dt>
                    <dd className="text-base font-semibold text-amber-300">130+</dd>
                  </div>
                  <div>
                    <dt className="text-slate-300">Community projects</dt>
                    <dd className="text-base font-semibold text-amber-300">5</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section id="how" className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-start">
          <div className="md:w-1/3">
            <h2 className="text-xl font-semibold text-slate-900">How we work</h2>
            <p className="mt-2 text-sm text-slate-600">
              We partner with grassroots leaders who know their communities best,
              then connect them with people like you who want their generosity to
              matter.
            </p>
          </div>
          <ol className="grid flex-1 gap-6 text-sm text-slate-700 md:grid-cols-2">
            <li className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                Step 1
              </p>
              <p className="mt-2 font-semibold text-slate-900">
                Listen to local initiatives
              </p>
              <p className="mt-2 text-slate-600">
                We seek out community-driven projects focused on food, medical care
                and clothing support, ensuring they are safe, accountable and rooted
                in dignity.
              </p>
            </li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                Step 2
              </p>
              <p className="mt-2 font-semibold text-slate-900">
                Connect donors to real needs
              </p>
              <p className="mt-2 text-slate-600">
                Your donation is directed to specific, time-bound needs. You choose
                a cause, we make sure support reaches the people it was meant for.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Impact stories */}
      <section id="stories" className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Impact stories</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Behind every donation is a family, a classroom or a village whose story
              is still being written. These are the lives you help move from crisis
              to possibility.
            </p>
          </div>
          <a
            href="/donors"
            className="text-xs font-medium text-sky-800 underline-offset-4 hover:text-sky-900 hover:underline"
          >
            Meet more people you’ve helped
          </a>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-40 bg-gradient-to-tr from-sky-900 via-sky-700 to-sky-500">
              <div className="absolute inset-0 bg-slate-900/20" />
              <div className="absolute bottom-3 left-3 rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-medium text-slate-50">
                Yangon Region · Food support
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-slate-900">
                “For the first time in months, we didn’t have to choose which child
                would eat dinner.”
              </p>
              <p className="mt-2 text-xs text-slate-600">
                Your food packages helped a single mother keep all three of her
                children in school while meeting their basic needs.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-40">
              <Image
                src="/shan-medical-aid.png"
                alt="Children standing together at a community school in Shan State"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 33vw, 100vw"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-3 left-3 rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-medium text-slate-50">
                Shan State · Medical aid
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-slate-900">
                “The clinic finally had the medicine we had been waiting for.”
              </p>
              <p className="mt-2 text-xs text-slate-600">
                Donations stocked a rural clinic with essential medicines and
                bandages, turning long journeys into same-day care.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-40 bg-gradient-to-tr from-amber-900 via-amber-700 to-amber-500">
              <div className="absolute inset-0 bg-slate-900/20" />
              <div className="absolute bottom-3 left-3 rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-medium text-slate-50">
                Mandalay · Clothing support
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-slate-900">
                “Our children walked into school in uniforms that fit.”
              </p>
              <p className="mt-2 text-xs text-slate-600">
                Warm, dignified clothing gave children the confidence to return to
                school and focus on learning instead of what they were wearing.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Causes */}
      <section id="causes" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Support a cause today</h2>
            <p className="mt-2 text-sm text-slate-600">
              Choose where your donation goes. Every Kyat is directed to carefully
              vetted, locally led responses.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            All donations currently focus on communities in Myanmar.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              id: "food",
              title: "Food support",
              tag: "Urgent",
              desc: "Fill empty pantries with rice, oil and staple foods for families in crisis.",
            },
            {
              id: "health",
              title: "Medical aid",
              tag: "Critical",
              desc: "Provide medicines, bandages and basic care where clinics have run dry.",
            },
            {
              id: "clothing",
              title: "Clothing support",
              tag: "Dignity",
              desc: "Offer warm, dignified clothing so children and adults can move safely and confidently.",
            },
          ].map((c) => (
            <a
              key={c.id}
              href={`/donate?cause=${c.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-500/70 hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-sky-800">
                    {c.tag}
                  </span>
                </div>
                <div className="mt-3 text-lg font-semibold text-slate-900">
                  {c.title}
                </div>
                <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
              </div>
              <div className="mt-4 text-sm font-semibold text-amber-700">
                Donate to this cause →
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Fair Sharing. All rights reserved.</p>
          <p className="text-[11px]">
            Fair Sharing is a fictional platform created for demonstration purposes, inspired by real NGOs.
          </p>
        </div>
      </footer>
    </main>
  );
}

