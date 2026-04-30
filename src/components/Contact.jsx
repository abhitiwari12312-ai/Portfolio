import { motion } from 'framer-motion';
import { Mail, Terminal, Globe } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg">&lt; Get In Touch /&gt;</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Contact Me</h2>
        <p className="text-gray-400 text-base">Have an opportunity or just want to say hi?</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="space-y-4">
            <a href="mailto:abhitiwari12312@gmail.com" className="flex items-center gap-4 p-4 glass-card hover:border-cyan-500/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-medium">abhitiwari12312@gmail.com</p>
              </div>
            </a>
            
            <a href="#" className="flex items-center gap-4 p-4 glass-card hover:border-pink-500/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Github</p>
                <p className="font-medium">github.com/abhishek</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/abhishek-tiwari-2a0657299/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass-card hover:border-blue-500/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-gray-400">LinkedIn</p>
                <p className="font-medium">abhishek-tiwari-2a0657299</p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <form className="glass-card p-8 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
              <input 
                type="text" 
                placeholder="Internship Opportunity" 
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                rows="4"
                placeholder="Hi Abhishek, I loved your portfolio..." 
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
              ></textarea>
            </div>
            
            <button type="submit" className="btn-primary w-full mt-2">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
