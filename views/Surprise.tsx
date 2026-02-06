
import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles, X, ChevronLeft, Eye, EyeOff } from 'lucide-react';

// 烟花粒子类 - 移至顶层确保作用域清晰
class Particle {
  x: number;
  y: number;
  angle: number;
  speed: number;
  friction: number;
  gravity: number;
  hue: number;
  brightness: number;
  alpha: number;
  decay: number;
  coordinates: [number, number][];
  coordinateCount: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.angle = Math.random() * Math.PI * 2;
    // 手机端减小粒子扩散范围
    const isMobile = window.innerWidth < 768;
    this.speed = Math.random() * (isMobile ? 5 : 8) + 1;
    this.friction = 0.96;
    this.gravity = 0.6;
    this.hue = Math.random() * 360;
    this.brightness = Math.random() * 50 + 50;
    this.alpha = 1;
    this.decay = Math.random() * 0.02 + 0.015;
    this.coordinates = [];
    this.coordinateCount = 5;
    while (this.coordinateCount--) {
      this.coordinates.push([this.x, this.y]);
    }
  }

  update(particles: Particle[], index: number) {
    this.coordinates.pop();
    this.coordinates.unshift([this.x, this.y]);
    this.speed *= this.friction;
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed + this.gravity;
    this.alpha -= this.decay;

    if (this.alpha <= this.decay) {
      particles.splice(index, 1);
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1]);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`;
    ctx.stroke();
  }
}

// 烟花升空类
class Firework {
  x: number;
  y: number;
  targetY: number;
  speed: number;
  coordinates: [number, number][];
  coordinateCount: number;
  hue: number;

  constructor(width: number, height: number, startX?: number, targetY?: number) {
    const padding = 60; 
    this.x = startX || (Math.random() * (width - padding * 2) + padding);
    this.y = height;
    
    // 严格限制爆炸高度在屏幕中上部，防止手机端粒子飞出顶部或过低
    const isMobile = width < 768;
    this.targetY = targetY || (Math.random() * (height * (isMobile ? 0.35 : 0.45)) + (height * 0.2));
    
    this.speed = 2;
    this.hue = Math.random() * 360;
    this.coordinates = [];
    this.coordinateCount = 3;
    while (this.coordinateCount--) {
      this.coordinates.push([this.x, this.y]);
    }
  }

  update(fireworks: Firework[], index: number, createParticles: (x: number, y: number) => void) {
    this.coordinates.pop();
    this.coordinates.unshift([this.x, this.y]);
    this.speed *= 1.05;
    this.y -= this.speed;

    if (this.y <= this.targetY) {
      createParticles(this.x, this.targetY);
      fireworks.splice(index, 1);
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1]);
    ctx.lineTo(this.x, this.y);
    ctx.strokeStyle = `hsl(${this.hue}, 100%, 50%)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

interface SurpriseProps {
  onBack: () => void;
}

const Surprise: React.FC<SurpriseProps> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [showUI, setShowUI] = useState(true);

  // 烟花实例引用
  const fireworks = useRef<Firework[]>([]);
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const createParticles = (x: number, y: number) => {
      let count = window.innerWidth < 768 ? 30 : 60;
      while (count--) {
        particles.current.push(new Particle(x, y));
      }
    };

    const loop = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';

      let i = fireworks.current.length;
      while (i--) {
        fireworks.current[i].draw(ctx);
        fireworks.current[i].update(fireworks.current, i, createParticles);
      }

      let j = particles.current.length;
      while (j--) {
        particles.current[j].draw(ctx);
        particles.current[j].update(particles.current, j);
      }

      // 控制自动发射频率
      if (Math.random() < 0.03) {
        fireworks.current.push(new Firework(canvas.width, canvas.height));
      }

      requestAnimationFrame(loop);
    };

    const animationId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleManualFirework = (e: React.MouseEvent) => {
    const isBackground = (e.target as HTMLElement).tagName === 'CANVAS' || (e.target as HTMLElement).id === 'surprise-container';
    if (isBackground && canvasRef.current) {
      fireworks.current.push(new Firework(
        canvasRef.current.width, 
        canvasRef.current.height, 
        e.clientX, 
        e.clientY
      ));
    }
  };

  return (
    <div 
      id="surprise-container"
      className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-[40]"
      onClick={handleManualFirework}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block cursor-crosshair" />
      
      {/* 状态切换按钮组 */}
      <div className="fixed top-24 right-6 z-[70] flex flex-col gap-4">
        <button 
          onClick={() => setShowUI(!showUI)}
          className="bg-white/10 hover:bg-white/30 text-white p-3 rounded-full border border-white/20 transition-all shadow-lg backdrop-blur-md"
          title={showUI ? "全屏沉浸" : "显示祝福"}
        >
          {showUI ? <X size={24} /> : <Eye size={24} />}
        </button>
        
        {!showUI && (
          <button 
            onClick={onBack}
            className="bg-white/10 hover:bg-white/30 text-white p-3 rounded-full border border-white/20 transition-all shadow-lg backdrop-blur-md"
          >
            <ChevronLeft size={24} />
          </button>
        )}
      </div>

      {/* 核心祝福对话框 */}
      <div 
        className={`z-50 text-center transition-all duration-1000 transform ${showUI ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none translate-y-20'}`}
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="bg-stone-900/80 backdrop-blur-xl p-8 md:p-14 rounded-[3.5rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] max-w-[90vw]">
          <div className="text-5xl md:text-7xl mb-6 flex justify-center gap-4">
             <span className="animate-bounce">🎂</span>
             <span className="animate-pulse">🐑</span>
             <span className="animate-bounce" style={{animationDelay: '0.2s'}}>🎈</span>
          </div>
          
          <h2 className="text-3xl md:text-7xl font-cursive text-white mb-6 tracking-widest drop-shadow-[0_0_20px_rgba(255,192,203,0.8)]">
             祝妈妈生日快乐
          </h2>
          
          <p className="text-lg md:text-3xl text-pink-100 font-bold max-w-xl mx-auto leading-relaxed border-y border-white/10 py-6 md:py-8 mb-8">
            福星高照，长命百岁！
            <br />
            <span className="mt-4 block text-base md:text-xl opacity-90 font-normal">
              平安顺遂，万事如意。<br/>
              孩子们都长大了，您就尽管放宽心，<br/>
              每天开开心心的享清福！
            </span>
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
            <button 
              onClick={onBack}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl"
            >
              <ChevronLeft size={20} /> 返回首页
            </button>

            <div className="flex gap-4 w-full md:w-auto">
              <button 
                onClick={() => setIsAudioPlaying(!isAudioPlaying)}
                className="flex-1 md:flex-none flex items-center justify-center bg-white/10 hover:bg-white/20 text-white p-3 md:p-4 rounded-full transition-all border border-white/20"
              >
                {isAudioPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
              </button>
              
              <button 
                onClick={() => setShowUI(false)}
                className="flex-[2] md:flex-none bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <EyeOff size={18} /> 沉浸看烟花
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-2 text-white/40 text-[10px] md:text-xs">
            <Sparkles size={14} /> 点击背景可以给妈妈亲手发射烟花 🎆
          </div>
        </div>
      </div>

      {/* 吉祥物点缀 */}
      <div className="absolute bottom-10 left-6 text-4xl md:text-5xl opacity-20 select-none animate-pulse">🐑</div>
      <div className="absolute bottom-16 right-6 text-3xl md:text-4xl opacity-15 select-none animate-bounce">🐑</div>
    </div>
  );
};

export default Surprise;
