/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Youtube, Send, Disc, ExternalLink, Shield, MessageSquareCode, Radio, Heart } from "lucide-react";

interface Comment {
  id: string;
  user: string;
  message: string;
  time: string;
  role: 'member' | 'moderator' | 'director';
}

const MOCK_COMMENTS: Comment[] = [
  { id: "c1", user: "CrownDominion", message: "Convoys depart tonight at 20:00 UTC from Dover dockyard. Bring heavy haulage setups!", time: "18 mins ago", role: "director" },
  { id: "c2", user: "TimberJack", message: "Got my Scania polished up. Bringing 25-ton industrial logs.", time: "12 mins ago", role: "member" },
  { id: "c3", user: "Blackwood_Ghost", message: "Channel link looks sharp. Make sure to update your Trucky logs before engine startup.", time: "8 mins ago", role: "moderator" },
  { id: "c4", user: "Euro_Rider", message: "Need someone to convoy with me near Brussels!", time: "2 mins ago", role: "member" }
];

export default function CommunityFeed() {
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [chatVal, setChatVal] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatVal.trim()) return;

    const newComment: Comment = {
      id: `c-${Date.now()}`,
      user: "Fleet_Pilot",
      message: chatVal,
      time: "Just now",
      role: 'member'
    };

    setComments((prev) => [...prev, newComment]);
    setChatVal("");
  };

  const ytVideos = [
    {
      title: "Euro Truck Simulator 2 | Blackwood Express Convoys Live Play",
      id: "v1",
      duration: "14:20",
      views: "1.2K views",
      thumb: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=400&auto=format&fit=crop"
    },
    {
      title: "Scania S730 V8 Pure Raw Sounds & Heavy Cargo Haul",
      id: "v2",
      duration: "8:45",
      views: "980 views",
      thumb: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 text-gray-300">
      {/* YouTube Stream & Channel Showcase */}
      <div className="lg:col-span-6 flex flex-col rounded-none border border-[#262626] bg-[#141414] p-5 space-y-4">
        <div className="border-b border-[#262626] pb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Youtube className="h-4 w-4 text-red-500" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
              YouTube Dispatch Hub
            </h2>
          </div>
          <a
            href="https://www.youtube.com/@Crowndominionuk"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-bold text-red-400 hover:underline flex items-center gap-1 font-mono uppercase tracking-wider"
          >
            <span>@Crowndominionuk</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed font-mono uppercase tracking-wide text-left">
          Catch real euro truck convoy drives, tuning builds, and live streams directly from our controllers.
        </p>

        {/* Video stream list */}
        <div className="space-y-4">
          {ytVideos.map((vid) => (
            <a
              key={vid.id}
              href="https://www.youtube.com/@Crowndominionuk"
              target="_blank"
              rel="noreferrer"
              className="group block rounded-none border border-[#262626] bg-[#0f0f0f] overflow-hidden hover:border-zinc-700 transition-colors"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-2.5">
                <div className="col-span-12 sm:col-span-5 relative rounded-none overflow-hidden aspect-video">
                  <img
                    referrerPolicy="no-referrer"
                    src={vid.thumb}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute bottom-1 right-1 bg-black/85 text-[10px] font-bold text-white px-1.5 py-0.5 rounded-none font-mono">
                    {vid.duration}
                  </span>
                </div>
                <div className="col-span-12 sm:col-span-7 flex flex-col justify-between py-1 px-1 text-left">
                  <div>
                    <h3 className="font-bold text-gray-200 text-xs leading-snug group-hover:text-amber-400 transition-colors font-mono">
                      {vid.title}
                    </h3>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono uppercase">Crowndominion Enterprise</p>
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono mt-2 sm:mt-0 flex items-center gap-1.5 uppercase">
                    <Radio className="h-3 w-3 text-red-500 animate-pulse" /> 
                    <span>{vid.views}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Discord Feed Chat Box */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-none border border-[#262626] bg-[#141414] p-5 h-[420px]">
        <div>
          <div className="border-b border-[#262626] pb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Disc className="h-4 w-4 text-indigo-400" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-white font-mono">
                VTC Live Radio Chat
              </h2>
            </div>
            <a
              href="https://discord.gg/WT2em2QGSE"
              target="_blank"
              rel="noreferrer"
              className="rounded-none bg-indigo-500/10 border border-indigo-500/25 px-3 py-1 text-[10px] text-indigo-400 font-bold uppercase tracking-widest font-mono hover:bg-indigo-500/20 transition flex items-center gap-1.5"
            >
              <span>Join Server</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Messages board */}
          <div className="space-y-3 mt-4 h-[250px] overflow-y-auto pr-1 text-left">
            {comments.map((c) => (
              <div key={c.id} className="text-xs space-y-0.5 leading-relaxed">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono font-bold ${
                      c.role === 'director'
                        ? 'text-amber-400'
                        : c.role === 'moderator'
                        ? 'text-emerald-400 font-bold'
                        : 'text-zinc-300'
                    }`}
                  >
                    {c.user}
                  </span>
                  {c.role !== 'member' && (
                    <span className="text-[8px] font-bold uppercase font-mono px-1 rounded-none bg-[#0f0f0f] text-gray-500 border border-[#262626]">
                      {c.role}
                    </span>
                  )}
                  <span className="text-[9px] text-[#525252] font-mono">{c.time}</span>
                </div>
                <p className="text-gray-400 pl-1 font-mono text-[11px]">{c.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Input box */}
        <form onSubmit={handleSend} className="flex gap-2 border-t border-[#262626] pt-3">
          <input
            type="text"
            value={chatVal}
            onChange={(e) => setChatVal(e.target.value)}
            placeholder="Broadcast a telemetry dispatch message..."
            className="flex-1 rounded-none border border-[#262626] bg-[#0c0c0c] py-2 px-3 text-xs text-gray-200 placeholder-zinc-700 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="rounded-none bg-indigo-500 hover:bg-indigo-400 p-2.5 text-black font-bold transition flex items-center justify-center shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
