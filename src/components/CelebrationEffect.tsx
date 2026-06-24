'use client';

import React, { useEffect, useState, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
  angle: number;
  speed: number;
  rotation: number;
  rotSpeed: number;
}

interface CelebrationEffectProps {
  active: boolean;
  type?: 'stars' | 'confetti' | 'encourage';
  duration?: number;
  onComplete?: () => void;
}

const STAR_EMOJIS = ['⭐', '🌟', '✨', '💫', '🌠'];
const CONFETTI_EMOJIS = ['🎉', '🎊', '🎈', '🎁', '💥', '🌈', '🎀'];
const ENCOURAGE_TEXTS = ['没关系，再想想~', '加油，你可以的！', '别急，慢慢来~', '已经很棒了！', '继续努力哦~'];

export function CelebrationEffect({ active, type = 'stars', duration = 1800, onComplete }: CelebrationEffectProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [showEncourage, setShowEncourage] = useState(false);
  const [encourageText, setEncourageText] = useState('没关系，再想想~');

  const createParticles = useCallback(() => {
    const emojis = type === 'stars' ? STAR_EMOJIS : CONFETTI_EMOJIS;
    const count = type === 'stars' ? 12 : 18;
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: 50,
      y: 50,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      size: 20 + Math.random() * 24,
      angle: (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5,
      speed: 2 + Math.random() * 3,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
    }));
    return newParticles;
  }, [type]);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      setShowEncourage(false);
      return;
    }

    if (type === 'encourage') {
      const idx = Math.floor(Math.random() * ENCOURAGE_TEXTS.length);
      setEncourageText(ENCOURAGE_TEXTS[idx]);
      setShowEncourage(true);
      const timer = setTimeout(() => {
        setShowEncourage(false);
        onComplete?.();
      }, duration);
      return () => clearTimeout(timer);
    }

    const newParticles = createParticles();
    setParticles(newParticles);

    const startTime = Date.now();
    let frame: number;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      if (progress >= 1) {
        setParticles([]);
        onComplete?.();
        return;
      }

      setParticles(prev =>
        prev.map(p => ({
          ...p,
          x: 50 + Math.cos(p.angle) * p.speed * progress * 25,
          y: 50 + Math.sin(p.angle) * p.speed * progress * 25 + progress * progress * 30,
          rotation: p.rotation + p.rotSpeed * progress,
          size: p.size * (1 - progress * 0.5),
        }))
      );

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [active, type, duration, onComplete, createParticles]);

  if (type === 'encourage' && showEncourage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="animate-bounce-in rounded-3xl bg-white px-10 py-8 shadow-2xl border-4 border-pink-200">
          <p className="text-2xl font-bold text-pink-400">{encourageText}</p>
          <p className="text-4xl mt-2 text-center">💪</p>
        </div>
      </div>
    );
  }

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute transition-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
            fontSize: `${p.size}px`,
            opacity: 1,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

// 鼓励提示组件（用于答题错误）
interface EncourageTipProps {
  show: boolean;
  message?: string;
}

export function EncourageTip({ show, message }: EncourageTipProps) {
  if (!show) return null;
  const text = message || '没关系，再想想~';
  return (
    <div className="animate-wiggle rounded-2xl bg-pink-50 border-2 border-pink-200 px-6 py-4 text-center">
      <p className="text-xl font-bold text-pink-400">{text}</p>
    </div>
  );
}

// 星星+1动画
interface StarPopupProps {
  show: boolean;
  count?: number;
  onComplete?: () => void;
}

export function StarPopup({ show, count = 1, onComplete }: StarPopupProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none">
      <div className="animate-star-popup text-6xl font-bold text-amber-400 drop-shadow-lg">
        +{count} ⭐
      </div>
    </div>
  );
}
