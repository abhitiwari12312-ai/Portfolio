import { motion } from 'framer-motion';

const Navbar = () => {
  const links = ['Home', 'About', 'Skills', 'Journey', 'Projects', 'Services', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full top-0 z-50 glass-nav py-4"
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center">
          <span className="text-white mr-1">&lt;AT</span> /&gt;
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="hover:text-cyan-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
