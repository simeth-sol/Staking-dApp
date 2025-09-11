import { formatTokenAmount } from "../../lib/formatting";

export default function StatsDisplay({ stats }: { stats: { totalStaked?: string; apr?: string; rewardRate?: string } }) {

  console.log("Stats in StatsDisplay:", stats);
  return (
    <div className="p-2 bg-slate-50 rounded border border-slate-200">
      <h2 className="text-sm font-heading font-bold mb-2 text-slate-800">Protocol Stats</h2>
      <div className="space-y-1">
        <div className="bg-white rounded p-2 border border-slate-200">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium text-xs">Total Staked:</span>
            <span className="text-slate-800 font-bold text-xs">
              {stats.totalStaked ? formatTokenAmount(BigInt(stats.totalStaked), 18) : "0"}
            </span>
          </div>
        </div>
        
        <div className="bg-green-50 rounded p-2 border border-green-200">
          <div className="flex justify-between items-center">
            <span className="text-green-700 font-medium text-xs">Annual Percentage Rate:</span>
            <span className="text-green-600 font-bold text-xs">{stats.apr ?? "0"}%</span>
          </div>
        </div>
        
        <div className="bg-white rounded p-2 border border-slate-200">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium text-xs">Reward Rate:</span>
            <span className="text-slate-800 font-bold text-xs">
              {stats.rewardRate ? formatTokenAmount(BigInt(stats.rewardRate), 18) : "0"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
