import { motion } from 'framer-motion';
import { Layout, Palette, Code2 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Frontend Development',
      description: 'Building responsive, performant, and accessible web applications using modern frameworks like React and Vue.',
      icon: <Layout className="w-8 h-8 text-cyan-400" />
    },
    {
      title: 'UI/UX Design',
      description: 'Crafting intuitive user interfaces and seamless user experiences with a focus on modern aesthetics.',
      icon: <Palette className="w-8 h-8 text-pink-500" />
    },
    {
      title: 'Full Stack Solutions',
      description: 'Developing end-to-end applications with robust architectures, databases, and seamless integrations.',
      icon: <Code2 className="w-8 h-8 text-yellow-400" />
    }
  ];

  return (
    <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <p className="text-cyan-400 font-medium mb-3 text-lg">&lt; Services /&gt;</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">What I Provide</h2>
        <p className="text-gray-400 text-base">Services I offer to help bring your ideas to life.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="mb-6 p-4 rounded-full bg-white/5 group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
