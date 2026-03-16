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
      <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white mb-2 tracking-tight drop-shadow-sm">{name}</h1>
      <p className="text-blue-200 font-medium text-lg tracking-wide uppercase text-xs opacity-90">{title}</p>
    </div>
  );
};

export default PersonalInfo;