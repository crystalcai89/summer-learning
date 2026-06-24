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
    <div className="min-h-screen bg-background pb-safe">
      <div className="max-w-3xl mx-auto">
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
