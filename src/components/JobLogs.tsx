/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { FileSpreadsheet, Plus, Search, Calendar, MapPin, Gauge, Fuel, Coins, Trophy, PlusCircle, Check } from "lucide-react";
import { JobLog } from "../types";

export default function JobLogs() {
  const [logs, setLogs] = useState<JobLog[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDriver, setFilterDriver] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [alertSuccess, setAlertSuccess] = useState(false);

  // Form states for simulated manual logging
  const [formData, setFormData] = useState({
    driverName: "CrownDominion",
    sourceCity: "London",
    targetCity: "Paris",
    sourceCompany: "LKW",
    targetCompany: "Sania",
    cargo: "Medical Supplies",
    cargoWeight: "16",
    income: "3200",
    fuelConsumed: "95",
    damage: "0.5",
    distance: "280",
    truckModel: "Scania S730 V8"
  });

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/jobs");
      if (res.ok) {
        const data = await res.json();
        setLogs(data);
      }
    } catch (err) {
      console.error("Failed to load logs:", err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          cargoWeight: Number(formData.cargoWeight),
          income: Number(formData.income),
          fuelConsumed: Number(formData.fuelConsumed),
          damage: Number(formData.damage),
          distance: Number(formData.distance),
        })
      });

      if (res.ok) {
        setAlertSuccess(true);
        setShowAddForm(false);
        fetchLogs();
        setTimeout(() => setAlertSuccess(false), 4000);
      }
    } catch (err) {
      console.error("Failed to sync log:", err);
    }
  };

  // Get unique drivers for filtering
  const uniqueDrivers = Array.from(new Set(logs.map(l => l.driverName)));

  // Filter logs
  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.sourceCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.targetCity.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDriver = filterDriver === "all" || log.driverName === filterDriver;
    return matchesSearch && matchesDriver;
  });

  return (
    <div className="rounded-none border border-[#262626] bg-[#141414] p-5 space-y-5 text-gray-300">
      
      {/* Top action layout */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#262626] pb-4">
        <div className="flex items-center gap-3">
          <div className="rounded-none bg-amber-500/10 p-2 border border-amber-500/20">
            <FileSpreadsheet className="h-4 w-4 text-amber-500" />
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-widest text-white uppercase font-mono">
              Driver Job Log Ledger
            </h2>
            <p className="text-[11px] text-gray-500 font-mono mt-1">
              Synchronized dispatch logs received via live Trucky integration webhooks.
            </p>
          </div>
        </div>

        {/* Add manual simulated log button */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-1.5 rounded-none bg-amber-500 px-3.5 py-1.5 text-xs font-bold font-mono text-black uppercase tracking-widest hover:bg-amber-400 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Manual Sync Log</span>
        </button>
      </div>

      {/* Alert toast for successful sync */}
      {alertSuccess && (
        <div className="rounded-none bg-green-500/5 border border-green-500/20 p-3 flex items-center gap-2 text-green-400 text-xs font-mono">
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>Job log successfully synchronized! Discord webhook alerts dispatched.</span>
        </div>
      )}

      {/* Add Simulated Job Log Drawer Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="border border-[#262626] bg-[#0f0f0f] rounded-none p-4 space-y-4">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">
            Simulate Trucky External Log Integration
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Driver Ingame</label>
              <select
                name="driverName"
                value={formData.driverName}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              >
                <option value="CrownDominion">CrownDominion</option>
                <option value="Blackwood_Ghost">Blackwood_Ghost</option>
                <option value="TimberJack">TimberJack</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Cargo Name</label>
              <input
                type="text"
                name="cargo"
                value={formData.cargo}
                onChange={handleInputChange}
                placeholder="e.g. Excavator"
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white placeholder-zinc-700"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Source City</label>
              <input
                type="text"
                name="sourceCity"
                value={formData.sourceCity}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Destination City</label>
              <input
                type="text"
                name="targetCity"
                value={formData.targetCity}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Distance (km)</label>
              <input
                type="number"
                name="distance"
                value={formData.distance}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Income (€)</label>
              <input
                type="number"
                name="income"
                value={formData.income}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Damage (%)</label>
              <input
                type="text"
                name="damage"
                value={formData.damage}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1">Truck Model</label>
              <input
                type="text"
                name="truckModel"
                value={formData.truckModel}
                onChange={handleInputChange}
                className="w-full rounded-none border border-[#262626] bg-[#0a0a0a] p-2 text-xs text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-none bg-[#1d1d1d] border border-[#262626] px-3.5 py-1.5 text-xs text-gray-400 font-mono hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-none bg-amber-500 px-4 py-1.5 text-xs text-black font-mono font-extrabold hover:bg-amber-400 uppercase tracking-widest"
            >
              Sync Log to Ledger
            </button>
          </div>
        </form>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-500" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search logs by Cargo, Departure or Target City..."
            className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] py-2 pl-9 pr-4 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-mono tracking-wider uppercase">Filter pilot:</span>
          <select
            value={filterDriver}
            onChange={(e) => setFilterDriver(e.target.value)}
            className="rounded-none border border-[#262626] bg-[#0f0f0f] p-2 text-xs text-gray-300 font-semibold focus:outline-none"
          >
            <option value="all">All Fleets</option>
            {uniqueDrivers.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Log Entries list mapping */}
      <div className="overflow-x-auto border border-[#262626] rounded-none">
        <table className="w-full border-collapse text-left text-xs text-gray-400">
          <thead className="bg-[#0f0f0f] text-gray-500 uppercase font-mono border-b border-[#262626]">
            <tr>
              <th className="p-3 font-semibold">Driver</th>
              <th className="p-3 font-semibold">Cargo</th>
              <th className="p-3 font-semibold">Route (Source ➜ Destination)</th>
              <th className="p-3 font-semibold">Dist (km)</th>
              <th className="p-3 font-semibold">Specs (Dmg% / Fuel)</th>
              <th className="p-3 font-semibold">Payout</th>
              <th className="p-3 font-semibold text-right">synced time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626] bg-[#141414]">
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#1d1d1d] transition-colors">
                  <td className="p-3 font-semibold text-white font-mono">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      {log.driverName}
                    </div>
                    <span className="text-[10px] text-gray-500 block font-mono">UID: ...{log.steamId.slice(-6)}</span>
                  </td>
                  <td className="p-3">
                    <span className="text-gray-200 font-bold block">{log.cargo}</span>
                    <span className="text-[10px] text-gray-500 block">{log.cargoWeight} tons</span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5 font-semibold text-[#e5e7eb]">
                      <span>{log.sourceCity}</span>
                      <span className="text-amber-500">➜</span>
                      <span>{log.targetCity}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 block font-mono">Co: {log.sourceCompany} / {log.targetCompany}</span>
                  </td>
                  <td className="p-3 font-mono font-semibold text-gray-300">{log.distance} km</td>
                  <td className="p-3 font-mono">
                    <span className={`${log.damage > 0 ? 'text-rose-400' : 'text-gray-400'}`}>Dmg: {log.damage}%</span>
                    <span className="text-gray-500 block text-[10px]">Fuel: {log.fuelConsumed}L</span>
                  </td>
                  <td className="p-3 font-mono font-bold text-emerald-400">€{log.income.toLocaleString()}</td>
                  <td className="p-3 text-right text-[10px] text-gray-500 font-mono">
                    {new Date(log.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-6 text-center text-gray-500 font-mono">
                  No telemetries logged matches that filter. Simulate a log sync above!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
