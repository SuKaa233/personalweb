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
            src="./avatar.png" 
            alt="酥咔 Avatar" 
            size={140}
          />
          <PersonalInfo 
            name="酥咔" 
            title="Prompt专业编写 | 爱玩游戏" 
          />
          <Bio 
            description={`🎮\n下一站瓦伦丁的荒野好骑手，网游端游lol4000h，斩落阿斯加德的希腊战神，喵斯3000+级乱糊糕手，我的世界火柴盒制造专家，幸福工厂麻花制造专家，茶杯头蔬菜三兄弟扫荡专家，黑山撬棍科学家，月球表面开传送门，狂搓大头锤，VRC低手，被协议三保护的铁御，空间站大杀特杀的工程师，喜欢捡破烂的安卓机器人，2025年年度最佳游戏品鉴师，拯救伊丽莎白的老父亲，杀死劳拉克劳馥的手残，神秘海域大盗，Valheim生存大师，恶魔五月哭连段专家，保护黑贝斯的坦克手，防风草种植专家，来自进化之地的勇者...\n\n🌍\n喜欢没事出门走走。去过黑龙江、四川、吉林、辽宁、北京、天津、山东，好想去东南沿海看看。\n\n🐾\n最喜欢和小动物交朋友辽！`}
          />
          <SocialLinks />
        </div>
      </Card>
      
      <footer className="absolute bottom-4 text-[#8d7b68]/50 text-sm z-10">
        &copy; {new Date().getFullYear()} 酥咔. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
