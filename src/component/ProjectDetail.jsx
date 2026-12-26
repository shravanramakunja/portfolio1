import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion as Motion } from 'framer-motion';
import {
  FiExternalLink,
  FiGithub,
  FiX,
} from 'react-icons/fi';
import ProjectCover from './ProjectCover';

function StackTag({ name }) {
  return (
    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-normal text-zinc-300">
      {name}
    </span>
  );
}

export default function ProjectDetail({ project, onClose }) {
  const closeRef = useRef(null);
  const restoreFocusRef = useRef(null);

  useEffect(() => {
    restoreFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true });
    }, 100);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      const previous = restoreFocusRef.current;
      if (previous && typeof previous.focus === 'function') {
        previous.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  const tech = project.tech || {};
  const allTech = [
    ...(tech.frontend || []),
    ...(tech.backend || []),
    ...(tech.devops || []),
  ];
  const features = project.features || [];

  const content = (
    <Motion.div
      className="fixed inset-0 z-[9999] bg-black/95 text-white"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <div data-lenis-prevent className="h-full overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
          <div className="relative rounded-2xl border border-white/10 bg-zinc-950/80 p-5 sm:p-8">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 cursor-pointer text-zinc-400 transition-colors hover:text-white"
            >
              <FiX size={30} />
            </button>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                    {project.category}
                  </p>
                  <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-6xl">
                    {project.title}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.status === 'Ongoing' && (
                    <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                      Ongoing
                    </span>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-white no-underline transition-colors hover:bg-white/10"
                    >
                      <FiGithub size={15} />
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-white no-underline transition-colors hover:bg-white/10"
                    >
                      <FiExternalLink size={15} />
                      Live Link
                    </a>
                  )}
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {project.description}
                </p>

                <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
                  <ProjectCover
                    project={project}
                    className="aspect-[16/9] w-full"
                    imgClassName="object-cover object-top"
                  />
                </div>
              </div>

              <aside className="space-y-6 lg:mt-14">
                {allTech.length > 0 && (
                  <div>
                    <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                      Stack
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {allTech.map((name) => (
                        <StackTag key={name} name={name} />
                      ))}
                    </div>
                  </div>
                )}

                {features.length > 0 && (
                  <div>
                    <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                      Highlights
                    </h2>
                    <ul className="space-y-2 text-sm leading-relaxed text-zinc-300">
                      {features.map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <span className="mt-[7px] size-1 shrink-0 rounded-full bg-zinc-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </Motion.div>
  );

  return createPortal(content, document.body);
}
