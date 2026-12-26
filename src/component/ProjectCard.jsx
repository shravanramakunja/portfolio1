import React from 'react';
import {
  FiArrowUpRight,
  FiGithub,
  FiMapPin,
} from 'react-icons/fi';
import TechIcon from './TechIcon';

const chipClass =
  'group/tag relative inline-flex size-7 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/80 text-secondary-foreground transition-all duration-150 hover:brightness-105 dark:border-border/10 dark:bg-secondary/30';

export default function ProjectCard({ project, onOpen }) {
  const tech = project.tech || {};
  const allTech = [
    ...(tech.frontend || []),
    ...(tech.backend || []),
    ...(tech.devops || []),
  ];

  return (
    <article
      className="group flex w-full cursor-pointer flex-col"
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="relative aspect-video w-full rounded-lg border border-border/40 bg-muted/15 p-1.5 shadow-ax transition-colors duration-300 group-hover:border-border">
        <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-md border bg-muted">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.cover || 'from-zinc-700 via-zinc-800 to-zinc-950'}`}
          />

          <span className="pointer-events-none absolute left-3 top-2 z-20 hidden select-none items-center gap-1.5 text-xs font-semibold uppercase text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2 md:flex">
            <span>{project.status}</span>
          </span>

          <div className="absolute right-1.5 top-1.5 z-20 select-none rounded-full border border-border/60 bg-background/90 p-1.5 text-muted-foreground/80 shadow-xs">
            <FiMapPin size={14} className="rotate-45 fill-muted-foreground/20" />
          </div>

          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            <div
              className="relative aspect-[16/8] overflow-hidden bg-background px-1 pt-1"
              style={{ transform: 'translateY(2px)' }}
            >
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                draggable={false}
                className="h-full w-full select-none object-cover object-top"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-1">
        <h3 className="text-base font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
          {project.title}
        </h3>
        {project.status === 'Ongoing' && (
          <span className="rounded-md border border-green-500/20 bg-green-500/10 px-1.5 py-0.5 text-[10px] font-medium text-green-400 md:hidden">
            Ongoing
          </span>
        )}
      </div>

      <p className="mt-1.5 line-clamp-2 px-1 text-sm leading-relaxed text-foreground/75">
        {project.description}
      </p>

      {allTech.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5 px-1">
          {allTech.map((name) => (
            <span key={name} className={chipClass} title={name}>
              <TechIcon name={name} />
              <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-[10px] font-medium text-popover-foreground shadow-md group-hover/tag:block">
                {name}
              </span>
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex px-1 pt-0.5">
        <div className="flex w-full items-center justify-between gap-1.5">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="flex items-center gap-1 text-foreground no-underline transition-all duration-150 hover:text-muted-foreground"
            >
              <FiGithub size={14} />
              <span className="text-xs tracking-wide">Github</span>
            </a>
          ) : (
            <span />
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`Open ${project.title} live project`}
              className="group/link ml-auto flex items-center gap-1 text-[10px] uppercase text-foreground no-underline transition-all duration-150 hover:text-muted-foreground"
            >
              <FiArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
