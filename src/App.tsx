import React from 'react';
import Card from './components/Card';
import Avatar from './components/Avatar';
import PersonalInfo from './components/PersonalInfo';
import Bio from './components/Bio';
import SocialLinks from './components/SocialLinks';
import Background from './components/Background';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <Background />
      <Card>
        <div className="flex flex-col items-center">
          <Avatar 
            src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=A%20cute%20anime%20style%20puppy%20character%2C%20high%20quality%2C%20vibrant%20colors%2C%20profile%20picture%20style&image_size=square" 
            alt="LINDONG Avatar" 
            size={140}
          />
          <PersonalInfo 
            name="LINDONG" 
            title="Passionate Puppy | Food & Travel Lover" 
          />
          <Bio 
            description="LINDONG, a puppy passionate about food and travel. Exploring the world one paw at a time. Always looking for the next adventure and the best treats! Catch me on VRChat or follow my daily updates."
          />
          <SocialLinks />
        </div>
      </Card>
      
      <footer className="absolute bottom-4 text-gray-400 text-sm z-10 opacity-70">
        &copy; {new Date().getFullYear()} LINDONG. All rights reserved.
      </footer>
    </div>
  );
}

export default App;