import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const kaomojis = [
  '(・∀・)', '(｡･ω･｡)', '(>_<)', '(*^ω^*)', '(¬_¬)',
  '(o_o)', '(^_−)☆', '(T_T)', '(≥o≤)', '(UwU)',
  '(OwO)', '(✿◠‿◠)', '(◕‿◕)', '(ﾟДﾟ)', '(=\'X\'=)',
  '(≧∇≦)/', '(´・ω・`)', '(;´༎ຶД༎ຶ`)', '(mu_mu)', '(o^^o)',
  '(◡‿◡✿)', '(◕ᴥ◕)', '(VG_VG)', '(¬‿¬)', '(;¬_¬)',
  '(╯°□°）╯', '(wu_uw)', '(*_*)', '(^_-)', '(x_x)'
];

interface Particle {
  id: number;
  x: number;     // random horizontal position (0-100%)
  yStart: number; // start position
  duration: number; // speed
  delay: number;
  kaomoji: string;
  size: number;
  opacity: number;
}

const Background: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate random particles
    // Density: Higher density (e.g., 35 items on screen)
    const particleCount = 35; 
    
    const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, 
      yStart: 110, // Start slightly below screen
      duration: Math.random() * 20 + 15, // 15-35s duration (Moderate to slow speed)
      delay: Math.random() * -30, // Negative delay to ensure screen is populated initially
      kaomoji: kaomojis[Math.floor(Math.random() * kaomojis.length)],
      size: Math.random() * 1.2 + 1, // 1rem - 2.2rem (Moderate size)
      opacity: Math.random() * 0.4 + 0.15 // 0.15 - 0.55 opacity (Darker/more visible)
    }));
    
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-[#fdfbf7] overflow-hidden">
      {/* Warm milky white gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fdfbf7] via-[#f5f0e6] to-[#ebe5da]" />
      
      {/* Noise texture overlay for better aesthetic */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-[#5d4037] font-mono whitespace-nowrap select-none pointer-events-none"
          initial={{ y: '110vh' }}
          animate={{ y: '-20vh' }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: particle.delay
          }}
          style={{
            left: `${particle.x}vw`,
            fontSize: `${particle.size}rem`,
            opacity: particle.opacity,
            textShadow: '0 0 4px rgba(93, 64, 55, 0.2)'
          }}
        >
          {particle.kaomoji}
        </motion.div>
      ))}
    </div>
  );
};

export default Background;
