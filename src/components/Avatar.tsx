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
    <div className="flex justify-center mb-6 relative z-50">
      {/* 
        占位容器：确保头像变成 fixed 定位飞出去时，
        原本的位置依然被占据，防止下方内容塌陷跳动
      */}
      <div style={{ width: size, height: size }} />

      {/* 
        实际的头像组件：
        使用 layout 属性让 Framer Motion 自动处理
        从 relative (卡片内) 到 fixed (全屏居中) 的布局动画
      */}
      <motion.div
        layout
        onClick={() => setIsZoomed(!isZoomed)}
        className={`rounded-full overflow-hidden border-4 border-white shadow-lg cursor-pointer bg-gray-200 ${
          isZoomed ? 'fixed inset-0 m-auto z-50' : 'absolute top-0'
        }`}
        style={{
          width: isZoomed ? 300 : size,
          height: isZoomed ? 300 : size,
        }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 30 
        }}
        whileHover={{ scale: isZoomed ? 1 : 1.05 }}
      >
        <motion.img 
          layout
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover" 
        />
      </motion.div>

      {/* 背景遮罩层 */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setIsZoomed(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Avatar;
