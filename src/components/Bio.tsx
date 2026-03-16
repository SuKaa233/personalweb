import React from 'react';

interface BioProps {
  description?: string;
}

const Bio: React.FC<BioProps> = ({ 
  description = "A puppy passionate about food and travel. Exploring the world one paw at a time. Always looking for the next adventure and the best treats!" 
}) => {
  return (
    <div className="text-center mb-8 px-2">
      <p className="text-gray-200/90 leading-relaxed font-light text-base max-w-sm mx-auto">
        {description}
      </p>
    </div>
  );
};

export default Bio;