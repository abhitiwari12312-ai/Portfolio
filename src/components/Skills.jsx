import { motion } from 'framer-motion';
import { Layout, Wrench, BookOpen } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Magic',
      icon: <Layout className="w-8 h-8 text-purple-400" />,
      bgColor: 'bg-purple-500/10',
      skills: [
        { name: 'HTML5', progress: 90, color: 'from-purple-400 to-purple-600' },
        { name: 'CSS3', progress: 85, color: 'from-purple-400 to-purple-600' },
        { name: 'JavaScript', progress: 80, color: 'from-purple-400 to-purple-600' },
        { name: 'React', progress: 60, color: 'from-purple-400 to-purple-600' },
        { name: 'Tailwind CSS', progress: 90, color: 'from-purple-400 to-purple-600' },
      ]
    },
    {
      title: 'Dev Tools',
      icon: <Wrench className="w-8 h-8 text-yellow-400" />,
      bgColor: 'bg-yellow-500/10',
      skills: [
        { name: 'GitHub', progress: 85, color: 'from-yellow-400 to-yellow-600' },
        { name: 'VS Code', progress: 90, color: 'from-yellow-400 to-yellow-600' },
      ]
    },
    {
      title: 'Learnings',
      icon: <BookOpen className="w-8 h-8 text-green-400" />,
      bgColor: 'bg-green-500/10',
      skills: [
        { name: 'Java', progress: 75, color: 'from-green-400 to-green-600' },
        { name: 'C++', progress: 50, color: 'from-green-400 to-green-600' },
        { name: 'DSA', progress: 65, color: 'from-green-400 to-green-600' },
      ]
    }
  ];

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg tracking-widest uppercase">Tech Stack</p>
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Skills & Tech</h2>
        <p className="text-gray-400 text-lg">Technologies I work with and am currently learning</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, catIndex) => (
          <motion.div 
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.2 }}
            className="glass-card p-8 rounded-[2.5rem] shadow-xl hover:-translate-y-2 transition-transform duration-500 w-full"
          >
            <div className="flex items-center gap-6 mb-10">
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${category.bgColor}`}>
                {category.icon}
              </div>
              <h3 className="text-3xl font-bold text-white">{category.title}</h3>
            </div>
            
            <div className="space-y-6">
              {category.skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg font-medium text-gray-200">{skill.name}</span>
                    <span className="text-sm font-bold text-gray-400">{skill.progress}%</span>
                  </div>
                  <div className="w-full bg-[#0B0D17] h-3 rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 + (index * 0.1), ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 translate-x-[-150%] animate-[shimmer_2s_infinite]" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
