'use client';

import React, { useState, useCallback } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { BottomNav, type TabId } from '@/components/BottomNav';
import { HomePage } from '@/components/home/HomePage';
import { ChinesePage } from '@/components/chinese/ChinesePage';
import { MathPage } from '@/components/math/MathPage';
import { ProfilePage } from '@/components/profile/ProfilePage';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabId>('home');

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
  }, []);

  return (
    <div className="min-h-screen pb-safe relative">
      {/* 半透明遮罩层，让背景图可见但内容可读 */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm" />
      <div className="relative z-10 max-w-3xl mx-auto">
        {activeTab === 'home' && <HomePage onNavigate={handleTabChange} />}
        {activeTab === 'chinese' && <ChinesePage />}
        {activeTab === 'math' && <MathPage />}
        {activeTab === 'profile' && <ProfilePage />}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
