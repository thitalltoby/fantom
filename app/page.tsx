"use client";

import React, { useState } from "react";
import ConnectModal from "../components/ConnectModal";
import CreateModal from "../components/CreateModal";
import RestoreModal from "../components/RestoreModal";

export default function HomePage() {
  const [connectOpen, setConnectOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [restoreOpen, setRestoreOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <header className="py-4 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex items-center gap-3">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <path
              d="M2 7l10-5 10 5v10l-10 5L2 17V7z"
              stroke="#2173FF"
              strokeWidth="1.2"
            />
          </svg>
          <span className="text-[#2173FF] font-semibold lowercase text-lg">
            fantom
          </span>
        </div>
      </header>

      <section className="pt-12 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-extrabold leading-tight">
            Welcome to Fantom PWA Wallet
          </h1>
          <p className="mt-3 text-gray-400 font-semibold">
            Send, receive and stake your Opera FTM
          </p>

          <div className="mt-10 flex flex-wrap gap-8 items-center">
            <button
              onClick={() => setConnectOpen(true)}
              className="bg-gradient-to-b from-[#2173FF] to-[#1a62e6] text-white px-12 py-4 rounded-[44px] font-bold flex items-center gap-3 shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M12 2l4 4-4 4-4-4 4-4z" fill="#fff" />
              </svg>
              Connect Wallet
            </button>

            <button
              onClick={() => setCreateOpen(true)}
              className="bg-gradient-to-b from-[#2173FF] to-[#1a62e6] text-white px-12 py-4 rounded-[44px] font-bold flex items-center gap-3 shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="6" width="20" height="12" rx="2" fill="#fff" />
              </svg>
              Create Wallet
            </button>

            <button
              onClick={() => setRestoreOpen(true)}
              className="bg-gradient-to-b from-[#2173FF] to-[#1a62e6] text-white px-12 py-4 rounded-[44px] font-bold flex items-center gap-3 shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M12 2v10" stroke="#fff" strokeWidth="1.5" />
              </svg>
              Restore Wallet
            </button>
          </div>
        </div>
      </section>

      <ConnectModal open={connectOpen} onClose={() => setConnectOpen(false)} />
      <CreateModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <RestoreModal open={restoreOpen} onClose={() => setRestoreOpen(false)} />
    </div>
  );
}
