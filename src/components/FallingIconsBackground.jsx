import { motion } from 'framer-motion';
import { Terminal, Database, Cpu, Globe, Layers, Monitor, Smartphone, Wifi, Code } from 'lucide-react';
import { useEffect, useState } from 'react';

const icons = [Terminal, Database, Cpu, Globe, Layers, Monitor, Smartphone, Wifi, Code];

const FallingIconsBackground = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Generate an array of objects to map over, to keep consistent elements
  const elements = Array.from({ length: 15 }).map((_, i) => {
    const Icon = icons[i % icons.length];
    // Randomize initial positions and animations
    const randomX = Math.floor(Math.random() * 100);
    const randomDuration = 15 + Math.floor(Math.random() * 20); // 15 to 35 seconds
    const randomDelay = Math.floor(Math.random() * 15);
    const randomSize = 24 + Math.floor(Math.random() * 24); // 24px to 48px
    const randomOpacity = 0.05 + (Math.random() * 0.1); // 0.05 to 0.15

    return {
      id: i,
      Icon,
      randomX,
      randomDuration,
      randomDelay,
      randomSize,
      randomOpacity
    };
  });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          initial={{ y: -100, x: `${el.randomX}vw`, rotate: 0, opacity: el.randomOpacity }}
          animate={{
            y: ['-5vh', '105vh'],
            rotate: [0, 360]
          }}
          transition={{
            duration: el.randomDuration,
            repeat: Infinity,
            delay: el.randomDelay,
            ease: "linear"
          }}
          className="absolute text-cyan-500/20"
        >
          <el.Icon style={{ width: el.randomSize, height: el.randomSize }} />
        </motion.div>
      ))}
    </div>
  );
};

export default FallingIconsBackground;
