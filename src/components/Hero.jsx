import { motion } from 'framer-motion';
import { Terminal, Code, Database } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  const fullCode = `const developer = {
  name: 'Abhishek Tiwari',
  role: 'Full Stack Developer',
  skills: ['React', 'JavaScript', 'Tailwind CSS'],
  passion: 'Building awesome web apps',
  solveProblems: true,
  collaborate: function() {
    return "Let's build something great!";
  }
};

// Initialize
developer.collaborate();`;

  const [code, setCode] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  
  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setCode(fullCode.slice(0, i));
      i++;
      if (i > fullCode.length) {
        clearInterval(intervalId);
        setTimeout(() => { 
          i = 0; 
          setCode(''); 
          // Optional: restart typing after a pause. Here we just loop it by restarting the interval logic.
          // To keep it simple, let's just make it restart by calling a function.
        }, 3000); 
      }
    }, 50);
    return () => clearInterval(intervalId);
  }, []);

  // Simpler looping logic
  useEffect(() => {
    let i = 0;
    let typing = true;
    
    const typeInterval = setInterval(() => {
      if (typing) {
        setCode(fullCode.slice(0, i));
        i++;
        if (i > fullCode.length + 20) { // wait a bit at the end
          typing = false;
        }
      } else {
        setCode(fullCode.slice(0, i));
        i--;
        if (i === 0) {
          typing = true;
        }
      }
    }, 40);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible(v => !v);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section id="home" className="pt-32 pb-16 flex flex-col items-center justify-center text-left px-4 relative min-h-[90vh]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-pink-500/10 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px]"
        />
      </div>
      
      {/* Floating Icons */}
      <motion.div 
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-[10%] hidden md:flex items-center justify-center w-16 h-16 rounded-2xl glass-card text-cyan-400 opacity-30"
      >
        <Code className="w-8 h-8" />
      </motion.div>
      <motion.div 
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-60 left-[10%] hidden md:flex items-center justify-center w-16 h-16 rounded-2xl glass-card text-pink-500 opacity-30"
      >
        <Database className="w-8 h-8" />
      </motion.div>
      <motion.div 
        animate={{ y: [-15, 15, -15], rotate: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-60 right-[10%] hidden lg:flex items-center justify-center w-12 h-12 rounded-xl glass-card text-purple-400 opacity-30"
      >
        <Terminal className="w-6 h-6" />
      </motion.div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10 mb-20">
        
        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start text-left"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-cyan-500/30 text-cyan-400 font-medium tracking-widest text-xs sm:text-sm mb-8 uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            A DEVOTED FULL STACK DEVELOPER
          </motion.div>
          
          <div className="relative mb-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-2 relative z-10 tracking-tight">
              Abhishek
            </h1>
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 relative z-10 tracking-tight pb-2">
              Tiwari
            </h1>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
          >
            I craft sleek, responsive, and user-centric web experiences. Passionate about transforming complex problems into elegant, interactive digital solutions.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-6"
          >
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:-translate-y-1 transition-all duration-300">
              View Projects
            </button>
            <button className="px-8 py-4 rounded-full border-2 border-white/10 text-white font-bold text-lg hover:bg-white/5 hover:border-white/20 transition-all duration-300">
              Contact Me
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side: Animated Code Block */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full relative group perspective-1000"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative glass-card rounded-2xl overflow-hidden border border-white/10 bg-[#0A0C10] shadow-2xl transform transition-transform duration-500 hover:rotate-y-2 hover:rotate-x-2">
            {/* Window Header */}
            <div className="flex items-center px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="flex-1 text-center text-xs font-mono text-gray-500">
                developer.js
              </div>
            </div>
            {/* Code Content */}
            <div className="p-6 font-mono text-sm md:text-base text-gray-300 h-[300px] md:h-[350px] overflow-hidden">
              <pre className="whitespace-pre-wrap">
                <code>
                  {/* Basic syntax highlighting simulation */}
                  {code.split('\\n').map((line, i) => (
                    <div key={i} className="leading-loose">
                      <span className="text-gray-600 mr-4 select-none">{i + 1}</span>
                      {line}
                      {i === code.split('\\n').length - 1 && (
                        <span className={`inline-block w-2 h-5 ml-1 align-middle bg-cyan-400 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}></span>
                      )}
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Stats Card */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="glass-card w-full max-w-3xl grid grid-cols-2 divide-x divide-white/10 p-6 md:p-8 relative z-10 overflow-hidden group mx-auto"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-pink-500/5 group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
        <div className="flex flex-col items-center justify-center relative z-10 hover:scale-105 transition-transform">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">8+</h3>
          <p className="text-gray-400 text-xs md:text-sm uppercase tracking-wider text-center">Months<br className="md:hidden"/> Experience</p>
        </div>
        <div className="flex flex-col items-center justify-center relative z-10 hover:scale-105 transition-transform">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">7</h3>
          <p className="text-gray-400 text-xs md:text-sm uppercase tracking-wider text-center">Projects<br className="md:hidden"/> Completed</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
