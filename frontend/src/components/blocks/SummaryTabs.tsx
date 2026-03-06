'use client';

import { useState } from 'react';

interface SummaryTabsProps {
  summaries: {
    doctor: string;
    patient: string;
    facts: string;
  };
}

export default function SummaryTabs({ summaries }: SummaryTabsProps) {
  const [activeTab, setActiveTab] = useState<'doctor' | 'patient' | 'facts'>('patient');
  
  const tabs = [
    { id: 'patient', label: '🧑‍🤝‍🧑 Patient Version', icon: '❤️' },
    { id: 'doctor', label: '👨‍⚕️ Doctor Version', icon: '📋' },
    { id: 'facts', label: '⚡ Quick Facts', icon: '🔍' }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="mt-6 p-6 bg-white rounded-lg shadow">
        <div className="prose max-w-none">
          {summaries[activeTab]}
        </div>
        <button
          onClick={() => copyToClipboard(summaries[activeTab])}
          className="mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
        >
          📋 Copy to Clipboard
        </button>
      </div>
    </div>
  );
}