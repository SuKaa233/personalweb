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
      className="bg-white/40 backdrop-blur-xl border border-white/60 rounded-[2.5rem] shadow-xl shadow-[#8d7b68]/5 p-8 md:p-16 w-full max-w-md mx-4 transform transition-all hover:shadow-2xl hover:shadow-[#8d7b68]/10 relative z-10 text-[#5d544b]"
    >
      {children}
    </motion.div>
  );
};

export default Card;
