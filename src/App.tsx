import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Header } from './components/Header';
import { AlertFeed } from './components/AlertFeed';
import { CommunityTab } from './components/CommunityTab';
import { ProfileTab } from './components/ProfileTab';
import { PlaybookSheet } from './components/PlaybookSheet';
import { NotificationBanner } from './components/NotificationBanner';
import { useApp } from './hooks/useApp';

type Tab = 'alerts' | 'community' | 'profile';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('alerts');
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showPlaybook, setShowPlaybook] = useState(false);
  const { 
    alerts, 
    notifications, 
    userStats, 
    purchasePlaybook, 
    voteOnMeme, 
    dismissNotification 
  } = useApp();

  const handleAlertSelect = (alert: any) => {
    setSelectedAlert(alert);
    setShowPlaybook(true);
  };

  const handlePurchasePlaybook = async (alertId: string) => {
    try {
      await purchasePlaybook(alertId);
      // Playbook will be shown after successful purchase
    } catch (error) {
      console.error('Failed to purchase playbook:', error);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Notifications */}
      {notifications.map((notification) => (
        <NotificationBanner
          key={notification.id}
          notification={notification}
          onDismiss={() => dismissNotification(notification.id)}
        />
      ))}

      {/* Header */}
      <Header userStats={userStats} />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-bg/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex space-x-8">
            {(['alerts', 'community', 'profile'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'alerts' && (
          <AlertFeed
            alerts={alerts}
            onAlertSelect={handleAlertSelect}
            onPurchasePlaybook={handlePurchasePlaybook}
          />
        )}
        {activeTab === 'community' && (
          <CommunityTab
            alerts={alerts}
            onVote={voteOnMeme}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileTab userStats={userStats} />
        )}
      </main>

      {/* Playbook Sheet */}
      {showPlaybook && selectedAlert && (
        <PlaybookSheet
          alert={selectedAlert}
          onClose={() => setShowPlaybook(false)}
        />
      )}
    </div>
  );
}

export default App;