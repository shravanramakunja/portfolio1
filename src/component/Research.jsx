import React, { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  FiExternalLink,
  FiFileText,
  FiImage,
} from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const publications = [
  {
    id: 1,
    title: 'Visual Debugging of Graph Algorithms through Behavioral and Semantic Analysis',
    venue: '2nd International Conference on Distributed Systems, Computer Networks and Cybersecurity (ICDSNC 2026)',
    organizer: 'Sri Krishna Institute of Technology, Bengaluru',
    date: '28–29 August 2026',
    link: 'https://ieeexplore.ieee.org/document/11746346',
    image: '/certificate.jpeg',
    imageAlt: 'Certificate of Appreciation — ICDSNC 2026, Sri Krishna Institute of Technology',
  },
];

const Research = () => {
  const [showImage, setShowImage] = useState(false);

  return (
    <section id="research" className="space-y-6">
      <SectionHeading
        label="Research"
        title="Publications"
        subtitle="Peer-reviewed work and papers."
      />

      <div className="flex w-full max-w-3xl flex-col gap-4">
        {publications.map((publication) => (
          <article
            key={publication.id}
            className="rounded-xl border border-border p-5 transition-all duration-200 hover:ring-2 hover:ring-muted"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40">
                  <FiFileText size={16} />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold leading-snug sm:text-base">
                      {publication.title}
                    </h3>
                    <span className="inline-flex h-5 items-center rounded-md border border-border px-2.5 text-[10px] font-semibold">
                      Paper
                    </span>
                  </div>
                  <p className="text-xs tabular-nums text-muted-foreground">
                    {publication.date}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              <span className="font-medium text-foreground">{publication.venue}</span>
              <span className="text-foreground/65"> — {publication.organizer}</span>
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={publication.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
              >
                <FiExternalLink size={13} />
                View on IEEE Xplore
              </a>
              <button
                type="button"
                onClick={() => setShowImage((value) => !value)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <FiImage size={13} />
                {showImage ? 'Hide certificate' : 'View certificate'}
              </button>
            </div>

            <AnimatePresence>
              {showImage && (
                <Motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <img
                    src={publication.image}
                    alt={publication.imageAlt}
                    loading="lazy"
                    draggable={false}
                    className="mt-4 max-h-64 w-auto rounded-lg border border-border object-contain"
                  />
                </Motion.div>
              )}
            </AnimatePresence>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Research;
