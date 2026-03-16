import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: number;
}

const Avatar: React.FC<AvatarProps> = ({ 
  src = "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=A%20cute%20anime%20style%20puppy%20character%2C%20high%20quality%2C%20vibrant%20colors%2C%20profile%20picture%20style&image_size=square",
  alt = "Profile Avatar",
  size = 120 
}) => {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div className="flex justify-center mb-6 relative">
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: isZoomed ? 3 : 1, 
          opacity: 1,
          x: isZoomed ? '-50%' : 0,
          y: isZoomed ? '-50%' : 0,
          position: isZoomed ? 'fixed' : 'relative',
          top: isZoomed ? '50%' : 'auto',
          left: isZoomed ? '50%' : 'auto',
          zIndex: isZoomed ? 50 : 0
        }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20
        }}
        whileHover={{ scale: isZoomed ? 3 : 1.1 }}
        className="rounded-full overflow-hidden border-4 border-white shadow-lg cursor-pointer"
        style={{ width: size, height: size }}
        onClick={() => setIsZoomed(!isZoomed)}
      >
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover"
        />
      </motion.div>
      <AnimatePresence>
        {isZoomed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-70 z-40"
            onClick={() => setIsZoomed(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Avatar;
