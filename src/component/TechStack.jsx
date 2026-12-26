import React from 'react';
import TechIcon from './TechIcon';

const stack = [
  'React',
  'JavaScript',
  'HTML',
  'CSS',
  'Vite',
  'Tailwind CSS',
  'Three.js',
  'Node.js',
  'Express',
  'EJS',
  'Python',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'Neon DB',
  'Supabase',
  'Firebase',
  'Turso',
  'TensorFlow',
  'SentencePiece',
  'Hugging Face',
  'CUDA / cuDNN',
  'Groq AI',
  'Gemini AI',
  'LangGraph',
  'JWT Auth',
  'REST API',
  'Nodemailer',
  'GitHub',
  'Git',
  'Vercel',
  'Render',
];

const TechStack = () => {
  return (
    <section id="techstack">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">tools</p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tighter sm:text-3xl">tech stack</h2>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((name) => (
          <span
            key={name}
            title={name}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/60 px-2.5 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:bg-secondary dark:border-border/10 dark:bg-secondary/30"
          >
            <TechIcon name={name} />
            {name}
          </span>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
