import { useMemo, useState, useEffect, useRef } from "react";
import { useAccount } from 'wagmi';
import { useUserStakingData } from "../../hooks/useUserStakingData";
import { useStakingActions } from "../../hooks/useStakingActions";
import { formatTokenAmount } from "../../lib/formatting";

export default function StakeForm({ onStake }: { onStake: (amount: string) => Promise<void> }) {
  const [amount, setAmount] = useState("");
  const [recentlyApproved, setRecentlyApproved] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const previousApprovalPending = useRef(false);
  const { address, isConnected } = useAccount();
  const { token } = useUserStakingData(address);
  const { approve, stake, error: txError } = useStakingActions();

  const amountBigInt = useMemo(() => {
    try {
      if (!amount) return 0n;
      return BigInt(amount);
    } catch {
      return 0n;
    }
  }, [amount]);

  const hasAllowance = useMemo(() => {
    if (!token.allowance) return false;
    return token.allowance >= amountBigInt && amountBigInt > 0n;
  }, [token.allowance, amountBigInt]);

  // Monitor approval completion to trigger delay
  useEffect(() => {
    // Check if approval just completed (was pending, now not pending, and we have allowance)
    if (previousApprovalPending.current && !approve.isPending && hasAllowance && amountBigInt > 0n && !recentlyApproved) {
      // Approval just completed, start countdown
      setRecentlyApproved(true);
      setCountdown(5);
      
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setRecentlyApproved(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      // Cleanup function
      return () => clearInterval(timer);
    }
    
    // Update the ref to track the current pending state
    previousApprovalPending.current = approve.isPending;
  }, [approve.isPending, hasAllowance, amountBigInt, recentlyApproved]);

  const handleApprove = async () => {
    if (amountBigInt === 0n) return;
    await approve.write?.(amountBigInt);
  };

  return (
    <div className="p-2 bg-slate-50 rounded border border-slate-200">
      <h2 className="text-sm font-heading font-bold mb-2 text-slate-800">Stake Tokens</h2>
      <div className="mb-2">
        <input
          type="number"
          placeholder="Enter amount to stake"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 border border-slate-300 rounded text-slate-800 placeholder-slate-500 focus:border-blue-500 transition-all duration-200 font-medium text-sm bg-white"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
        <button
          disabled={!isConnected || amountBigInt === 0n || approve.isPending}
          onClick={handleApprove}
          className={`px-2 py-1.5 rounded font-medium text-xs transition-all duration-200 ${
            !isConnected || amountBigInt === 0n || approve.isPending
              ? "bg-slate-400 text-slate-200 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700 text-white"
          }`}
        >
          {approve.isPending ? "Approving..." : "Approve"}
        </button>

        <button
          disabled={!isConnected || !hasAllowance || stake.isPending || recentlyApproved}
          onClick={() => onStake(amount)}
          className={`px-2 py-1.5 rounded font-medium text-xs transition-all duration-200 ${
            !isConnected || !hasAllowance || stake.isPending || recentlyApproved
              ? "bg-slate-400 text-slate-200 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {stake.isPending 
            ? "Staking..." 
            : recentlyApproved 
              ? `Wait ${countdown}s` 
              : hasAllowance 
                ? "Stake" 
                : "Stake (needs allowance)"
          }
        </button>
      </div>

      <div className="bg-white rounded p-2 space-y-1 border border-slate-200">
        <div className="flex justify-between items-center">
          <span className="font-medium text-slate-700 text-xs">Allowance:</span>
          <span className="font-semibold text-slate-800 text-xs">
            {token.isLoading ? "Loading..." : formatTokenAmount(token.allowance, token.decimals)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium text-slate-700 text-xs">Balance:</span>
          <span className="font-semibold text-slate-800 text-xs">
            {token.isLoading ? "Loading..." : formatTokenAmount(token.balance, token.decimals)}
          </span>
        </div>
        {token.error && (
          <p className="text-red-600 font-medium text-xs bg-red-50 p-1 rounded border border-red-200">
            Error: {token.error}
          </p>
        )}
        {txError && (
          <p className="text-red-600 font-medium text-xs bg-red-50 p-1 rounded border border-red-200">
            Transaction Error: {txError.message || String(txError)}
          </p>
        )}
      </div>
    </div>
  );
}
