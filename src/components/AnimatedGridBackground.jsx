// A highly performant, pure CSS animated grid background.
// It creates a futuristic, glowing grid pattern that slowly moves, 
// looking very unique while causing zero React re-render lag.

const AnimatedGridBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* The base grid pattern */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
          maskImage: 'linear-gradient(to bottom, transparent, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
        }}
      />

      {/* Animated glowing orbs that float behind the grid */}
      <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] bg-cyan-500/10 rounded-full blur-[100px] animate-[pulse_8s_ease-in-out_infinite_alternate]" />
      <div className="absolute bottom-[20%] right-[20%] w-[40vw] h-[40vw] bg-purple-500/10 rounded-full blur-[100px] animate-[pulse_10s_ease-in-out_infinite_alternate_reverse]" />
    </div>
  );
};

export default AnimatedGridBackground;
