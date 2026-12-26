import React from 'react';

export default function ProjectCover({
  project,
  className = '',
  imgClassName = 'object-cover object-top',
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-zinc-800 via-zinc-900 to-black ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
        <span className="text-3xl font-black uppercase tracking-tight text-white/20 sm:text-5xl">
          {project.title}
        </span>
      </div>
      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          draggable={false}
          className={`relative h-full w-full ${imgClassName}`}
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      )}
    </div>
  );
}
