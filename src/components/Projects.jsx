import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    { title: 'Responsive Portfolio', tech: ['HTML', 'CSS', 'Javascript'], desc: 'A personal portfolio to showcase my skills and projects.' },
    { title: 'To-Do List App', tech: ['React', 'CSS', 'Javascript'], desc: 'Task manager to add, delete and mark tasks as completed.' },
    { title: 'Weather App UI', tech: ['HTML', 'CSS', 'Javascript'], desc: 'Check weather details of different cities based on user input.' },
    { title: 'Quiz App', tech: ['HTML', 'CSS', 'Javascript'], desc: 'Multiple-choice quiz app with score calculation.' },
    { title: 'Calculator App', tech: ['HTML', 'CSS', 'Javascript'], desc: 'A simple calculator for mathematical operations.' },
    { title: 'Expense Tracker', tech: ['HTML', 'CSS', 'Javascript'], desc: 'Log incomes and expenses to maintain a budget.' },
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg">&lt; Work /&gt;</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Projects</h2>
        <p className="text-gray-400 text-base">A glimpse of the projects I've built to showcase my skills.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 flex flex-col group hover:border-cyan-500/50 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                <span className="font-bold">{project.title[0]}</span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
            <p className="text-gray-400 text-sm mb-6 flex-grow">{project.desc}</p>
            
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-300 font-medium border border-white/5">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
