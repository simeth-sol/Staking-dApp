import { formatDuration } from "../../lib/formatting";

interface MinTimeLockInfoProps {
  minLockDuration?: string;
  userUnlockTime?: string;
  stakeTimestamp?: string;
  isLoading?: boolean;
}

export default function MinTimeLockInfo({ 
  minLockDuration, 
  userUnlockTime, 
  stakeTimestamp,
  isLoading 
}: MinTimeLockInfoProps) {
  const minDurationSeconds = minLockDuration ? Number(minLockDuration) : 0;
  const userUnlockSeconds = userUnlockTime ? Number(userUnlockTime) : 0;
  const stakeTimestampSeconds = stakeTimestamp ? Number(stakeTimestamp) : 0;
  
  // Check if user meets minimum timelock requirement
  const userHasActiveStake = userUnlockSeconds > 0 && stakeTimestampSeconds > 0;
  
  // Calculate the actual lock duration: current time - stake timestamp + remaining unlock time
  const currentTime = Math.floor(Date.now() / 1000); // Current timestamp in seconds
  const actualLockDuration = userHasActiveStake 
    ? (currentTime - stakeTimestampSeconds) + userUnlockSeconds 
    : 0;
  
  // Check if the actual lock duration meets the minimum requirement
  const meetsMinimumTimelock = actualLockDuration >= minDurationSeconds;
  
  if (isLoading) {
    return (
      <div className="p-2 bg-slate-50 rounded border border-slate-200">
        <h3 className="text-sm font-bold text-slate-800 mb-1">Lock Duration Status</h3>
        <p className="text-slate-600 text-xs">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-2 bg-slate-50 rounded border border-slate-200">
      <h3 className="text-sm font-heading font-bold text-slate-800 mb-2">Lock Duration Status</h3>
      <div className="space-y-1">
        <div className="bg-white rounded p-2 border border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-slate-600 font-medium text-xs">Required Minimum:</span>
            <span className="font-bold text-slate-800 text-xs">
              {formatDuration(minDurationSeconds)}
            </span>
          </div>
        </div>
        
        {userHasActiveStake && (
          <>
            <div className="bg-white rounded p-2 border border-slate-200">
              <div className="flex items-center justify-between flex-wrap gap-1">
                <span className="text-slate-600 font-medium text-xs">Your Lock Duration:</span>
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="font-bold text-slate-800 text-xs">
                    {formatDuration(actualLockDuration)}
                  </span>
                  {meetsMinimumTimelock ? (
                    <span className="text-green-600 text-xs font-semibold bg-green-50 px-1 py-0.5 rounded">
                      Meets requirement
                    </span>
                  ) : (
                    <span className="text-red-600 text-xs font-semibold bg-red-50 px-1 py-0.5 rounded">
                      Below minimum
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded p-2 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 font-medium text-xs">Time Until Unlock:</span>
                <span className="font-bold text-slate-800 text-xs">
                  {formatDuration(userUnlockSeconds)}
                </span>
              </div>
            </div>
          </>
        )}
        
        <div className="bg-indigo-50 rounded p-2 border border-indigo-200">
          <p className="text-slate-700 text-xs">
            <strong className="text-indigo-600">Info:</strong> Stakes must be locked for at least{" "}
            <strong className="text-indigo-600">{formatDuration(minDurationSeconds)}</strong> to earn full rewards. 
            Early withdrawal may incur penalties.
          </p>
        </div>
        
        {userHasActiveStake && !meetsMinimumTimelock && (
          <div className="bg-yellow-50 rounded p-2 border border-yellow-300">
            <p className="text-yellow-800 mb-1 font-medium text-xs">
              <strong className="text-orange-700">Warning:</strong> Your current lock period is below the minimum requirement.
              Consider extending your stake to maximize rewards.
            </p>
            <p className="text-yellow-700 text-xs">
              <strong>Tip:</strong> Staking additional tokens will reset your lock period to the full duration,
              extending your total lock time and maximizing your rewards.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
