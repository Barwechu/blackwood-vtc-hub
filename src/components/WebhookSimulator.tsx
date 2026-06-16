/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Hammer, Disc, Key, Terminal, Code, Cpu, ShieldCheck, Heart, Info, Play, Check } from "lucide-react";

export default function WebhookSimulator() {
  const [discordWebhook, setDiscordWebhook] = useState("");
  const [truckyKey, setTruckyKey] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  
  // Webhook trigger values
  const [selectedEvent, setSelectedEvent] = useState<"job.started" | "job.delivered">("job.delivered");
  const [selectedDriver, setSelectedDriver] = useState("CrownDominion");
  const [cargoName, setCargoName] = useState("Excavator Heavy");
  const [cities, setCities] = useState({ from: "Calais", to: "Dover" });
  const [customPayload, setCustomPayload] = useState("");
  const [simResults, setSimResults] = useState<string | null>(null);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const res = await fetch("/api/config");
      if (res.ok) {
        const data = await res.json();
        // Since we only query whether they are set, we don't display raw webhook URLs to the client to avoid leakages
      }
    } catch (err) {
      console.error("Failed to load configs:", err);
    }
  };

  // Save Config action
  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          webhookUrl: discordWebhook,
          truckyKey: truckyKey
        })
      });

      if (res.ok) {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 4500);
      }
    } catch (err) {
      console.error("Failed to update credentials:", err);
    }
  };

  // Generate payload representation
  const getConstructedPayload = () => {
    const steamId = selectedDriver === "CrownDominion" ? "76561198000000001" : selectedDriver === "Blackwood_Ghost" ? "76561198000000002" : "76561198000000003";
    
    if (selectedEvent === "job.started") {
      return {
        event: "job.started",
        data: {
          jobId: Math.floor(Math.random() * 100000),
          driver: {
            username: selectedDriver,
            steamId: steamId
          },
          sourceCity: cities.from,
          targetCity: cities.to,
          cargoName: cargoName,
          truckName: "Volvo FH16 Globetrotter"
        }
      };
    } else {
      return {
        event: "job.delivered",
        data: {
          jobId: Math.floor(Math.random() * 100000),
          driver: {
            username: selectedDriver,
            steamId: steamId
          },
          sourceCity: cities.from,
          targetCity: cities.to,
          cargoName: cargoName,
          cargoWeight: 22.4,
          income: 4500,
          truckDamage: 0,
          distanceDriven: 350,
          truckName: "Scania S730 V8 Highline"
        }
      };
    }
  };

  // Submit trigger to local Express webhook receiver
  const handleTriggerSimulate = async () => {
    const payload = getConstructedPayload();
    try {
      const res = await fetch("/api/trucky/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        setSimResults(`HTTP 200 OK\nPayload Accepted by server!\nMessage: ${data.message}`);
        // Notify user about updating parent component state indirectly
        window.location.reload(); // Quick refresh to update logs of all panels instantly
      } else {
        setSimResults(`HTTP ${res.status} Error`);
      }
    } catch (err: any) {
      setSimResults(`Transmit error: ${err.message || err}`);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 text-gray-300">
      
      {/* VTC Developer Configuration Credentials */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-none border border-[#262626] bg-[#141414] p-5 space-y-4">
        <div>
          <div className="border-b border-[#262626] pb-4 mb-3 flex items-center gap-3">
            <div className="rounded-none bg-amber-500/10 p-2 border border-amber-500/20">
              <Key className="h-4 w-4 text-amber-500" />
            </div>
            <div className="text-left">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
                Trucky API & Webhook Core
              </h2>
              <p className="text-[11px] text-gray-500 font-mono mt-1">
                Configure key tokens to bridge secure VTC communications.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveConfig} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[9px] uppercase font-mono text-gray-500 font-bold">
                  Discord Core Webhook URL
                </label>
                <span className="text-[9px] text-gray-600 font-mono font-bold">Kept secure on server</span>
              </div>
              <input
                type="password"
                value={discordWebhook}
                onChange={(e) => setDiscordWebhook(e.target.value)}
                placeholder="https://discord.com/api/webhooks/..."
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[9px] uppercase font-mono text-gray-500 font-bold">
                  Trucky VTC API Token
                </label>
                <span className="text-[9px] text-gray-600 font-mono font-bold">Header x-api-key</span>
              </div>
              <input
                type="password"
                value={truckyKey}
                onChange={(e) => setTruckyKey(e.target.value)}
                placeholder="v3_token_trucky_key_..."
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            {isSaved && (
              <div className="rounded-none bg-green-500/5 border border-green-500/20 p-3 text-green-400 text-[10px] uppercase font-mono tracking-widest flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5" /> Parameters Synchronized Legibly!
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-none bg-[#1d1d1d] border border-[#262626] hover:bg-[#2a2a2a] text-gray-300 font-bold font-mono py-2 text-xs transition-colors uppercase tracking-widest"
            >
              Update Fleet Secrets
            </button>
          </form>
        </div>

        <div className="bg-[#0f0f0f] rounded-none p-3.5 border border-[#262626] text-[11px] text-gray-400 space-y-1.5 leading-relaxed text-left">
          <div className="font-bold text-gray-300 uppercase tracking-widest font-mono text-[9px] flex items-center gap-1">
            <Info className="h-4 w-4 text-amber-500" /> Webhook Integrations
          </div>
          <p className="font-mono text-[10px]">
            When an operator uses Trucky in-game, delivery dispatches transmit telemetry logs straight to our Express webhook at <code className="text-white bg-[#1a1a1a] border border-[#2c2c2c] px-1 py-0.5 font-mono">/api/trucky/webhook</code>.
          </p>
        </div>
      </div>

      {/* Webhook Interactive JSON Generator */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-none border border-[#262626] bg-[#141414] p-5 space-y-4">
        <div>
          <div className="border-b border-[#262626] pb-4 mb-3 flex items-center gap-2">
            <Terminal className="h-4 w-4 text-amber-500" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
              Live Webhook Sandbox Simulator
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 pb-3">
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1 font-bold">Select Event Type</label>
              <select
                value={selectedEvent}
                onChange={(e) => setSelectedEvent(e.target.value as any)}
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2 text-xs text-gray-300 font-bold focus:outline-none focus:border-amber-500/50"
              >
                <option value="job.started">job.started (Driver Dispatched)</option>
                <option value="job.delivered">job.delivered (Cargo Delivered)</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1 font-bold">Acting driver</label>
              <select
                value={selectedDriver}
                onChange={(e) => setSelectedDriver(e.target.value)}
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2 text-xs text-gray-300 font-bold focus:outline-none focus:border-amber-500/50"
              >
                <option value="CrownDominion">CrownDominion</option>
                <option value="Blackwood_Ghost">Blackwood_Ghost</option>
                <option value="TimberJack">TimberJack</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pb-4">
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1 font-bold">Cargo</label>
              <input
                type="text"
                value={cargoName}
                onChange={(e) => setCargoName(e.target.value)}
                className="w-full rounded-none border border-[#262626] bg-[#070707] p-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1 font-bold">Departure</label>
              <input
                type="text"
                value={cities.from}
                onChange={(e) => setCities(prev => ({ ...prev, from: e.target.value }))}
                className="w-full rounded-none border border-[#262626] bg-[#070707] p-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1 font-bold">Destination</label>
              <input
                type="text"
                value={cities.to}
                onChange={(e) => setCities(prev => ({ ...prev, to: e.target.value }))}
                className="w-full rounded-none border border-[#262626] bg-[#070707] p-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>
          </div>

          {/* Code Viewer payload display */}
          <div className="bg-[#0f0f0f] rounded-none border border-[#262626] p-3 h-[140px] overflow-auto font-mono text-[10px] text-amber-500 text-left">
            <div className="text-gray-600 block border-b border-[#262626] pb-1 mb-1">// Generated JSON Payload send to /api/trucky/webhook:</div>
            <pre>{JSON.stringify(getConstructedPayload(), null, 2)}</pre>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#262626] pt-3">
          <div className="font-mono text-[10px] text-gray-500 text-left">
            {simResults ? <span className="text-emerald-400 block whitespace-pre-line">{simResults}</span> : "Ready to dispatch simulated event."}
          </div>
          <button
            onClick={handleTriggerSimulate}
            className="rounded-none bg-amber-500 hover:bg-amber-400 px-4 py-2.5 text-xs font-bold text-black uppercase tracking-widest font-mono transition-colors flex items-center gap-1.5 shrink-0"
          >
            <Play className="h-3.5 w-3.5 fill-current" /> Trigger Webhook Event
          </button>
        </div>

      </div>

    </div>
  );
}
