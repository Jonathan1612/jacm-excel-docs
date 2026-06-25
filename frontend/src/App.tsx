import React from 'react';
import { Settings, Database, Zap } from 'lucide-react';
import { Dashboard } from '@pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="text-blue-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-900">JACM Excel Processor</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Analyze & Process Your Excel Files
          </h2>
          <p className="text-gray-600 flex items-center gap-2">
            <Zap size={18} className="text-yellow-500" />
            Upload files, detect relationships, and generate insights
          </p>
        </div>
        <Dashboard />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 mt-12">
        <div className="container py-8">
          <p className="text-center">
            © 2024 JACM Excel Processor. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
