import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetail from './ProjectDetail';

const Projects = () => {
  const [selected, setSelected] = useState(null);

  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <section id="projects">
      <div>
        <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">Projects</h2>
      </div>

      <div className="mt-2 grid w-full grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectDetail
            key={selected.id}
            project={selected}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
