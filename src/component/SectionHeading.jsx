import React from 'react';

export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">{title}</h2>
      {subtitle && (
        <p className="text-sm text-muted-foreground md:text-base">{subtitle}</p>
      )}
    </div>
  );
}
