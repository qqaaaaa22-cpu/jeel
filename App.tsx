
import React, { useState } from 'react';
import BrandGenerator from './components/BrandGenerator';
import ChatBot from './components/ChatBot';
import { BrandIcon, ChatIcon } from './components/icons';

type Tab = 'generator' | 'chatbot';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('generator');

  const renderContent = () => {
    switch (activeTab) {
      case 'generator':
        return <BrandGenerator />;
      case 'chatbot':
        return <ChatBot />;
      default:
        return null;
    }
  };

  const TabButton: React.FC<{
    tabName: Tab;
    label: string;
    children: React.ReactNode;
  }> = ({ tabName, label, children }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
        activeTab === tabName
          ? 'bg-indigo-600 text-white'
          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {children}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-white tracking-tight">Brand Bible AI</h1>
            <nav className="flex items-center space-x-2 bg-gray-800 p-1 rounded-lg">
              <TabButton tabName="generator" label="Generator">
                <BrandIcon className="w-5 h-5" />
              </TabButton>
              <TabButton tabName="chatbot" label="Chat Assistant">
                <ChatIcon className="w-5 h-5" />
              </TabButton>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Powered by Gemini. Built for creativity.</p>
      </footer>
    </div>
  );
};

export default App;
