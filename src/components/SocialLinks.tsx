import React from 'react';
import { Gamepad2, Mail } from 'lucide-react';
import { SiSteam, SiDiscord } from 'react-icons/si';

interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}

const SocialLinks: React.FC = () => {
  const links: SocialLink[] = [
    { platform: 'Email', url: 'mailto:2579362548@qq.com', icon: <Mail size={24} /> },
    { platform: 'VRChat', url: 'https://vrchat.com/home/user/usr_38baad9b-4f86-47fd-bc77-85d962860a37', icon: <Gamepad2 size={24} /> },
    { platform: 'Steam', url: 'https://steamcommunity.com/profiles/76561198821453204', icon: <SiSteam size={24} /> },
    { platform: 'Discord', url: 'https://discordapp.com/users/1186930504352682086', icon: <SiDiscord size={24} /> },
  ];

  return (
    <div className="flex justify-center gap-6 flex-wrap mt-8">
      {links.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative p-4 bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl text-[#8d7b68] transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-sm hover:shadow-xl hover:shadow-[#8d7b68]/20 overflow-hidden"
          title={link.platform}
        >
          <div className="relative z-10 group-hover:text-white transition-colors duration-300">
            {link.icon}
          </div>
          <div className="absolute inset-0 bg-[#8d7b68] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
