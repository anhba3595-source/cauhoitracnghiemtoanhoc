
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ConfigGuide } from './components/ConfigGuide';
import { GeminiTester } from './components/GeminiTester';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guide' | 'test'>('guide');

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Vercel Deployment & Gemini Setup
          </h1>
          <p className="text-lg text-gray-600">
            Hướng dẫn kiểm tra cấu hình và thiết lập biến môi trường cho dự án của bạn.
          </p>
        </header>

        <nav className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              activeTab === 'guide'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Hướng dẫn Cấu hình
          </button>
          <button
            onClick={() => setActiveTab('test')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              activeTab === 'test'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Kiểm tra API Key
          </button>
        </nav>

        <main className="bg-white rounded-2xl shadow-xl shadow-gray-200 overflow-hidden">
          {activeTab === 'guide' ? <ConfigGuide /> : <GeminiTester />}
        </main>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>© 2024 Gemini Deployer Guide • Build with React & Tailwind</p>
        </footer>
      </div>
    </Layout>
  );
};

export default App;
