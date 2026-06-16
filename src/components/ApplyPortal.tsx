/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { UserPlus, Clock, CheckCircle, HelpCircle, FileText, Check, ShieldAlert, Heart, Disc, Award } from "lucide-react";
import { DriverApplication } from "../types";

export default function ApplyPortal() {
  const [apps, setApps] = useState<DriverApplication[]>([]);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form states matching recruitment expectations
  const [form, setForm] = useState({
    username: "",
    discordId: "",
    truckersmpUrl: "https://truckersmp.com/user/",
    age: "18",
    hours: "150",
    about: "",
    acceptRules: false,
  });

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await fetch("/api/applications");
      if (res.ok) {
        const data = await res.json();
        setApps(data);
      }
    } catch (err) {
      console.error("Error loading applications:", err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, acceptRules: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.acceptRules) {
      alert("Please review and accept the VTC Rules of Engagement first.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          discordId: form.discordId,
          truckersmpUrl: form.truckersmpUrl,
          age: Number(form.age),
          hours: Number(form.hours),
          about: form.about
        })
      });

      if (res.ok) {
        setSuccess(true);
        fetchApplications();
        setForm({
          username: "",
          discordId: "",
          truckersmpUrl: "https://truckersmp.com/user/",
          age: "18",
          hours: "150",
          about: "",
          acceptRules: false,
        });
        setTimeout(() => setSuccess(false), 8000);
      }
    } catch (err) {
      console.error("Failure submitting pilot enlisting:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (appId: string, status: 'approved' | 'rejected') => {
    try {
      const res = await fetch(`/api/applications/${appId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchApplications();
      }
    } catch (err) {
      console.error("Error updating application status:", err);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 text-gray-300">
      {/* Driver Enlisting Application Form */}
      <div className="lg:col-span-7 flex flex-col rounded-none border border-[#262626] bg-[#141414] p-5 space-y-4">
        <div className="border-b border-[#262626] pb-4 mb-2 flex items-center gap-3">
          <div className="rounded-none bg-amber-500/10 p-2 border border-amber-500/20">
            <UserPlus className="h-4 w-4 text-amber-500" />
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
              Enlist as Fleet Driver Cadet
            </h2>
            <p className="text-[11px] text-gray-500 font-mono mt-1">
              Matches <a href="https://hub.truckyapp.com/vtc/blackwood-logisics/apply" target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">VTC Portal Apply</a>. Real-time synced application.
            </p>
          </div>
        </div>

        {success && (
          <div className="rounded-none bg-green-500/5 border border-green-500/20 p-4 text-green-450 text-[11px] font-mono space-y-1">
            <div className="font-bold uppercase tracking-widest flex items-center gap-1.5 text-xs text-green-400">
              <CheckCircle className="h-4 w-4" /> Application Transmitted!
            </div>
            <p className="text-gray-400">
              Your details have been securely synced to our dispatch database and formatted straight to our Core Operator Discord channel. Stand by for contact.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1.5">In-Game Pilot Name *</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleInputChange}
                required
                placeholder="e.g. CrownDominion"
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50 placeholder-zinc-700"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1.5">Discord Handler ID *</label>
              <input
                type="text"
                name="discordId"
                value={form.discordId}
                onChange={handleInputChange}
                required
                placeholder="e.g. crowndominion#0000"
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50 placeholder-zinc-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1.5 font-bold">ETS2/ATS In-game Hours *</label>
              <input
                type="number"
                name="hours"
                value={form.hours}
                onChange={handleInputChange}
                required
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1.5">Your Real Age *</label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleInputChange}
                required
                className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1.5">TruckersMP Profile URL *</label>
            <input
              type="url"
              name="truckersmpUrl"
              value={form.truckersmpUrl}
              onChange={handleInputChange}
              required
              className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-zinc-300 font-mono focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase font-mono text-gray-500 mb-1.5">Why join Blackwood Logistics? Describe yourself *</label>
            <textarea
              name="about"
              value={form.about}
              onChange={handleInputChange}
              required
              rows={3}
              placeholder="Tell our dispatcher group why you choose Blackwood VTC, which rigs you like to operate, and your convoys availability."
              className="w-full rounded-none border border-[#262626] bg-[#0f0f0f] p-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
            />
          </div>

          {/* VTC Rules Checklist */}
          <div className="rounded-none bg-[#0f0f0f] p-3.5 border border-[#262626] space-y-2 text-left">
            <h4 className="text-[10px] uppercase font-mono text-gray-400 font-bold flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4 text-amber-500" /> VTC Enlist Rules of Engagement:
            </h4>
            <ul className="list-disc pl-4 text-[10px] text-gray-500 space-y-1 font-sans">
              <li>Drive tactfully. Maintain proper spacing during official fleet cargo convoys.</li>
              <li>Respect fellow TruckersMP operators; do not block highways or merge erratically.</li>
              <li>Keep job telemetry sync live. All deliveries must register under the 100km/h simulation speed envelope.</li>
            </ul>

            <label className="flex items-center gap-2 mt-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.acceptRules}
                onChange={handleCheckboxChange}
                className="rounded-none border-[#262626] bg-[#0a0a0a] text-amber-500 focus:ring-0 focus:ring-offset-0 h-4 w-4"
              />
              <span className="text-[9px] font-bold uppercase font-mono text-gray-400">
                I hereby declare complete compliance to VTC Regulations.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-none bg-amber-500 hover:bg-amber-400 py-3 text-xs font-bold text-black uppercase tracking-widest font-mono transition-colors"
          >
            {submitting ? "Processing Enlisting..." : "Transmit Cadet Application"}
          </button>
        </form>
      </div>

      {/* VTC Recruitment Management Board */}
      <div className="lg:col-span-5 flex flex-col rounded-none border border-[#262626] bg-[#141414] p-5 space-y-4">
        <div className="border-b border-[#262626] pb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-500" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
              VTC Selection Board
            </h2>
          </div>
          <span className="text-[9px] font-mono rounded-none bg-amber-500/10 px-2.5 py-0.5 text-amber-400 border border-amber-500/20">
            Manager View
          </span>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed font-mono uppercase tracking-tight text-left">
          Review live cadet nominations and approve them to enlist.
        </p>

        {/* Application List Mapping */}
        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {apps.map((app) => (
            <div
              key={app.id}
              className="rounded-none border border-[#262626] bg-[#0f0f0f] p-3.5 space-y-3 text-left"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-bold font-mono text-white text-sm">{app.username}</div>
                  <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1 mt-0.5">
                    <Disc className="h-3 w-3 text-indigo-400" /> {app.discordId}
                  </span>
                </div>
                <span
                  className={`text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded-none border ${
                    app.status === "pending"
                      ? "bg-amber-950/20 text-amber-500 border-amber-500/20"
                      : app.status === "approved"
                      ? "bg-emerald-950/20 text-emerald-500 border-emerald-500/20"
                      : "bg-rose-950/20 text-rose-500 border-rose-500/20"
                  }`}
                >
                  {app.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px] font-mono border-t border-[#262626] pt-2 text-gray-500">
                <div>Age: <span className="text-white font-bold">{app.age} yrs</span></div>
                <div>Sim Hours: <span className="text-amber-500 font-bold">{app.hours}h</span></div>
              </div>

              <div className="text-[11px] text-gray-400 bg-[#141414] border border-[#262626] p-2 italic leading-relaxed">
                "{app.about}"
              </div>

              {app.status === "pending" && (
                <div className="flex items-center gap-2 pt-1 font-mono">
                  <button
                    onClick={() => updateStatus(app.id, 'approved')}
                    className="flex-1 rounded-none bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-[10px] text-black font-bold flex items-center justify-center gap-1 transition-colors uppercase tracking-wider"
                  >
                    <Check className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => updateStatus(app.id, 'rejected')}
                    className="rounded-none bg-[#1d1d1d] border border-[#262626] hover:bg-rose-900/30 hover:text-white px-3 py-1.5 text-[10px] text-gray-400 transition-colors uppercase"
                  >
                    Hold
                  </button>
                </div>
              )}
            </div>
          ))}

          {apps.length === 0 && (
            <div className="text-center py-8 text-gray-600 font-mono text-xs italic">
              No nominations recorded. Fill out the application form on the left!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
