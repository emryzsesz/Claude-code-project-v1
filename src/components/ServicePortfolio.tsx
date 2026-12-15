"use client";

import { useCallback, useEffect, useState } from "react";
import Section from "./Section";
import Reveal, { RevealGroup, RevealItem } from "./motion/Reveal";
import { PlayIcon } from "./icons";
import { PortfolioProject, projectSlug } from "@/lib/portfolio";

type ServicePortfolioProps = {
  eyebrow?: string;
  heading: string;
  intro?: string;
  projects: PortfolioProject[];
  /** How many cards to show before the "Show more" button. */
  initialCount?: number;
};

function VideoPlayer({ project }: { project: PortfolioProject }) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState<"maxres" | "hq" | "failed">("maxres");

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
        title={project.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${project.title}`}
      data-cursor-label="play"
      className="group absolute inset-0"
    >
      {thumb !== "failed" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://img.youtube.com/vi/${project.youtubeId}/${thumb === "maxres" ? "maxresdefault" : "hqdefault"}.jpg`}
          alt=""
          loading="lazy"
          onError={() => setThumb(thumb === "maxres" ? "hq" : "failed")}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-navy/20 transition-colors duration-200 group-hover:bg-navy/40">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-navy shadow-lg transition-transform duration-200 group-hover:scale-110">
          <PlayIcon className="ml-1 h-7 w-7" />
        </span>
      </span>
    </button>
  );
}

function CopyLinkButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const link = `${window.location.origin}${window.location.pathname}#${slug}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.hash = slug;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="text-sm font-semibold text-navy/50 hover:text-green"
      data-cursor-label="copy"
    >
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}

function ProjectCard({
  project,
  highlighted,
  onOpen,
}: {
  project: PortfolioProject;
  highlighted: boolean;
  onOpen?: () => void;
}) {
  const slug = projectSlug(project);
  const isVideo = Boolean(project.youtubeId);
  const isLocalVideo = Boolean(project.videoSrc);

  return (
    <article
      id={slug}
      className={`flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border bg-white transition-shadow duration-500 ${
        highlighted
          ? "border-green shadow-[0_0_0_3px_rgba(84,126,38,0.35)]"
          : "border-border-soft"
      }`}
    >
      <div className="relative aspect-video bg-gradient-to-br from-navy to-navy-dark">
        {isLocalVideo ? (
          <video
            src={project.videoSrc}
            poster={project.videoPoster}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full bg-navy object-contain"
          />
        ) : isVideo ? (
          <VideoPlayer project={project} />
        ) : project.image ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={`View full ${project.title} website`}
            data-cursor-label="view"
            className="group absolute inset-0 cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} project screenshot`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-navy/70 via-transparent to-transparent pb-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow">
                View full website
              </span>
            </span>
          </button>
        ) : null}
        {project.hoverLabel && !isVideo && !isLocalVideo && (
          <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
            {project.hoverLabel}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-green">
          {project.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-navy">{project.title}</h3>
        {project.client && (
          <p className="mt-1 text-sm font-medium text-navy/50">{project.client}</p>
        )}
        <p className="mt-3 flex-1 text-sm leading-6 text-navy/70">
          {project.summary}
        </p>
        <div className="mt-5 flex items-center justify-between gap-4">
          {onOpen ? (
            <button
              type="button"
              onClick={onOpen}
              data-cursor-label="view"
              className="text-sm font-semibold text-green hover:text-green-dark"
            >
              View full website
            </button>
          ) : (
            <span />
          )}
          <CopyLinkButton slug={slug} />
        </div>
      </div>
    </article>
  );
}

function ScreenshotViewer({
  projects,
  index,
  onClose,
  onMove,
}: {
  projects: PortfolioProject[];
  index: number;
  onClose: () => void;
  onMove: (next: number) => void;
}) {
  const project = projects[index];
  const shots = project.gallery?.length ? project.gallery : project.image ? [project.image] : [];
  const total = projects.length;
  const prev = useCallback(() => onMove((index - 1 + total) % total), [index, total, onMove]);
  const next = useCallback(() => onMove((index + 1) % total), [index, total, onMove]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, prev, next]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} full website`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 p-3 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      data-lenis-prevent
    >
      <div
        className="flex h-full max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border-soft px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-green">
              Made by Emryz Digital
            </p>
            <h3 className="truncate text-lg font-semibold text-navy sm:text-xl">
              {project.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous website"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft text-navy hover:border-green hover:text-green"
                >
                  &larr;
                </button>
                <span className="text-sm text-navy/60">
                  {index + 1} of {total}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next website"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft text-navy hover:border-green hover:text-green"
                >
                  &rarr;
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-2xl leading-none text-navy hover:bg-mist"
            >
              &times;
            </button>
          </div>
        </div>
        <div key={project.id} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain bg-mist px-3 py-4 sm:px-8 sm:py-6">
          {shots.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={`${project.title} website, part ${i + 1}`}
              className="mx-auto mb-4 block h-auto w-full rounded-lg shadow-sm last:mb-0"
            />
          ))}
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-6 text-navy/70">
            {project.summary}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Portfolio section shown straight after the hero on each service page.
 * Every card has its own anchor, so a link such as
 * /services/author-growth#empires-lost-cold-war-memoir opens the page
 * scrolled to that project and briefly highlights it.
 */
export default function ServicePortfolio({
  eyebrow = "Portfolio",
  heading,
  intro,
  projects,
  initialCount = 6,
}: ServicePortfolioProps) {
  const [hash, setHash] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [viewing, setViewing] = useState<number | null>(null);
  const viewable = projects.filter(
    (p) => !p.youtubeId && !p.videoSrc && (p.image || p.gallery?.length)
  );

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace("#", "");
      setHash(h);
      const idx = projects.findIndex((p) => projectSlug(p) === h);
      if (idx >= initialCount) setShowAll(true);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [projects, initialCount]);

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash);
    if (!el) return;
    const t = setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 400);
    const clear = setTimeout(() => setHash(""), 4000);
    return () => {
      clearTimeout(t);
      clearTimeout(clear);
    };
  }, [hash]);

  if (projects.length === 0) return null;

  return (
    <Section>
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-green">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          {heading}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-7 text-navy/70">{intro}</p>
        )}
      </Reveal>
      <RevealGroup className="mt-10 grid gap-8 md:grid-cols-2">
        {(showAll ? projects : projects.slice(0, initialCount)).map((project, i) => (
          <RevealItem key={project.id} standalone={i >= initialCount}>
            <ProjectCard
              project={project}
              highlighted={hash === projectSlug(project)}
              onOpen={
                viewable.includes(project)
                  ? () => setViewing(viewable.indexOf(project))
                  : undefined
              }
            />
          </RevealItem>
        ))}
      </RevealGroup>
      {projects.length > initialCount && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            data-cursor-label={showAll ? "less" : "more"}
            className="rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-green hover:text-green"
          >
            {showAll ? "Show less" : `Show all ${projects.length} projects`}
          </button>
        </div>
      )}
      {viewing !== null && viewable[viewing] && (
        <ScreenshotViewer
          projects={viewable}
          index={viewing}
          onClose={() => setViewing(null)}
          onMove={setViewing}
        />
      )}
    </Section>
  );
}
