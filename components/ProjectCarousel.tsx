"use client"

import { useState, useEffect } from "react";
import ProjectCard from "./ProjectCard";

type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  demoLink?: string;
  images?: string[];
};

const AUTOPLAY_MS = 6000;

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = projects.length;

  const goTo = (i: number) => setIndex(((i % count) + count) % count);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  // Auto-advance, unless the visitor is hovering/focused or prefers reduced motion.
  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  if (count === 0) return null;
  const project = projects[index];

  return (
    <div
      className="max-w-3xl mx-auto"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center gap-3">
        {/* Previous */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-blue-600 hover:border-blue-300 transition-colors text-xl leading-none"
        >
          ‹
        </button>

        {/* Current project (keyed so it fades in on change) */}
        <div key={index} className="animate-fadeIn flex-1 min-w-0" aria-live="polite">
          <ProjectCard
            title={project.title}
            description={project.description}
            tags={project.tags}
            link={project.link}
            demoLink={project.demoLink}
            images={project.images}
          />
        </div>

        {/* Next */}
        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-blue-600 hover:border-blue-300 transition-colors text-xl leading-none"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {projects.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to project ${i + 1}: ${p.title}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-6 bg-blue-500" : "w-2.5 bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}