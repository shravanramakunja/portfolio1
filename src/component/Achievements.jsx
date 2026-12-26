import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const achievements = [
  {
    id: 1,
    title: '2nd Place — InnovEx Project Expo',
    badge: '2nd Place',
    date: '22nd November 2025',
    description: (
      <>
        Won 2nd place at the InnovEx Project Expo with{' '}
        <span className="font-semibold text-foreground">FinInsightAI</span> — a platform
        that helps everyday investors understand why their mutual funds or ETFs go up or
        down, connecting market changes with real-world events and explaining them in a
        simple way so investing feels less confusing and more informed.
      </>
    ),
    team: 'S Pavan, S Naren Kumar, Surabhi M R',
    mentor: 'Ms. Suruthi S',
    image: '/26-11 (2).jpg',
    imageAlt: 'InnovEx Project Expo - Team FinInsightAI',
    link: null,
  },
  {
    id: 2,
    title: 'Top 10 out of 138 Colleges — HackNEXt 1.0',
    badge: 'Top 10',
    date: 'Apr 11–12, 2026',
    description: (
      <>
        Placed Top 10 out of 138 colleges in a 24-hour hackathon with{' '}
        <span className="font-semibold text-foreground">Voice Diary AI</span> — a web app
        where users record or upload short voice notes and get a mental-wellbeing style
        analysis using vocal biomarkers like tremors, breathlessness, and pitch variation.
      </>
    ),
    team: 'Credible',
    teamDetail: 'Shilpa (Lead), Pavan, Rana',
    mentor: null,
    image: '/image.png',
    imageAlt: 'HackNEXt 1.0 - Team Credible',
    link: 'https://hacknext-1.vercel.app/#results',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="space-y-6">
      <SectionHeading
        label="Recognition"
        title="Achievements"
        subtitle="A few moments worth remembering."
      />

      <div className="flex w-full max-w-3xl flex-col gap-8">
        {achievements.map((achievement) => (
          <article key={achievement.id} className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <div className="shrink-0 overflow-hidden rounded-lg border border-border bg-muted/20 shadow-ax sm:w-44">
              <img
                src={achievement.image}
                alt={achievement.imageAlt}
                loading="lazy"
                draggable={false}
                className="aspect-[4/3] h-auto w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold leading-tight sm:text-base">
                  {achievement.title}
                </h3>
                <span className="inline-flex h-5 items-center rounded-md bg-primary px-2.5 text-[10px] font-semibold text-primary-foreground">
                  {achievement.badge}
                </span>
              </div>

              <p className="text-xs tabular-nums text-muted-foreground">
                {achievement.date}
              </p>

              <p className="text-sm leading-relaxed text-foreground/80">
                {achievement.description}
              </p>

              <p className="text-xs text-foreground/55">
                Team:{' '}
                <span className="font-medium text-foreground/90">{achievement.team}</span>
                {achievement.teamDetail && (
                  <span className="text-foreground/65"> — {achievement.teamDetail}</span>
                )}
                {achievement.mentor && (
                  <span className="text-foreground/65"> · Mentor: {achievement.mentor}</span>
                )}
              </p>

              {achievement.link && (
                <a
                  href={achievement.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-foreground no-underline transition-colors hover:text-muted-foreground"
                >
                  View results
                  <FiArrowUpRight size={13} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
