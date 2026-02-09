
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import Learn from './components/Learn';
import Practice from './components/Practice';
import Chat from './components/Chat';
import Profile from './components/Profile';
import { AppTab, UserProfile } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('meo_toan_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Sen',
      avatar: 'https://picsum.photos/seed/cat/200',
      exp: 0,
      level: 1
    };
  });

  useEffect(() => {
    localStorage.setItem('meo_toan_profile', JSON.stringify(profile));
  }, [profile]);

  const handleExpGain = (amount: number) => {
    setProfile(prev => {
      const newExp = prev.exp + amount;
      const expToNext = prev.level * 100;
      if (newExp >= expToNext) {
        return {
          ...prev,
          exp: newExp - expToNext,
          level: prev.level + 1
        };
      }
      return { ...prev, exp: newExp };
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return <Home userName={profile.name} onNavigate={setActiveTab} />;
      case AppTab.LEARN:
        return <Learn />;
      case AppTab.PRACTICE:
        return <Practice onExpGain={handleExpGain} />;
      case AppTab.CHAT:
        return <Chat />;
      case AppTab.PROFILE:
        return <Profile profile={profile} setProfile={setProfile} />;
      default:
        return <Home userName={profile.name} onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
