/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Truck, Users, Globe, ExternalLink, Flame, ShieldCheck, Mail, Youtube, Disc } from "lucide-react";

interface VtcStats {
  totalLogs: number;
  totalKm: number;
  totalTons: number;
  totalIncome: number;
  avgDamage: number;
  topCargo: string;
  activeDriversCount: number;
}

export default function Header() {
  const [stats, setStats] = useState<VtcStats | null>(null);

  useEffect(() => {
    fetchStats();
    // Poll stats occasionally
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Failed to load header stats:", err);
    }
  };

  return (
    <header className="relative w-full border-b border-[#262626] bg-[#0f0f0f]">
      {/* Top Bar Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500" />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Logo & VTC Info */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-amber-500 rounded flex items-center justify-center font-bold text-black italic text-2xl shadow-inner shrink-0">
              B
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-white uppercase font-sans">
                  Blackwood <span className="text-amber-500">Logistics</span>
                </h1>
                <span className="inline-flex items-center gap-1 rounded bg-[#262626] px-2 py-0.5 text-[10px] font-bold text-amber-500 border border-amber-500/20 uppercase font-mono">
                  EST. 2026
                </span>
              </div>
              <p className="text-[11px] text-gray-500 uppercase tracking-widest mt-1 font-mono">
                Virtual Trucking Operations • ETS2 Telemetry Powered
              </p>
            </div>
          </div>

          {/* Social and Hub Links */}
          <div className="flex flex-wrap gap-2">
            <a
              href="https://hub.truckyapp.com/vtc/blackwood-logisics"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-[#1d1d1d] hover:border-[#333] transition-colors"
            >
              <Globe className="h-3.5 w-3.5 text-zinc-400" />
              <span>Trucky VTC Page</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>

            <a
              href="https://hub.truckyapp.com/vtc/blackwood-logisics/apply"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-500 hover:bg-amber-500/20 transition-colors"
            >
              <Users className="h-3.5 w-3.5 text-amber-500" />
              <span>VTC Hub Recruitment</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>

            <a
              href="https://discord.gg/WT2em2QGSE"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-[#1d1d1d] transition-colors"
            >
              <Disc className="h-3.5 w-3.5 text-indigo-400" />
              <span>Discord</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </div>

        {/* Dashboard Stat Ribbon - Structured as high-density flat cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          <div className="bg-[#141414] border border-[#262626] p-4 text-left">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Active Shipments</p>
            <p className="text-2xl font-bold font-mono text-amber-500 mt-1 flex items-center gap-1.5">
              {stats?.activeDriversCount !== undefined ? stats.activeDriversCount : "..."} 
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block animate-pulse"></span>
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-4 text-left">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Total Voyages</p>
            <p className="text-2xl font-bold font-mono text-white mt-1">
              {stats?.totalLogs !== undefined ? stats.totalLogs : "..."}
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-4 text-left">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Distance Logged</p>
            <p className="text-2xl font-bold font-mono text-white mt-1">
              {stats?.totalKm !== undefined ? stats.totalKm.toLocaleString() : "..."} <span className="text-[11px] text-gray-500 font-normal">KM</span>
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-4 text-left">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Cargo Weight</p>
            <p className="text-2xl font-bold font-mono text-white mt-1">
              {stats?.totalTons !== undefined ? stats.totalTons.toLocaleString() : "..."} <span className="text-[11px] text-gray-500 font-normal">TONS</span>
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-4 text-left">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Fleet Earnings</p>
            <p className="text-2xl font-bold font-mono text-green-500 mt-1">
              €{stats?.totalIncome !== undefined ? stats.totalIncome.toLocaleString() : "..."}
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-4 text-left flex flex-col justify-center">
            <p className="text-[10px] text-gray-600 uppercase tracking-wider font-mono leading-none mb-1">TRUCKY STATUS</p>
            <div className="text-[9px] font-bold font-mono text-emerald-400 flex items-center gap-1.5 tracking-tighter">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-500 fill-amber-500/10" /> TRUCKY CONNECTED
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
