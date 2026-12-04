import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { coverOf, screenCount, type ProjectView } from "@/content";
import type { ProjectCardView, UiStrings } from "@/content/types";
import { ProjectMediaGallery } from "@/components/portfolio/project-media-gallery";
import { ProjectLinks, StackChips } from "@/components/portfolio/project-links";
import { Reveal, ShowScreensButton } from "@/components/portfolio/reveal";
import { BrowserFrame, PanningShot } from "@/components/portfolio/screen-frame";
import { localePath, type Locale } from "@/i18n/config";

type Props = {
  project: ProjectView;
  ui: UiStrings;
  lang: Locale;
  more: ProjectCardView[];
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">{children}</h2>
  );
}

export function CaseStudy({ project: p, ui, lang, more }: Props) {
  const count = screenCount(p.media);

  return (
    <article className="relative">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 -top-24 h-[640px] opacity-70" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-x-0 -top-24 h-[640px]" />

      {/* Header */}
      <header className="relative mx-auto max-w-6xl px-4 pt-10 md:px-6 md:pt-16">
        <Link
          href={`${localePath(lang, "/")}#work`}
          className="link-text-muted inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)]"
        >
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          {ui.caseStudy.back}
        </Link>

        <Reveal className="mt-10 max-w-4xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
            <span className="font-medium text-[var(--accent)]">{p.org}</span>
            <span aria-hidden className="text-[var(--subtle)]">
              /
            </span>
            <span>{p.period}</span>
            {p.badge ? (
              <span className="rounded-full border border-[var(--border-strong)] px-2 py-px text-xs text-[var(--foreground)]">
                {ui.badges[p.badge]}
              </span>
            ) : null}
          </p>
          <h1 className="mt-4 text-balance font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--foreground)] md:text-6xl md:leading-[1.02] rtl:leading-tight">
            {p.title}
          </h1>
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-[var(--muted)] md:text-xl">{p.summary}</p>
          <ProjectLinks links={p.links} className="mt-7" />
        </Reveal>

        <Reveal kind="rise" className="mt-12">
          <dl className="grid grid-cols-1 border-y border-[var(--border)] md:grid-cols-[1fr_1fr_2fr] md:divide-x md:divide-[var(--border)] md:rtl:divide-x-reverse">
            <div className="py-5 md:pe-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">{ui.caseStudy.role}</dt>
              <dd className="mt-2 text-sm font-medium text-[var(--foreground)]">{p.role}</dd>
            </div>
            <div className="border-t border-[var(--border)] py-5 md:border-t-0 md:px-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">{ui.caseStudy.period}</dt>
              <dd className="mt-2 text-sm font-medium text-[var(--foreground)]">{p.period}</dd>
            </div>
            <div className="border-t border-[var(--border)] py-5 md:border-t-0 md:ps-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">{ui.caseStudy.stack}</dt>
              <dd className="mt-2.5">
                <StackChips stack={p.stack} />
              </dd>
            </div>
          </dl>
        </Reveal>
      </header>

      {/* Screens */}
      {p.media.length ? (
        <section id="screens" aria-labelledby="screens-title" className="relative mx-auto mt-14 max-w-6xl px-4 md:px-6">
          <Reveal className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="screens-title" className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              {ui.gallery.title}
            </h2>
            <p className="text-xs text-[var(--muted)]">{ui.gallery.count.replace("{n}", String(count))}</p>
          </Reveal>
          <Reveal kind="screen">
            <ProjectMediaGallery title={p.title} media={p.media} />
          </Reveal>
        </section>
      ) : null}

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        {/* Problem */}
        <section className="mt-24 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:mt-32 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <Label>{ui.caseStudy.problem}</Label>
          </Reveal>
          <Reveal className="md:col-span-8">
            <p className="text-pretty text-xl leading-relaxed text-[var(--foreground)] md:text-2xl md:leading-[1.5]">
              {p.problem}
            </p>
          </Reveal>
        </section>

        {/* What I built */}
        <section className="mt-20 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <Label>{ui.caseStudy.built}</Label>
          </Reveal>
          <div className="space-y-4 md:col-span-8">
            {p.built.map((group, i) => (
              <Reveal key={group.title} kind="rise">
                <div className="surface rounded-[var(--radius-bento)] p-6 md:p-8">
                  <div className="flex items-baseline gap-3">
                    <span dir="ltr" className="font-mono text-xs text-[var(--accent)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                      <bdi>{group.title}</bdi>
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3.5 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Outcome */}
        <Reveal kind="rise" className="mt-20">
          <section className="inverted relative overflow-hidden rounded-[1.75rem] bg-[var(--foreground)] p-8 text-[var(--background)] md:p-12">
            <div aria-hidden className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full bg-[var(--accent)] opacity-25 blur-3xl" />
            <h2 className="relative font-mono text-xs font-medium uppercase tracking-[0.18em] opacity-70">
              {ui.caseStudy.outcome}
            </h2>
            <p className="relative mt-5 max-w-3xl text-pretty text-xl leading-relaxed md:text-2xl md:leading-[1.45]">
              {p.outcome}
            </p>
            {p.note ? <p className="relative mt-4 text-sm opacity-70">{p.note}</p> : null}
          </section>
        </Reveal>

        {/* Suite products */}
        {p.parts?.length ? (
          <section className="mt-24 border-t border-[var(--border)] pt-12">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] md:text-4xl">{ui.caseStudy.parts}</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {p.parts.map((part) => {
                const partMedia = p.media.filter((m) => m.part === part.id);
                const cover = coverOf(partMedia);
                const n = screenCount(partMedia);
                return (
                  <Reveal key={part.id} kind="rise">
                    <section
                      id={part.id}
                      className="surface flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-bento)]"
                    >
                      {cover ? (
                        <div className="group border-b border-[var(--border)] bg-[var(--surface-2)] p-4 pb-0">
                          <BrowserFrame host={cover.host} compact className="rounded-b-none border-b-0 shadow-none">
                            <PanningShot media={cover} aspect={16 / 9} mode="hover" sizes="(min-width: 768px) 520px, 100vw" />
                          </BrowserFrame>
                        </div>
                      ) : null}
                      <div className="flex flex-1 flex-col p-6 md:p-7">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                            <bdi>{part.name}</bdi>
                          </h3>
                          {part.contribution === "contribution" ? (
                            <span className="rounded-full border border-[var(--border-strong)] px-2 py-px text-xs font-medium text-[var(--foreground)]">
                              {ui.badges.contribution}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-3 flex-1 leading-relaxed text-[var(--muted)]">{p.partCopy?.[part.id]?.summary}</p>
                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                          {n ? (
                            <ShowScreensButton group={part.name} label={ui.gallery.browse.replace("{n}", String(n))} />
                          ) : null}
                          <ProjectLinks links={part.links} />
                        </div>
                      </div>
                    </section>
                  </Reveal>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* More work */}
        <nav aria-labelledby="more-title" className="mt-24 border-t border-[var(--border)] pb-24 pt-12 md:pb-32">
          <h2 id="more-title" className="font-display text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
            {ui.caseStudy.more}
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => {
              const cover = m.cover;
              const thumb = cover ? (cover.type === "video" ? cover.poster : (cover.thumb ?? cover.src)) : undefined;
              return (
                <li key={m.slug}>
                  <Link
                    href={m.href}
                    className="surface card-lift group flex items-center gap-4 overflow-hidden rounded-2xl p-3 pe-4"
                  >
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-14 w-[5.5rem] shrink-0 rounded-lg border border-[var(--border)] object-cover object-top"
                      />
                    ) : (
                      <span aria-hidden className="h-14 w-[5.5rem] shrink-0 rounded-lg bg-[var(--surface-2)]" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[var(--foreground)]">{m.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--muted)]">
                        {m.org} · {m.period}
                      </span>
                    </span>
                    <ArrowRight className="nudge h-4 w-4 shrink-0 text-[var(--accent)] rtl:-scale-x-100" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </article>
  );
}
