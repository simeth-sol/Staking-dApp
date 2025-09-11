import { useState } from "react";
import { useAccount } from 'wagmi';
import { useUserStakingData } from "../../hooks/useUserStakingData";

export default function WithdrawForm({ onWithdraw }: { onWithdraw: (amount: string) => Promise<void> }) {
  const [amount, setAmount] = useState("");
  const { address } = useAccount();
  const { unlockTime } = useUserStakingData(address);
  const stillLocked = Number(unlockTime.data ?? 0) > 0;

  return (
    <div className="p-2 bg-slate-50 rounded border border-slate-200">
      <h2 className="text-sm font-heading font-bold mb-2 text-slate-800">Withdraw Tokens</h2>
      <div className="mb-2">
        <input
          type="number"
          placeholder="Enter amount to withdraw"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 border border-slate-300 rounded text-slate-800 placeholder-slate-500 focus:border-orange-500 transition-all duration-200 font-medium text-sm bg-white"
        />
      </div>
      <button
        disabled={stillLocked}
        onClick={() => onWithdraw(amount)}
        className={`w-full px-2 py-1.5 font-medium text-xs rounded transition-all duration-200 ${
          stillLocked 
            ? "bg-slate-400 text-slate-200 cursor-not-allowed" 
            : "bg-orange-600 hover:bg-orange-700 text-white"
        }`}
      >
        {stillLocked ? "Tokens Locked" : "Withdraw"}
      </button>
      {stillLocked && (
        <div className="mt-2 bg-amber-50 rounded p-2 border border-amber-200">
          <p className="text-amber-800 text-xs font-medium">
            Your tokens are still locked. Please wait until the unlock time to withdraw.
          </p>
        </div>
      )}
    </div>
  );
}
