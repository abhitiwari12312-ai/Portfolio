import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Artificial Intelligence and Data Science (AI&DS)',
      school: 'Technocrats Institute of Technology, Bhopal',
      duration: '2023 - 2027 (Currently in 6th Sem)',
      description: 'Focusing on cutting-edge technologies including AI, Data Science, and core computer science fundamentals.'
    },
    {
      degree: 'Senior Secondary (12th Grade)',
      school: 'Green Bells Public School',
      duration: 'Graduated 2023',
      description: 'Completed senior secondary education with a strong foundation in Mathematics and Computer Science.'
    }
  ];

  return (
    <section id="education" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <p className="text-pink-500 font-medium mb-3 text-lg">&lt; Academics /&gt;</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Education</h2>
      </motion.div>

      <div className="relative border-l-2 border-white/10 pl-8 ml-4 md:ml-0">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative mb-12 last:mb-0"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] top-1 p-2 bg-[#0B0D17] border-2 border-pink-500 rounded-full">
              <GraduationCap className="w-4 h-4 text-pink-500" />
            </div>

            <div className="glass-card p-6 md:p-8 hover:border-pink-500/30 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                <span className="text-pink-500 bg-pink-500/10 px-3 py-1 rounded-full text-sm font-medium w-fit">
                  {edu.duration}
                </span>
              </div>
              <h4 className="text-lg text-gray-300 mb-4 font-medium">{edu.school}</h4>
              <p className="text-gray-400 leading-relaxed">{edu.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
