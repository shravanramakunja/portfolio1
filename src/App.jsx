import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { Analytics } from '@vercel/analytics/react';
import Hero from './component/Hero';
import About from './component/About';
import Experience from './component/Experience';
import Projects from './component/Projects';
import TechStack from './component/TechStack';
import OpenSource from './component/OpenSource';
import Achievements from './component/Achievements';
import Research from './component/Research';
import Extras from './component/Extras';

import Reveal from './component/Reveal';
import OnekoCat from './component/OnekoCat';
import DotGrid from './component/DotGrid';
import SectionFrame from './component/SectionFrame';
import OpenSourcePage from './pages/OpenSourcePage';
import useClickSound from './hooks/useClickSound';

const SECTIONS = ['about', 'experience', 'projects', 'techstack', 'opensource', 'achievements', 'research', 'extras'];

const SECTION_LABELS = {
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  techstack: 'Tech Stack',
  opensource: 'Open Source',
  achievements: 'Achievements',
  research: 'Research',
  extras: 'Extras',
};

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore persistence errors
    }
  }, [theme]);

  const toggle = (event) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof document.startViewTransition === 'function' && !reduceMotion) {
      const x = event?.clientX ?? window.innerWidth / 2;
      const y = event?.clientY ?? window.innerHeight / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      root.style.setProperty('--vt-x', `${x}px`);
      root.style.setProperty('--vt-y', `${y}px`);
      root.style.setProperty('--vt-r', `${radius}px`);

      document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      return;
    }

    if (reduceMotion) {
      setTheme(next);
      return;
    }

    root.classList.add('theme-switching');
    setTheme(next);
    window.setTimeout(() => root.classList.remove('theme-switching'), 700);
  };

  return { theme, toggle };
}

function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/opensource' ? '/opensource' : '/';
}

function useRoute() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onPop = () => setRoute(getRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.title =
      route === '/opensource'
        ? 'Open Source | Shravan Ramakunja'
        : 'Shravan Ramakunja | Portfolio';
    window.scrollTo(0, 0);
  }, [route]);

  const navigate = (to, event) => {
    event?.preventDefault();
    window.history.pushState({}, '', to);
    setRoute(getRoute());
  };

  return { route, navigate };
}

function App() {
  useClickSound();
  const { theme, toggle: toggleTheme } = useTheme();
  const { route, navigate } = useRoute();
  const analyticsPath = route === '/opensource' ? '/opensource' : '/';

  return (
    <div className="relative py-2 pb-16">
      <DotGrid />
      <OnekoCat />

      {route === '/opensource' ? (
        <OpenSourcePage
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={(event) => navigate('/', event)}
        />
      ) : (
        <>
      <div className="mx-auto max-w-4xl px-2 md:px-6">
        <div className="flex items-center justify-end gap-4 px-4 py-1.5">
          <nav className="no-scrollbar flex items-center gap-4 overflow-x-auto whitespace-nowrap md:gap-5">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-xs font-medium tracking-wide text-muted-foreground no-underline transition-colors hover:text-foreground md:text-sm"
              >
                {SECTION_LABELS[id]}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <SectionFrame>
        <Reveal>
          <Hero theme={theme} onToggleTheme={toggleTheme} />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <About />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <Experience />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <Projects />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <TechStack />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <OpenSource onViewAll={(event) => navigate('/opensource', event)} />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <Achievements />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <Research />
        </Reveal>
      </SectionFrame>
      <SectionFrame>
        <Reveal>
          <Extras />
        </Reveal>
      </SectionFrame>

      {/* Footer */}
      <SectionFrame>
        <Reveal as="footer">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} shravan ramakunja
          </p>
        </Reveal>
      </SectionFrame>
        </>
      )}

      <Analytics route={analyticsPath} path={analyticsPath} />
    </div>
  );
}

export default App;
