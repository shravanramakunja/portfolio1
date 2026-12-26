import React from 'react';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiGitPullRequest,
} from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const OpenSource = ({ onViewAll }) => {
  return (
    <section id="opensource" className="space-y-6">
      <SectionHeading
        label="Open Source"
        title="Contributions"
        subtitle="Pull requests I've shipped into developer tooling."
      />

      <a
        href="/opensource"
        onClick={onViewAll}
        className="group block w-full max-w-2xl rounded-xl border border-border p-5 no-underline transition-all duration-200 hover:ring-2 hover:ring-muted"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40">
              <FiGitPullRequest size={16} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold leading-none text-foreground">
                  nanocoder
                </h3>
                <span className="inline-flex h-5 items-center rounded-md border border-border px-2.5 text-[10px] font-semibold text-foreground">
                  Pull Requests
                </span>
                <span className="inline-flex h-5 items-center rounded-md bg-primary px-2.5 text-[10px] font-semibold text-primary-foreground">
                  3 Merged
                </span>
              </div>
              <p className="truncate font-mono text-xs text-muted-foreground">
                Nano-Collective/nanocoder
              </p>
            </div>
          </div>
          <FiArrowUpRight
            size={16}
            className="shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          File operations, execute-bash timeouts, and AGENTS.md @path imports.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity group-hover:opacity-90">
            View open source page
            <FiArrowRight size={13} />
          </span>
        </div>
      </a>
    </section>
  );
};

export default OpenSource;
