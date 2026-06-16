/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import LiveTracker from "./components/LiveTracker";
import JobLogs from "./components/JobLogs";
import ApplyPortal from "./components/ApplyPortal";
import CommunityFeed from "./components/CommunityFeed";
import WebhookSimulator from "./components/WebhookSimulator";

import { Navigation, FileSpreadsheet, UserPlus, Radio, Compass, Cpu, Mail, MapPin } from "lucide-react";

type ActiveTab = 'live-map' | 'job-logs' | 'apply-portal' | 'community' | 'api-developer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('live-map');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e7eb] flex flex-col selection:bg-amber-500 selection:text-black font-sans">
      
      {/* Blackwood Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-5">
        
        {/* Navigation Tabs Bar */}
        <div className="flex border-b border-[#262626] bg-[#0f0f0f] overflow-x-auto font-mono scrollbar-none">
          <button
            onClick={() => setActiveTab('live-map')}
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-colors shrink-0 ${
              activeTab === 'live-map'
                ? "border-b-2 border-amber-500 text-amber-500 bg-[#141414]"
                : "border-b-2 border-transparent text-gray-400 hover:text-white hover:bg-[#141414]/50"
            }`}
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Fleet Live Map</span>
          </button>

          <button
            onClick={() => setActiveTab('job-logs')}
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-colors shrink-0 ${
              activeTab === 'job-logs'
                ? "border-b-2 border-amber-500 text-amber-500 bg-[#141414]"
                : "border-b-2 border-transparent text-gray-400 hover:text-white hover:bg-[#141414]/50"
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>Job Ledger</span>
          </button>

          <button
            onClick={() => setActiveTab('apply-portal')}
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-colors shrink-0 ${
              activeTab === 'apply-portal'
                ? "border-b-2 border-amber-500 text-amber-500 bg-[#141414]"
                : "border-b-2 border-transparent text-gray-400 hover:text-white hover:bg-[#141414]/50"
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Recruitment</span>
          </button>

          <button
            onClick={() => setActiveTab('community')}
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-colors shrink-0 ${
              activeTab === 'community'
                ? "border-b-2 border-amber-500 text-amber-500 bg-[#141414]"
                : "border-b-2 border-transparent text-gray-400 hover:text-white hover:bg-[#141414]/50"
            }`}
          >
            <Radio className="h-3.5 w-3.5" />
            <span>Community Feed</span>
          </button>

          <button
            onClick={() => setActiveTab('api-developer')}
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-bold tracking-widest uppercase transition-colors shrink-0 ${
              activeTab === 'api-developer'
                ? "border-b-2 border-amber-500 text-amber-500 bg-[#141414]"
                : "border-b-2 border-transparent text-gray-400 hover:text-white hover:bg-[#141414]/50"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>Trucky API Core Sandbox</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="py-1">
          {activeTab === 'live-map' && <LiveTracker />}
          {activeTab === 'job-logs' && <JobLogs />}
          {activeTab === 'apply-portal' && <ApplyPortal />}
          {activeTab === 'community' && <CommunityFeed />}
          {activeTab === 'api-developer' && <WebhookSimulator />}
        </div>

      </main>

      {/* Footer Status Bar with High Density style */}
      <footer className="h-12 bg-[#0f0f0f] border-t border-[#262626] px-6 flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-auto">
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            <span>SERVER STATUS: OPTIMAL</span>
          </div>
          <span className="hidden sm:inline text-zinc-800">|</span>
          <div className="hidden sm:block">LATENCY: 42MS</div>
          <span className="hidden md:inline text-zinc-800">|</span>
          <div className="hidden md:block">REGION: EU-WEST</div>
          <span className="hidden lg:inline text-zinc-800">|</span>
          <div className="hidden lg:block text-zinc-600">V1.4.0</div>
        </div>
        <div className="flex gap-4 items-center">
          <a href="mailto:crowndominionenterprise@gmail.com" className="text-amber-500/80 hover:text-amber-400 transition-colors hidden sm:inline">
            CROWNDOMINIONENTERPRISE@GMAIL.COM
          </a>
          <span className="text-zinc-800 hidden sm:inline">|</span>
          <span className="text-white hover:underline cursor-default">
            TRUCKY HUB VTC ID: BLACKWOOD-LOGISICS
          </span>
        </div>
      </footer>

    </div>
  );
}
