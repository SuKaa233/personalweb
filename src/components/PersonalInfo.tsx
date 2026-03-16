import React from 'react';

interface PersonalInfoProps {
  name?: string;
  title?: string;
}

const PersonalInfo: React.FC<PersonalInfoProps> = ({ 
  name = "LINDONG", 
  title = "Passionate Puppy | Food & Travel Lover" 
}) => {
  return (
    <div className="text-center mb-6">
      <h1 className="text-4xl font-black text-[#5d544b] mb-2 tracking-tight">{name}</h1>
      <p className="text-[#8d7b68] font-medium text-lg tracking-wide uppercase text-xs opacity-90">{title}</p>
    </div>
  );
};

export default PersonalInfo;