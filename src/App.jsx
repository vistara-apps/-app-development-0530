import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import MemeAlertFeed from './components/MemeAlertFeed';
import CommunityTab from './components/CommunityTab';
import ProfileTab from './components/ProfileTab';
import NotificationBanner from './components/NotificationBanner';
import { MemeProvider } from './contexts/MemeContext';
import { PaymentProvider } from './contexts/PaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('alerts');
  const [notifications, setNotifications] = useState([]);
  const { isConnected } = useAccount();

  // Simulate power hour notification
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour === 9) { // 9 AM EST equivalent
      setNotifications([{
        id: 'power-hour',
        type: 'ritual',
        message: '☀️ POWER HOUR: Top 3 memes today + exclusive scout insights. Ready to launch?',
        timestamp: Date.now()
      }]);
    }
  }, []);

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-primary">🚀 MemeRocket</h1>
            <p className="text-lg text-text-muted">Launch memecoins before they're mainstream</p>
          </div>
          <div className="p-6 bg-surface rounded-lg border border-border">
            <p className="text-text-muted mb-4">Connect your wallet to start discovering viral meme trends</p>
            <ConnectButton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <MemeProvider>
      <PaymentProvider>
        <div className="min-h-screen bg-bg">
          <Header />
          
          {notifications.map(notification => (
            <NotificationBanner
              key={notification.id}
              notification={notification}
              onDismiss={() => setNotifications(prev => 
                prev.filter(n => n.id !== notification.id)
              )}
            />
          ))}

          <main className="max-w-6xl mx-auto px-4 md:px-6 pt-20 pb-24">
            {activeTab === 'alerts' && <MemeAlertFeed />}
            {activeTab === 'community' && <CommunityTab />}
            {activeTab === 'profile' && <ProfileTab />}
          </main>

          {/* Bottom Navigation */}
          <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex items-center justify-around py-3">
                {[
                  { id: 'alerts', label: 'Alerts', icon: '🚨' },
                  { id: 'community', label: 'Community', icon: '👥' },
                  { id: 'profile', label: 'Profile', icon: '⭐' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'text-primary bg-primary/10'
                        : 'text-text-muted hover:text-text'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="text-xs font-medium">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </PaymentProvider>
    </MemeProvider>
  );
}

export default App;