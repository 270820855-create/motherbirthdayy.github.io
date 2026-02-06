
import React from 'react';
import { Gift, Heart, Sparkles, Sun, Coffee } from 'lucide-react';

interface HomeProps {
  onEnterSurprise: () => void;
}

const Home: React.FC<HomeProps> = ({ onEnterSurprise }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center text-center">
      {/* 顶部装饰：属相羊的可爱展示 */}
      <div className="relative mb-12">
        <div className="w-48 h-48 bg-gradient-to-tr from-pink-200 to-rose-100 rounded-full flex items-center justify-center float-animation shadow-xl border-4 border-white">
          <span className="text-8xl">🐑</span>
        </div>
        <div className="absolute -top-4 -left-4 bg-yellow-400 text-white p-3 rounded-full animate-bounce shadow-lg">
          <Sparkles size={28} />
        </div>
        <div className="absolute -bottom-4 -right-4 bg-rose-400 text-white p-3 rounded-full animate-pulse shadow-lg">
          <Heart size={28} />
        </div>
      </div>

      {/* 标题区：充满仪式感 */}
      <h2 className="text-2xl md:text-3xl font-light text-rose-400 mb-2 tracking-[0.2em]">2025 · 生日快乐</h2>
      <h1 className="text-6xl md:text-8xl font-cursive text-pink-600 mb-8 drop-shadow-md">
        最亲爱的妈妈
      </h1>

      {/* 祝福卡片：温馨感人的文案 */}
      <div className="bg-white/60 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-pink-100 mb-12 max-w-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-pink-400"></div>
        <p className="text-xl md:text-2xl text-gray-700 leading-loose font-medium">
          “妈妈，祝您生日快乐！<br/>
          您是咱们家的<span className="text-rose-500 font-bold border-b-2 border-rose-300 mx-1 px-1">领头羊</span>，是我们的主心骨。<br/>
          这些年您为这个家操碎了心，辛苦了。<br/>
          愿您往后的日子，<br/>
          <span className="text-pink-600">少操心，多享福，</span><br/>
          每天都笑口常开，身体健健康康的。”
        </p>
      </div>

      {/* 交互按钮 */}
      <div className="flex flex-col items-center gap-4">
        <button 
          onClick={onEnterSurprise}
          className="group relative flex flex-col items-center gap-4 bg-gradient-to-br from-pink-500 via-rose-500 to-orange-400 text-white px-12 py-8 rounded-[3rem] text-2xl font-bold shadow-[0_20px_50px_rgba(244,63,94,0.3)] hover:shadow-[0_25px_60px_rgba(244,63,94,0.4)] hover:scale-105 transition-all active:scale-95"
        >
          <div className="bg-white/20 p-4 rounded-full group-hover:rotate-12 transition-transform">
            <Gift size={40} />
          </div>
          <span>点开给您的惊喜</span>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-300 rounded-full animate-ping"></div>
        </button>
        <p className="text-pink-400 text-sm animate-pulse">礼物都备好了，快请妈妈看看 ✨</p>
      </div>

      {/* 底部图标展示 */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-3xl">
        <StatusCard 
          icon={<Sun className="text-orange-400" />}
          label="身体安康"
        />
        <StatusCard 
          icon={<Heart className="text-rose-400" />}
          label="顺心如意"
        />
        <StatusCard 
          icon={<Coffee className="text-amber-600" />}
          label="清闲享福"
        />
        <StatusCard 
          icon={<Sparkles className="text-yellow-500" />}
          label="笑口常开"
        />
      </div>
    </div>
  );
};

const StatusCard = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <div className="bg-white/40 p-4 rounded-2xl flex flex-col items-center gap-2 border border-white/50 hover:bg-white/60 transition-colors">
    <div className="p-2 bg-white rounded-full shadow-sm">{icon}</div>
    <span className="text-gray-600 text-sm font-bold">{label}</span>
  </div>
);

export default Home;
