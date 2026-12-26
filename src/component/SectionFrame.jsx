import React from 'react';

function Plus({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 flex select-none items-center justify-center bg-background p-1 text-muted-foreground/70 ${className}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="opacity-50"
      >
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </svg>
    </div>
  );
}

export default function SectionFrame({ id, children }) {
  return (
    <div className="relative mx-auto w-full max-w-4xl px-2 md:px-6">
      <div className="relative w-full">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-0 z-0 w-full overflow-visible text-muted-foreground/20"
          style={{ width: '100%', height: 1 }}
        >
          <line
            x1="0"
            y1="0.5"
            x2="100%"
            y2="0.5"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 4"
            className="dash-x"
          />
        </svg>

        <section id={id} className="relative w-full p-3 md:p-4">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 z-0 h-full overflow-visible text-muted-foreground/20"
            style={{ width: 1, height: '100%' }}
          >
            <line
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100%"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="5 4"
              className="dash-y"
            />
          </svg>

          <Plus className="left-0 top-0 -translate-x-1/2 -translate-y-1/2" />
          <Plus className="right-0 top-0 translate-x-1/2 -translate-y-1/2" />
          <Plus className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
          <Plus className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 z-0 h-full overflow-visible text-muted-foreground/20"
            style={{ width: 1, height: '100%' }}
          >
            <line
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100%"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="5 4"
              className="dash-y"
            />
          </svg>

          <div className="relative z-10">{children}</div>
        </section>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 w-full overflow-visible text-muted-foreground/20"
          style={{ width: '100%', height: 1 }}
        >
          <line
            x1="0"
            y1="0.5"
            x2="100%"
            y2="0.5"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 4"
            className="dash-x"
          />
        </svg>
      </div>
    </div>
  );
}
