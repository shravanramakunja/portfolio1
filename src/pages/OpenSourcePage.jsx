import React from 'react';
import {
  FiArrowLeft,
  FiMoon,
  FiSun,
} from 'react-icons/fi';
import SectionFrame from '../component/SectionFrame';
import SectionHeading from '../component/SectionHeading';
import ContributionList from '../component/ContributionList';
import Reveal from '../component/Reveal';

export default function OpenSourcePage({ theme, onToggleTheme, onBack }) {
  return (
    <div>
      <div className="mx-auto max-w-4xl px-2 md:px-6">
        <div className="flex items-center justify-between gap-4 px-4 py-1.5">
          <a
            href="/"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground no-underline transition-colors hover:text-foreground md:text-sm"
          >
            <FiArrowLeft size={14} />
            Back to portfolio
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            data-sound="theme"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span key={theme} className="theme-icon-in inline-flex">
              {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
            </span>
          </button>
        </div>
      </div>

      <SectionFrame>
        <Reveal>
          <div className="space-y-6">
            <SectionHeading
              label="Open Source"
              title="Contributions"
              subtitle="Pull requests I've shipped into developer tooling — click one to see its details and PR link."
            />
            <ContributionList />
          </div>
        </Reveal>
      </SectionFrame>

      <div className="mx-auto max-w-4xl px-2 pt-4 text-center md:px-6">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} shravan ramakunja
        </p>
      </div>
    </div>
  );
}
