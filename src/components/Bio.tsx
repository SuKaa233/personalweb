import React from 'react';

interface BioProps {
  description?: string;
}

const Bio: React.FC<BioProps> = ({ 
  description = "A puppy passionate about food and travel. Exploring the world one paw at a time. Always looking for the next adventure and the best treats!" 
}) => {
  return (
    <div className="text-center mb-8 px-2 max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#8d7b68]/20 scrollbar-track-transparent pr-2">
      <p className="text-[#8d7b68] leading-relaxed font-normal text-sm md:text-base max-w-sm mx-auto text-justify whitespace-pre-line">
        {description}
      </p>
    </div>
  );
};

export default Bio;