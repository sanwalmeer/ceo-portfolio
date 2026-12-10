"use client";

// 6. REAL ESTATE PROJECTS — "Selected Works" (Chapter V).
// The first project is featured full-width; the rest sit in an asymmetric grid.
// Filter tabs are created automatically from each project's "type".
import { useState } from "react";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { projects } from "../../data/content";

function ProjectCard({ project, featured = false }) {
  const Wrapper = project.url ? "a" : "div";

  return (
    <Wrapper href={project.url || undefined} className="group block">
      <Photo
        src={project.image}
        alt={`${project.name}, ${project.location}`}
        caption={`Project photo — ${project.name}`}
        className={featured ? "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/5]"}
        imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        sizes={featured ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
      />
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 className={`font-serif leading-tight ${featured ? "text-4xl md:text-5xl" : "text-3xl"}`}>
            {project.name}
          </h3>
          <p className="label mt-3 text-onyx/50">
            {[project.location, project.type, project.year].filter(Boolean).join(" · ")}
          </p>
        </div>
        <span className="label shrink-0 border border-gold-deep/40 px-3 py-1 text-gold-deep">{project.status}</span>
      </div>
      {project.url && (
        <span className="label mt-6 inline-block border-b border-onyx/20 pb-1 transition-colors group-hover:border-gold-deep group-hover:text-gold-deep">
          View Project →
        </span>
      )}
    </Wrapper>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const items = projects.items.filter((p) => p.name);
  if (!items.length) return null;

  const types = ["All", ...new Set(items.map((p) => p.type))];
  const [featured, ...others] = items;
  const showFeatured = filter === "All";
  const gridItems = showFeatured ? others : items.filter((p) => p.type === filter);

  return (
    <section id="projects" className="bg-ivory py-28 text-onyx md:py-40 lg:py-52">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel chapter="V" tone="light">
              Selected Works
            </SectionLabel>
            <Reveal as="h2" className="mt-8 max-w-2xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
              {projects.heading}
            </Reveal>
          </div>

          {/* Filter tabs */}
          <div role="tablist" aria-label="Filter projects" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:px-0">
            {types.map((type) => (
              <button
                key={type}
                role="tab"
                aria-selected={filter === type}
                onClick={() => setFilter(type)}
                className={`label shrink-0 border px-5 py-3 transition-colors duration-300 ${
                  filter === type
                    ? "border-onyx bg-onyx text-ivory"
                    : "border-onyx/15 text-onyx/60 hover:border-onyx hover:text-onyx"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {showFeatured && (
          <Reveal className="mt-20">
            <ProjectCard project={featured} featured />
          </Reveal>
        )}

        <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:gap-x-16">
          {gridItems.map((project, i) => (
            <Reveal key={`${filter}-${i}`} className={i % 2 === 1 ? "md:mt-32" : ""}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
