import { motion } from 'framer-motion';
import { GraduationCap, Code2, Rocket, School } from 'lucide-react';

const Journey = () => {
  const milestones = [
    {
      year: '2021 - 2023',
      title: 'Senior Secondary (12th Grade)',
      subtitle: 'Green Bells Public School',
      description: 'Completed senior secondary education with a strong foundation in Mathematics and Computer Science. This is where my logical thinking started taking shape.',
      icon: <School className="w-5 h-5 text-purple-400" />,
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      year: '2023',
      title: 'The Coding Spark',
      subtitle: 'HTML, CSS & JavaScript',
      description: 'Wrote my first lines of code. Built foundational knowledge in front-end web development by creating simple, responsive static sites and experimenting with UI designs.',
      icon: <Code2 className="w-5 h-5 text-pink-500" />,
      borderColor: 'border-pink-500',
      bgColor: 'bg-pink-500/10'
    },
    {
      year: '2023 - 2027',
      title: 'B.Tech in AI & Data Science',
      subtitle: 'Technocrats Institute of Technology, Bhopal',
      description: 'Currently in my 6th semester. Diving deep into Data Structures, Algorithms, Artificial Intelligence, and core computer science concepts while balancing academics and coding.',
      icon: <GraduationCap className="w-5 h-5 text-cyan-400" />,
      borderColor: 'border-cyan-400',
      bgColor: 'bg-cyan-400/10'
    },
    {
      year: '2024 - 2025',
      title: 'Mastering Full Stack',
      subtitle: 'Personal Projects & Freelance',
      description: 'Transitioned to modern frameworks like React and Tailwind CSS. Built complex, interactive web applications and started actively pushing code to GitHub to build my portfolio.',
      icon: <Rocket className="w-5 h-5 text-yellow-400" />,
      borderColor: 'border-yellow-400',
      bgColor: 'bg-yellow-400/10'
    }
  ];

  return (
    <section id="journey" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg tracking-widest uppercase">My Path</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Education & Experience</h2>
      </motion.div>

      <div className="relative border-l-2 border-white/10 pl-8 ml-4 md:ml-0 space-y-12">
        {milestones.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="relative"
          >
            {/* Timeline dot */}
            <div className={`absolute -left-[41px] top-1 p-2 bg-[#111827] border-2 ${item.borderColor} rounded-full z-10`}>
              {item.icon}
            </div>

            <div className="glass-card p-6 md:p-8 hover:border-white/20 transition-colors group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                <span className={`${item.bgColor} px-4 py-1.5 rounded-full text-sm font-bold w-fit border border-white/5`}>
                  {item.year}
                </span>
              </div>
              <h4 className="text-lg text-gray-300 mb-4 font-medium italic">{item.subtitle}</h4>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Journey;
