import { legalPages } from "@/lib/site";

type LegalPageData = (typeof legalPages)[keyof typeof legalPages];

export function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <article className="pb-18 pt-14 sm:pb-24 sm:pt-20">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{page.updated}</p>
          <h1 className="text-balance text-4xl font-semibold text-white sm:text-6xl">{page.title}</h1>
          <p className="mt-6 text-lg leading-8 text-[#B5C0D0]">{page.intro}</p>
          <div className="mt-10 space-y-6">
            {page.sections.map((section) => (
              <section key={section.heading} className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-6">
                <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
                <p className="mt-3 text-sm leading-7 text-[#B5C0D0]">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
