import { useEffect, useState } from "react";
import { formatTokenAmount } from "../../lib/formatting";

export default function UserInfo({ user }: { user: { stakedAmount?: string; pendingRewards?: string; unlockTime?: string } }) {
  const [countdown, setCountdown] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const seconds = Number(user.unlockTime ?? 0);
      const d = Math.floor(seconds / 86400);
      const h = Math.floor((seconds % 86400) / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = Math.floor(seconds % 60);
      if (seconds <= 0) setCountdown("Unlocked");
      else setCountdown(`${d}d ${h}h ${m}m ${s}s`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [user.unlockTime]);
  return (
    <div className="p-2 bg-slate-50 rounded border border-slate-200">
      <h2 className="text-sm font-heading font-bold mb-2 text-slate-800">My Dashboard</h2>
      <div className="space-y-1">
        <div className="bg-white rounded p-2 border border-slate-200">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium text-xs">Staked Amount:</span>
            <span className="text-slate-800 font-bold text-xs">
              {user.stakedAmount ? formatTokenAmount(BigInt(user.stakedAmount), 18) : "0"}
            </span>
          </div>
        </div>
        
        <div className="bg-purple-50 rounded p-2 border border-purple-200">
          <div className="flex justify-between items-center">
            <span className="text-purple-700 font-medium text-xs">Pending Rewards:</span>
            <span className="text-purple-600 font-bold text-xs">
              {user.pendingRewards ? formatTokenAmount(BigInt(user.pendingRewards), 18) : "0"}
            </span>
          </div>
        </div>
        
        <div className="bg-white rounded p-2 border border-slate-200">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium text-xs">Unlock Status:</span>
            <span className={`font-bold text-xs ${
              countdown === "Unlocked" ? "text-green-600" : "text-amber-600"
            }`}>
              {countdown}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
