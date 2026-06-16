/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Navigation, Play, Pause, Compass, MapPin, Gauge, AlertTriangle, Battery, ShieldAlert } from "lucide-react";

interface Driver {
  steamId: string;
  username: string;
  truckersmpId?: string;
  status: 'idle' | 'driving' | 'offline';
  currentCity?: string;
  targetCity?: string;
  truckModel?: string;
  cargo?: string;
  cargoWeight?: number;
  progress?: number;
  speed?: number;
  rpm?: number;
  fuel?: number;
  damage?: number;
}

// Helper to resolve or derive coordinates dynamically on the live map
function getCityCoordinates(name: string): { x: number; y: number } {
  const PRESET: Record<string, { x: number; y: number }> = {
    "London": { x: 40, y: 180 },
    "Dover": { x: 100, y: 220 },
    "Calais": { x: 110, y: 260 },
    "Paris": { x: 110, y: 350 },
    "Brussels": { x: 180, y: 240 },
    "Amsterdam": { x: 200, y: 150 },
    "Rotterdam": { x: 180, y: 170 },
    "Düsseldorf": { x: 260, y: 220 },
    "Frankfurt": { x: 280, y: 280 },
    "Berlin": { x: 420, y: 160 },
    "Prague": { x: 440, y: 300 },
    "Munich": { x: 380, y: 360 }
  };

  const nameVal = name || "Calais";
  const key = Object.keys(PRESET).find(
    k => k.toLowerCase() === nameVal.trim().toLowerCase()
  );
  if (key) return PRESET[key];

  // Helper hash to keep custom coordinates stable and consistent on reload
  let hash = 0;
  for (let i = 0; i < nameVal.length; i++) {
    hash = nameVal.charCodeAt(i) + ((hash << 5) - hash);
  }
  const x = 50 + Math.abs((hash * 13) % 480);
  const y = 80 + Math.abs((hash * 17) % 280);
  return { x, y };
}

