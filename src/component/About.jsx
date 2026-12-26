import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div>
        <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">About</h2>
      </div>

      <div className="mt-4 flex flex-col gap-6 md:flex-row">
        <div className="flex flex-col">
          <div className="space-y-4 text-sm leading-relaxed text-foreground/85 md:text-base">
            <p>
              <span className="text-foreground font-semibold">tldr;</span> learnt by{' '}
              <span className="text-foreground font-semibold">googling and using ai tools</span>{' '}
              around on the internet.
            </p>

            <p>
              i like{' '}
              <span className="text-foreground font-semibold">technology and deep science</span>.
              they make a dent in the universe.
            </p>

            <p>
              i don't just write code; i{' '}
              <span className="text-foreground font-semibold">construct systems</span>. bridging
              the gap between raw{' '}
              <span className="text-foreground font-semibold">machine learning logic</span> and
              fluid,{' '}
              <span className="text-foreground font-semibold">responsive user interfaces</span>.
            </p>

            <p>
              if you want to know more about me, check out my{' '}
              <a href="https://github.com/shravanramakunja" className="text-foreground font-medium">github</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
