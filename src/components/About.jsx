import { motion } from 'framer-motion';
import { MapPin, Briefcase, Code } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg">&lt; About Me /&gt;</p>
        <h2 className="text-4xl md:text-5xl font-bold">Who Am I?</h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <div className="w-48 h-48 rounded-full border-2 border-white/10 flex items-center justify-center bg-gradient-to-br from-gray-800 to-black mb-6 relative overflow-hidden group">
            <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 group-hover:scale-110 transition-transform">
              AT
            </span>
            <div className="absolute inset-0 bg-cyan-400/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <div className="flex gap-4">
            <button className="px-4 py-2 text-sm border border-white/20 rounded-full hover:bg-white/5 transition-colors">
              Download CV
            </button>
            <button className="px-4 py-2 text-sm border border-white/20 rounded-full hover:bg-white/5 transition-colors">
              Contact Me
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 space-y-6"
        >
          <p className="text-gray-300 leading-relaxed text-lg">
            Hello! I'm <span className="text-cyan-400 font-medium">Abhishek Tiwari</span>, a BTech student passionate about web development, UI/UX, and problem solving.
          </p>
          <p className="text-gray-400 leading-relaxed">
            I enjoy building responsive and highly interactive web applications using modern web technologies. My approach involves understanding user needs and translating them into robust, efficient software.
          </p>
          <p className="text-gray-400 leading-relaxed mb-8">
            Currently focused on strengthening my DSA & core Java skills alongside building real-world Fullstack projects. I believe in learning by doing.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <div className="flex items-center gap-3 text-gray-300">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              <span>BTech — Computer Science</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <MapPin className="w-5 h-5 text-pink-500" />
              <span>India</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Code className="w-5 h-5 text-yellow-400" />
              <span>Learning & Building Every Day</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
