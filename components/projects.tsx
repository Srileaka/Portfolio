'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { useState } from 'react'

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with product catalog, shopping cart, and secure payment integration.',
    tags: ['React', 'JavaScript','Tailwind CSS'],
    image: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    link: 'https://e-commerce-neon-nine-12.vercel.app/',
    github: 'https://github.com/Srileaka/E-commerce',
  },
  
   {
    id: 2,
    title: 'Pokedex Lite',
    description: 'A lightweight Pokémon information app with search and detail views.',
    tags: ['React', 'JavaScript','Tailwind CSS'],
    image: 'bg-gradient-to-br from-green-500 to-emerald-500',
    link: 'https://pokedex-lite-plum.vercel.app/',
    github: 'https://github.com/Srileaka/Pokedex-Lite',
  },
  
  
]

const allTags = Array.from(new Set(projectsData.flatMap((p) => p.tags)))

export function Projects() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const filteredProjects = selectedTag
    ? projectsData.filter((project) => project.tags.includes(selectedTag))
    : projectsData

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of my recent work showcasing my skills in full-stack development.
          </p>
        </motion.div>

        {/* Tag Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              selectedTag === null
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedTag === tag
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8 }}
                className="group rounded-lg overflow-hidden bg-card border border-border hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-500/10"
              >
                {/* Project Image */}
                <div className={`h-48 w-full ${project.image} relative overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"
                  />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-colors font-medium"
                    >
                      Live <ExternalLink size={16} />
                    </motion.a>
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors font-medium"
                    >
                      Code <Github size={16} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
