'use client';

import React from 'react';

export type TabId = 'home' | 'chinese' | 'math' | 'profile';

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; emoji: string }[] = [
  { id: 'home', label: '首页', emoji: '🏠' },
  { id: 'chinese', label: '语文', emoji: '📖' },
  { id: 'math', label: '数学', emoji: '🔢' },
  { id: 'profile', label: '我的', emoji: '🏆' },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t-2 border-amber-100 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-around max-w-2xl mx-auto h-20 px-2">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex flex-col items-center justify-center gap-1 px-5 py-2 rounded-2xl
                transition-all duration-200 min-w-[72px] min-h-[64px]
                active:scale-95 select-none
                ${isActive
                  ? 'bg-sky-50 text-sky-500 scale-105'
                  : 'text-gray-400 hover:text-gray-500 hover:bg-gray-50'
                }
              `}
            >
              <span className={`text-2xl transition-transform duration-200 ${isActive ? 'scale-125' : ''}`}>
                {tab.emoji}
              </span>
              <span className={`text-sm font-bold ${isActive ? 'text-sky-500' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
      {/* Safe area for iPad home indicator */}
      <div className="h-[env(safe-area-inset-bottom,8px)]" />
    </nav>
  );
}
