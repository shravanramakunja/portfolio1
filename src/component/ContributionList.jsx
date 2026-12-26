import React, { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  FiChevronDown,
  FiExternalLink,
  FiGitPullRequest,
} from 'react-icons/fi';

const contributions = [
  {
    id: 1,
    project: 'nanocoder',
    org: 'Nano-Collective',
    title: 'fix(file-ops): move system-directory guard into shared path validator',
    description:
      'moved the system-directory write guard into the shared path validator, covering write_file, string_replace, diff_edit, file_op and lsp_format_document — added filesystem-root tests and a move-source guard along the way.',
    pr: '#1955',
    date: 'Nov 2026',
    status: 'Merged',
    link: 'https://github.com/Nano-Collective/nanocoder/pull/1955',
  },
  {
    id: 2,
    project: 'nanocoder',
    org: 'Nano-Collective',
    title: 'feat(execute-bash): let the model set a per-call timeout',
    description:
      'added an optional timeout_seconds to execute_bash, clamped to 1–300s with 120s default, forwarded through both the tool handler and the TUI streaming path — long builds no longer die at 2 minutes, and timeouts report the limit actually applied.',
    pr: '#2176',
    date: 'Nov 2026',
    status: 'Merged',
    link: 'https://github.com/Nano-Collective/nanocoder/pull/2176',
  },
  {
    id: 3,
    project: 'nanocoder',
    org: 'Nano-Collective',
    title: 'feat(prompt): inline @path imports from AGENTS.md',
    description:
      'added @path imports to AGENTS.md so a line that is exactly a file reference is replaced with the file contents when the prompt is built — imports resolve relative to the importing file, nest up to 5 levels, stay contained to the project root or config dir, and leave fenced code blocks untouched.',
    pr: '#2311',
    date: 'Nov 2026',
    status: 'Merged',
    link: 'https://github.com/Nano-Collective/nanocoder/pull/2311',
  },
];

const ContributionItem = ({ contribution, isOpen, onToggle }) => {
  const panelId = `contribution-panel-${contribution.id}`;

  return (
    <div
      className={`rounded-xl border border-border transition-all duration-200 hover:ring-2 hover:ring-muted ${
        isOpen ? 'ring-2 ring-muted' : ''
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        title={isOpen ? 'Hide PR details' : 'Show PR details'}
        className="flex w-full cursor-pointer items-start justify-between gap-3 p-5 text-left"
      >
        <span className="flex min-w-0 items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40">
            <FiGitPullRequest size={16} />
          </span>

          <span className="flex min-w-0 flex-col gap-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold leading-snug">
                {contribution.title}
              </span>
              <span className="inline-flex h-5 items-center rounded-md border border-border px-2.5 text-[10px] font-semibold">
                Pull Request
              </span>
              <span className="inline-flex h-5 items-center rounded-md bg-primary px-2.5 text-[10px] font-semibold text-primary-foreground">
                {contribution.status}
              </span>
            </span>

            <span className="truncate font-mono text-xs text-muted-foreground">
              {contribution.org}/{contribution.project} · PR {contribution.pr}
              <span className="sm:hidden"> · {contribution.date}</span>
            </span>
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-2">
          <span className="hidden text-xs tabular-nums text-muted-foreground sm:block">
            {contribution.date}
          </span>
          <span
            className={`inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          >
            <FiChevronDown size={15} />
          </span>
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            id={panelId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-5 py-4">
              <p className="max-w-3xl text-sm leading-relaxed text-foreground/80">
                {contribution.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={contribution.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
                >
                  <FiExternalLink size={13} />
                  View PR {contribution.pr} on GitHub
                </a>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function ContributionList() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      {contributions.map((contribution) => (
        <ContributionItem
          key={contribution.id}
          contribution={contribution}
          isOpen={openId === contribution.id}
          onToggle={() =>
            setOpenId((prev) => (prev === contribution.id ? null : contribution.id))
          }
        />
      ))}
    </div>
  );
}
