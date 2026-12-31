import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  FiSun,
  FiMoon,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';
import { SiX } from 'react-icons/si';

const roles = ['Engineer', 'Polymath', 'Building with Scripts'];

const bannerMask = {
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent, black 16px, black calc(100% - 16px), transparent), linear-gradient(to right, transparent, black 16px, black calc(100% - 16px), transparent)',
  WebkitMaskComposite: 'destination-in',
  maskImage:
    'linear-gradient(to bottom, transparent, black 16px, black calc(100% - 16px), transparent), linear-gradient(to right, transparent, black 16px, black calc(100% - 16px), transparent)',
  maskComposite: 'intersect',
};

const lightGifMask = {
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent, black 14px, black calc(100% - 14px), transparent), linear-gradient(to right, transparent, black 16%, black 84%, transparent)',
  WebkitMaskComposite: 'destination-in',
  maskImage:
    'linear-gradient(to bottom, transparent, black 14px, black calc(100% - 14px), transparent), linear-gradient(to right, transparent, black 16%, black 84%, transparent)',
  maskComposite: 'intersect',
};

const darkGifMask = {
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent, black 10px, black 86%, transparent), linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
  WebkitMaskComposite: 'destination-in',
  maskImage:
    'linear-gradient(to bottom, transparent, black 10px, black 86%, transparent), linear-gradient(to right, transparent, black 14%, black 86%, transparent)',
  maskComposite: 'intersect',
};

function FlipWords({ words }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2300);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-block min-w-[24ch] align-baseline">
      <AnimatePresence mode="wait">
        <Motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
          transition={{ duration: 0.3 }}
          className="inline-block"
        >
          {words[index]}
        </Motion.span>
      </AnimatePresence>
    </span>
  );
}

const socialClass =
  'inline-flex items-center gap-1.5 rounded-md border border-zinc-200/50 bg-zinc-100 px-3 py-1.5 text-xs font-light text-zinc-800 no-underline transition-colors hover:bg-zinc-200/80 dark:border-zinc-800/50 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800/80';

const ctaClass =
  'inline-flex h-8 items-center gap-1.5 rounded-sm border border-zinc-700 bg-gradient-to-b from-zinc-600 via-zinc-900 to-black px-2.5 text-[13px] font-light text-white no-underline ring-1 ring-zinc-600 transition-all hover:from-zinc-500 hover:via-zinc-800 hover:to-black active:translate-y-px dark:border-zinc-800 dark:from-zinc-700 dark:ring-zinc-700';

const Hero = ({ theme = 'dark', onToggleTheme }) => {
  const [age, setAge] = useState('20.00');

  useEffect(() => {
    const birthDate = new Date('2005-06-25');
    const interval = setInterval(() => {
      const now = new Date();
      const diffTime = Math.abs(now - birthDate);
      const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
      setAge(diffYears.toFixed(2));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="space-y-5">
      {/* Hero banner — theme-matched gifs */}
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden bg-background sm:h-48 lg:h-56">
        <img
          aria-hidden="true"
          src="/thorfin_smile.gif"
          className={`hero-slide pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover ${
            theme === 'light' ? 'opacity-60' : 'opacity-0'
          }`}
          style={bannerMask}
        />
        <img
          aria-hidden="true"
          src="/eren_smile.gif"
          className={`hero-slide pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-top ${
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <img
          src="/thorfin_smile.gif"
          alt="Hero Light"
          aria-hidden={theme !== 'light'}
          className={`hero-slide pointer-events-none absolute left-1/2 top-1/2 z-10 h-full w-auto max-w-full -translate-x-1/2 -translate-y-1/2 object-contain ${
            theme === 'light' ? 'opacity-100' : 'opacity-0'
          }`}
          style={lightGifMask}
        />
        <img
          src="/eren_smile.gif"
          alt="Hero Dark"
          aria-hidden={theme !== 'dark'}
          className={`hero-slide pointer-events-none absolute left-1/2 top-1/2 z-10 h-full w-auto max-w-full -translate-x-1/2 -translate-y-1/2 object-contain ${
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
          }`}
          style={darkGifMask}
        />
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-background via-background/85 to-transparent ${
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`pointer-events-none absolute bottom-0 right-0 z-30 h-20 w-20 ${
            theme === 'dark' ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'radial-gradient(circle at 100% 100%, var(--background) 55%, transparent 76%)',
          }}
        />
      </div>

      {/* Profile row */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="size-24 shrink-0 overflow-hidden rounded-md border border-border bg-card p-1 shadow-ax">
            <img
              src="/profile.svg"
              alt="Shravan"
              className="size-full select-none rounded-sm object-cover"
            />
          </div>
          <div className="flex flex-col justify-center pt-4">
            <h1 className="flex items-center gap-1.5 text-xl font-medium leading-5">
              Shravan Ramakunja
            </h1>
            <p className="mt-1 text-[14px] font-medium text-muted-foreground">
              <FlipWords words={roles} />
            </p>
            <span className="mt-1 font-mono text-xs text-[#909092]">
              been here for {age} years
            </span>
          </div>
        </div>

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

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-2">
        <a href="mailto:shravanramakunja@gmail.com" className={ctaClass}>
          <FiMail size={14} />
          Send a Email
        </a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={ctaClass}>
          <FiFileText size={14} />
          View Resume
        </a>
      </div>

      {/* Socials */}
      <div className="space-y-2">
        <p className="text-xs font-normal text-zinc-500 dark:text-zinc-400 md:text-sm">
          Here are my{' '}
          <strong className="font-semibold text-zinc-950 dark:text-white">socials</strong>
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://github.com/shravanramakunja"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className={socialClass}
          >
            <FiGithub size={14} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shravan-ramakunja-4b3a25291/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className={socialClass}
          >
            <FiLinkedin size={14} />
            LinkedIn
          </a>
          <a
            href="https://x.com/shravaan_"
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter"
            className={socialClass}
          >
            <SiX size={13} />
            Twitter
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