export default function LiveTracker() {
  const [activeDrivers, setActiveDrivers] = useState<Driver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<string>("CrownDominion");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Load drivers from Express
  useEffect(() => {
    if (!isPlaying) return;
    fetchDrivers();
    const interval = setInterval(fetchDrivers, 3000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const fetchDrivers = async () => {
    try {
      const res = await fetch("/api/drivers");
      if (res.ok) {
        const data = await res.json();
        setActiveDrivers(data);
      }
    } catch (err) {
      console.error("Error drawing active drivers:", err);
    }
  };

  // Canvas map drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = 600;
    canvas.height = 400;

    // Clear background (radar cyber aesthetic - matched to High Density)
    ctx.fillStyle = "#0f0f0f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid Lines
    ctx.strokeStyle = "rgba(245, 158, 11, 0.05)";
    ctx.lineWidth = 1;

    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let j = 0; j < canvas.height; j += 40) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(canvas.width, j);
      ctx.stroke();
    }

    // Border glowing map grid
    ctx.strokeStyle = "rgba(245, 158, 11, 0.2)";
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);


    // Draw main European cargo corridors / ports / junctions
    const cities = [
      { name: "London", x: 40, y: 180 },
      { name: "Dover", x: 100, y: 220 },
      { name: "Calais", x: 110, y: 260 },
      { name: "Paris", x: 110, y: 350 },
      { name: "Brussels", x: 180, y: 240 },
      { name: "Amsterdam", x: 200, y: 150 },
      { name: "Rotterdam", x: 180, y: 170 },
      { name: "Düsseldorf", x: 260, y: 220 },
      { name: "Frankfurt", x: 280, y: 280 },
      { name: "Berlin", x: 420, y: 160 },
      { name: "Prague", x: 440, y: 300 },
      { name: "Munich", x: 380, y: 360 }
    ];

    // Connect highways
    ctx.strokeStyle = "rgba(63, 63, 70, 0.5)";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 4]);

    const drawHighway = (c1: string, c2: string) => {
      const cityA = cities.find(c => c.name === c1);
      const cityB = cities.find(c => c.name === c2);
      if (cityA && cityB) {
        ctx.beginPath();
        ctx.moveTo(cityA.x, cityA.y);
        ctx.lineTo(cityB.x, cityB.y);
        ctx.stroke();
      }
    };

    drawHighway("London", "Dover");
    drawHighway("Dover", "Calais"); // Channel link
    drawHighway("Calais", "Paris");
    drawHighway("Calais", "Brussels");
    drawHighway("Brussels", "Rotterdam");
    drawHighway("Rotterdam", "Amsterdam");
    drawHighway("Amsterdam", "Düsseldorf");
    drawHighway("Brussels", "Düsseldorf");
    drawHighway("Düsseldorf", "Frankfurt");
    drawHighway("Frankfurt", "Munich");
    drawHighway("Frankfurt", "Berlin");
    drawHighway("Berlin", "Prague");

    ctx.setLineDash([]); // Reset dash

    // Draw routing for active drivers on the live map
    activeDrivers.forEach((driver) => {
      if (driver.status === 'offline') return;

      const currCity = driver.currentCity || "Brussels";
      const targCity = driver.targetCity;
      const isSelected = driver.username === selectedDriver;

      const startPos = getCityCoordinates(currCity);

      // If driving and has a target city, draw the route line
      if (driver.status === 'driving' && targCity) {
        const endPos = getCityCoordinates(targCity);
        
        ctx.beginPath();
        ctx.moveTo(startPos.x, startPos.y);
        ctx.lineTo(endPos.x, endPos.y);
        ctx.strokeStyle = isSelected ? "rgba(245, 158, 11, 0.8)" : "rgba(245, 158, 11, 0.15)";
        ctx.lineWidth = isSelected ? 3 : 1.5;
        ctx.stroke();

        // Calculate driver truck location along path using driver progress from server
        const progressFrac = (driver.progress ?? 0) / 100;
        const truckX = startPos.x + (endPos.x - startPos.x) * progressFrac;
        const truckY = startPos.y + (endPos.y - startPos.y) * progressFrac;

        // Draw truck radar dot
        ctx.beginPath();
        ctx.arc(truckX, truckY, isSelected ? 8 : 5, 0, 2 * Math.PI);
        ctx.fillStyle = isSelected ? "#f59e0b" : "#71717a";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw driver name label
        ctx.fillStyle = isSelected ? "#ffffff" : "#a1a1aa";
        ctx.font = isSelected ? "bold 10px monospace" : "9px monospace";
        ctx.fillText(driver.username, truckX + 12, truckY + 3);

        if (isSelected) {
          // Pulse ring around selected driver
          ctx.beginPath();
          ctx.arc(truckX, truckY, 15 + Math.sin(Date.now() / 200) * 4, 0, 2 * Math.PI);
          ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else {
        // Driver is idle - draw static dot at currentCity
        ctx.beginPath();
        ctx.arc(startPos.x, startPos.y, isSelected ? 7 : 4, 0, 2 * Math.PI);
        ctx.fillStyle = isSelected ? "#a1a1aa" : "#3f3f46";
        ctx.fill();
        ctx.strokeStyle = isSelected ? "#ffffff" : "rgba(255,255,255,0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw name label with (Idle) suffix
        ctx.fillStyle = isSelected ? "#ffffff" : "#71717a";
        ctx.font = isSelected ? "bold 10px monospace" : "9px monospace";
        ctx.fillText(`${driver.username} (Idle)`, startPos.x + 12, startPos.y + 3);
      }
    });

    // Draw City nodes / labels
    cities.forEach((city) => {
      ctx.beginPath();
      ctx.arc(city.x, city.y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = "#27272a";
      ctx.fill();
      ctx.strokeStyle = "#52525b";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#71717a";
      ctx.font = "9px sans-serif";
      ctx.fillText(city.name, city.x - 15, city.y - 8);
    });

    // Draw simple compass overlay
    ctx.strokeStyle = "rgba(245, 158, 11, 0.2)";
    ctx.beginPath();
    ctx.arc(canvas.width - 45, 45, 25, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = "rgba(245, 158, 11, 0.4)";
    ctx.font = "bold 9px monospace";
    ctx.fillText("N", canvas.width - 48, 28);
    ctx.fillText("E", canvas.width - 25, 48);

  }, [selectedDriver, activeDrivers]);

  const currentSelectedDriverObj = activeDrivers.find(d => d.username === selectedDriver) || activeDrivers[0] || {
    steamId: "76561198000000001",
    username: "CrownDominion",
    status: 'idle',
    currentCity: 'Brussels',
    targetCity: 'Düsseldorf',
    truckModel: 'Scania S730 V8',
    cargo: "Medical Supplies",
    cargoWeight: 18.5,
    progress: 45,
    speed: 85,
    rpm: 1450,
    fuel: 520,
    damage: 1.2
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 text-gray-300">
      {/* Visual Live Radar Map */}
      <div className="lg:col-span-7 flex flex-col rounded-none border border-[#262626] bg-[#141414] p-4">
        <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Navigation className="h-4 w-4 text-amber-500" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
              GPS Telemetry Radar Map
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 border border-[#262626] bg-[#0f0f0f] px-2.5 py-1 text-[10px] text-gray-400 font-mono hover:text-white hover:bg-[#1d1d1d] transition-colors"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{isPlaying ? "Pause Stream" : "Resume Stream"}</span>
            </button>
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
        </div>

        {/* The canvas target */}
        <div className="relative w-full overflow-hidden border border-[#262626] bg-[#0f0f0f]">
          <canvas
            ref={canvasRef}
            className="block w-full h-[320px] md:h-[380px] object-cover"
          />
        </div>

        {/* Driver Selector strip */}
        <div className="mt-4 flex flex-wrap gap-2 items-center">
          <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Focus Active Rig:</span>
          {activeDrivers.map((driver) => (
            <button
              key={driver.username}
              onClick={() => setSelectedDriver(driver.username)}
              className={`rounded-none px-3 py-1 text-xs font-bold font-mono transition ${
                selectedDriver === driver.username
                  ? "bg-amber-500 text-black border border-amber-500"
                  : "bg-[#0f0f0f] text-gray-400 border border-[#262626] hover:text-white hover:bg-[#1d1d1d]"
              }`}
            >
              🚚 {driver.username}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Driver Rig Telemetry Dash */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-none border border-[#262626] bg-[#141414] p-4">
        <div>
          <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono flex items-center gap-2">
              <Compass className="h-4 w-4 text-amber-500" />
              Rig Dashboard Telemetry
            </h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-none bg-[#0f0f0f] text-amber-400 border border-amber-500/10">
              {currentSelectedDriverObj.status === 'driving' ? 'IN TRANSIT' : currentSelectedDriverObj.status === 'idle' ? 'IDLE' : 'OFFLINE'}
            </span>
          </div>

          {/* Active stats panel */}
          <div className="space-y-4">
            {/* Driver Profile */}
            <div className="bg-[#0f0f0f] border border-[#262626] p-3 text-left">
              <div className="text-gray-500 text-[9px] uppercase font-mono tracking-wider">Active Pilot</div>
              <div className="text-white font-bold text-base font-mono">{currentSelectedDriverObj.username || selectedDriver}</div>
              <div className="mt-1 flex items-center gap-2 text-[10px] text-gray-400 font-mono">
                <span>Truck:</span>
                <span className="text-amber-500 font-semibold">{currentSelectedDriverObj.truckModel || "Scania S730 V8"}</span>
              </div>
            </div>

            {/* Speeds & Dials */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#0f0f0f] border border-[#262626] p-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-[9px] uppercase font-mono tracking-wider">velocity</span>
                  <Gauge className="h-3.5 w-3.5 text-zinc-650" />
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold font-mono text-white">
                    {currentSelectedDriverObj.status === 'driving' ? (currentSelectedDriverObj.speed ?? 0) : 0}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">km/h</span>
                </div>
              </div>

              <div className="bg-[#0f0f0f] border border-[#262626] p-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-[9px] uppercase font-mono tracking-wider">engine rpm</span>
                  <span className="text-[9px] text-zinc-650 font-mono">Limit 2100</span>
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold font-mono text-white">
                    {currentSelectedDriverObj.status === 'driving' ? (currentSelectedDriverObj.rpm ?? 0) : currentSelectedDriverObj.status === 'idle' ? 700 : 0}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">RPM</span>
                </div>
              </div>
            </div>

            {/* Freight Details */}
            <div className="bg-[#0f0f0f] border border-[#262626] p-3 space-y-2 text-left">
              <div className="flex justify-between items-center text-xs text-gray-400 border-b border-[#262626] pb-2">
                <span className="font-mono text-gray-500 uppercase text-[9px]">Cargo:</span>
                <span className="text-white font-bold font-mono">{currentSelectedDriverObj.cargo || "N/A"}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span className="font-mono text-gray-500 uppercase text-[9px]">Location Route:</span>
                <span className="text-white font-bold font-mono">
                  {currentSelectedDriverObj.currentCity || "Brussels"} {currentSelectedDriverObj.targetCity ? `➜ ${currentSelectedDriverObj.targetCity}` : ""}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span className="font-mono text-gray-500 uppercase text-[9px]">Total Freight Weight:</span>
                <span className="text-amber-500 font-mono font-bold">{currentSelectedDriverObj.cargoWeight ? `${currentSelectedDriverObj.cargoWeight} Tons` : "0 Tons"}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-[10px] uppercase font-mono text-gray-500 mb-1">
                <span>Route Progress</span>
                <span className="text-amber-500 font-bold">{currentSelectedDriverObj.status === 'driving' ? (currentSelectedDriverObj.progress ?? 0) : 100}%</span>
              </div>
              <div className="h-1.5 w-full bg-[#0f0f0f] border border-[#262626] overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-300"
                  style={{ width: `${currentSelectedDriverObj.status === 'driving' ? (currentSelectedDriverObj.progress ?? 0) : 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Critical telemetry alerts bar */}
        <div className="mt-5 border-t border-[#262626] pt-4">
          <div className="bg-amber-500/5 border border-amber-500/25 p-3 flex items-start gap-3">
            <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-left text-xs">
              <div className="font-bold text-amber-500 font-mono uppercase tracking-widest text-[9px]">Live Dispatch Notice</div>
              <p className="text-gray-400 font-sans mt-0.5 text-[11px] leading-relaxed">
                Trailer damage at <span className="text-white font-mono">{currentSelectedDriverObj.damage ?? 0}%</span>. Diesel tank has <span className="text-white font-mono">{Math.floor(currentSelectedDriverObj.fuel ?? 600)}L</span> remaining. Ensure tire inflation is uniform before approaching steep grades.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
