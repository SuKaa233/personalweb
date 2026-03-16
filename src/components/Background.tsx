import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0">
      <div 
        className="absolute inset-0 bg-cover bg-center animate-pulse duration-[10s]"
        style={{ 
          backgroundImage: 'url("https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Cyberpunk%20abstract%20neon%20blue%20and%20purple%20gradients%2C%20dark%20theme%2C%20futuristic%2C%20soft%20blur%2C%204k%20wallpaper&image_size=landscape_16_9")',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-blue-900/40 backdrop-blur-[2px]"></div>
    </div>
  );
};

export default Background;