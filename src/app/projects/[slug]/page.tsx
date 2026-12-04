import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { StatusBadge } from "@/components/status-badge";
import { ModelLeaderboard } from "@/components/model-leaderboard";
import { LevelBreakdown } from "@/components/level-breakdown";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export const instant = false;
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const headings = {
    problem: project.headings?.problem ?? "The problem",
    approach: project.headings?.approach ?? "Approach",
    challenges: project.headings?.challenges ?? "Challenges",
    next: project.headings?.next ?? "Next steps",
  };

  return (
    <article className="max-w-3xl">
      <Link
        href="/projects"
        className="text-sm text-muted transition hover:text-foreground"
      >
        ← All projects
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
          <StatusBadge status={project.status} />
        </div>
        {project.tagline ? (
          <>
            <p className="mt-3 text-lg">{project.tagline}</p>
            <p className="mt-2 text-muted">{project.summary}</p>
          </>
        ) : (
          <p className="mt-3 text-lg text-muted">{project.summary}</p>
        )}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-border px-4 py-2 text-sm transition hover:bg-border/50"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-12 space-y-12">
        {project.results && (
          <section>
            <h2 className="text-xl font-semibold">Results</h2>
            <div className="mt-4">
              <ModelLeaderboard results={project.results} />
            </div>
            {project.levelResults && (
              <div className="mt-8">
                <h3 className="font-medium">By level</h3>
                <div className="mt-3">
                  <LevelBreakdown data={project.levelResults} />
                </div>
              </div>
            )}
          </section>
        )}

        {project.demoImage && (
          <section className="mt-10">
            <h3 className="mb-2 text-xl font-semibold">
              {project.demoImage.title ?? "Agent Demo"}
            </h3>

            {project.demoImage.description && (
              <p className="mb-4 text-sm text-gray-500">
                {project.demoImage.description}
              </p>
            )}

            <img
              src={project.demoImage.src}
              alt={project.demoImage.title ?? "Agent Demo"}
              className="aspect-video w-full rounded-xl border border-gray-200 bg-gray-50 object-contain"
            />
          </section>
        )}

        {project.findings && project.findings.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold">Key findings</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              {project.findings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold">{headings.problem}</h2>
          <p className="mt-3 text-muted">{project.problem}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">{headings.approach}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {project.approach.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.setup && project.setup.length > 0 && (
            <details className="mt-5 rounded-xl border border-border p-4">
              <summary className="cursor-pointer font-medium">
                Experiment setup
              </summary>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
                {project.setup.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          )}
        </section>

        
        {project.demoVideo && (
          <section className="mt-10">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">
                {project.demoVideo.title ?? "Agent Demo"}
              </h3>

              {project.demoVideo.description && (
                <p className="mt-2 text-sm text-gray-500">
                  {project.demoVideo.description}
                </p>
              )}
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-black">
              <video
                className="aspect-video w-full"
                controls
                playsInline
                preload="metadata"
                poster={project.demoVideo.poster}
              >
                <source
                  src={project.demoVideo.src}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </section>
        )}


        <section>
          <h2 className="text-xl font-semibold">{headings.challenges}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.challenges.map((challenge) => (
              <div
                key={challenge.title}
                className="rounded-xl border border-border p-4"
              >
                <h3 className="font-medium">{challenge.title}</h3>
                <p className="mt-2 text-sm text-muted">{challenge.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {project.next && project.next.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold">{headings.next}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              {project.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {project.note && (
          <p className="rounded-xl border border-border p-4 text-sm text-muted">
            {project.note}
          </p>
        )}
      </div>
    </article>
  );
}
