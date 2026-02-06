
import React, { useState } from 'react';
import Home from './views/Home.tsx';
import Surprise from './views/Surprise.tsx';
import { Heart } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'surprise'>('home');

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-200 rounded-full blur-3xl"></div>
      </div>

      <nav className="fixed top-0 left-0 w-full z-[60] p-4 flex justify-center gap-8 bg-white/30 backdrop-blur-md border-b border-white/20">
        <button 
          onClick={() => setCurrentPage('home')}
          className={`px-6 py-2 rounded-full transition-all ${currentPage === 'home' ? 'bg-pink-500 text-white shadow-lg' : 'hover:bg-pink-100 text-pink-600'}`}
        >
          温馨首页
        </button>
        <button 
          onClick={() => setCurrentPage('surprise')}
          className={`px-6 py-2 rounded-full flex items-center gap-2 transition-all ${currentPage === 'surprise' ? 'bg-orange-500 text-white shadow-lg' : 'hover:bg-orange-100 text-orange-600'}`}
        >
          <Heart size={18} /> 惊喜时刻
        </button>
      </nav>

      <main className="pt-20 min-h-screen">
        {currentPage === 'home' ? (
          <Home onEnterSurprise={() => setCurrentPage('surprise')} />
        ) : (
          <Surprise onBack={() => setCurrentPage('home')} />
        )}
      </main>

      <footer className="fixed bottom-4 right-4 text-pink-400 text-sm italic font-light z-50">
        Made with Love for Mom ❤️
      </footer>
    </div>
  );
};

export default App;
