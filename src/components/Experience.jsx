import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Self-Taught Full Stack Developer',
      company: 'Personal Projects & Freelance',
      duration: '2023 - Present',
      description: 'Actively building modern, responsive web applications using React, Tailwind CSS, and Node.js. Continuously learning new technologies and strengthening problem-solving skills through DSA.'
    }
  ];

  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg">&lt; Career /&gt;</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
      </motion.div>

      <div className="relative border-l-2 border-white/10 pl-8 ml-4 md:ml-0">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative mb-12 last:mb-0"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] top-1 p-2 bg-[#0B0D17] border-2 border-cyan-400 rounded-full">
              <Briefcase className="w-4 h-4 text-cyan-400" />
            </div>

            <div className="glass-card p-6 md:p-8 hover:border-cyan-500/30 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <span className="text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full text-sm font-medium w-fit">
                  {exp.duration}
                </span>
              </div>
              <h4 className="text-lg text-gray-300 mb-4 font-medium">{exp.company}</h4>
              <p className="text-gray-400 leading-relaxed">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
