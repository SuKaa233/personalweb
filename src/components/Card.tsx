import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        ease: "easeOut",
        type: "spring",
        bounce: 0.4
      }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 md:p-12 w-full max-w-md mx-4 transform transition-all hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] relative z-10 text-white"
    >
      {children}
    </motion.div>
  );
};

export default Card;
