import React from 'react';
import { FiExternalLink } from 'react-icons/fi';

const extras = [
  {
    id: 1,
    title: 'Vertechx 2024 — Annual Technical Fest',
    role: 'Design Sub Lead & Core Organizing Team',
    date: '2024',
    image: '/vertechx_24.jpg',
    imageAlt: 'Vertechx 2024 - Design Sub Lead',
    link: 'https://www.instagram.com/p/DGAvas_TG-J/?img_index=2',
  },
  {
    id: 2,
    title: 'Vertechx 2025 — Annual Technical Fest',
    role: 'Design Lead & Core Organizing Team',
    date: '2025',
    image: '/vertechx_25.jpg',
    imageAlt: 'Vertechx 2025 - Design Lead',
    link: 'https://www.instagram.com/p/DRPpKmLAWJM/?img_index=1',
  },
];

const Extras = () => {
  return (
    <section id="extras" className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Extras
        </p>
        <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">Beyond code</h2>
        <p className="text-sm text-muted-foreground md:text-base">
          Design and organizing work outside the codebase.
        </p>
      </div>

      <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {extras.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border border-border transition-all duration-200 hover:ring-2 hover:ring-muted"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-muted/20">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold leading-snug">{item.title}</h3>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {item.date}
                </span>
              </div>

              <p className="text-sm text-muted-foreground">{item.role}</p>

              <div className="mt-auto pt-2">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
                >
                  <FiExternalLink size={13} />
                  View on Instagram
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Extras;
