import React from 'react';
import { Twitter, Instagram, Gamepad2, Mail, Globe } from 'lucide-react';

interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}

const SocialLinks: React.FC = () => {
  const links: SocialLink[] = [
    { platform: 'Twitter', url: '#', icon: <Twitter size={24} /> },
    { platform: 'Instagram', url: '#', icon: <Instagram size={24} /> },
    { platform: 'VRChat', url: '#', icon: <Gamepad2 size={24} /> },
    { platform: 'Email', url: 'mailto:contact@example.com', icon: <Mail size={24} /> },
    { platform: 'Website', url: '#', icon: <Globe size={24} /> },
  ];

  return (
    <div className="flex justify-center gap-4 flex-wrap">
      {links.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-white hover:bg-white/20 hover:text-white transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-blue-500/20"
          title={link.platform}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;