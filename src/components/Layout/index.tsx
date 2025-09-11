import React from "react";
import WalletConnect from "../WalletConnect";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-2 py-1.5 flex justify-between items-center">
          <h1 className="text-base font-heading font-bold text-blue-600">
            StakewithCisco
          </h1>
          <WalletConnect />
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-2 py-2">
        <div className="space-y-2">
          {children}
        </div>
      </main>
      <footer className="mt-4 py-2 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-2 text-center">
          <p className="text-slate-600 text-xs font-medium">
            © 2024 StakewithCisco. Built for DeFi.
          </p>
        </div>
      </footer>
    </div>
  );
}
