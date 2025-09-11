import Layout from "./components/Layout/index";
import StakeForm from "./components/StakeForm/index";
import WithdrawForm from "./components/WithdrawForm/index";
import StatsDisplay from "./components/StatsDisplay/index";
import UserInfo from "./components/UserInfo/index";
import MinTimeLockInfo from "./components/MinTimeLockInfo/index";
import { useAccount } from 'wagmi';
import { useProtocolStats } from "./hooks/useProtocolStats";
import { useUserStakingData } from "./hooks/useUserStakingData";
import { useStakingActions } from "./hooks/useStakingActions";
import { useStakingEvents } from "./hooks/useStakingEvents";

function App() {
  const { address } = useAccount();

  const { totalStaked, rewardRate, minLockDuration, apr } = useProtocolStats();
  const { stakes, pendingRewards, unlockTime, stakeTimestamp, refetch } = useUserStakingData(address);

  const { stake, withdraw, claimRewards, emergencyWithdraw } = useStakingActions();

  useStakingEvents({ userAddress: address || undefined, onAnyEvent: () => refetch() });

  return (
    <Layout>
      {/* <div className="flex flex-col gap-6 p-6"> */}

        {/* Stats */}
        <StatsDisplay
          stats={{
            totalStaked: totalStaked.data?.toString() ?? "0",
            apr: apr.data?.toString() ?? "0",
            rewardRate: rewardRate.data?.toString() ?? "0",
          }}
        />

        {/* User Info */}
        <UserInfo
          user={{
            stakedAmount: stakes.data?.toString() ?? "0",
            pendingRewards: pendingRewards.data?.toString() ?? "0",
            unlockTime: unlockTime.data?.toString() ?? "0",
          }}
        />

        {/* Minimum Timelock Info */}
        <MinTimeLockInfo
          minLockDuration={minLockDuration.data?.toString()}
          userUnlockTime={unlockTime.data?.toString()}
          stakeTimestamp={stakeTimestamp.data?.toString()}
          isLoading={minLockDuration.isLoading || unlockTime.isLoading || stakeTimestamp.isLoading}
        />

        {/* Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {/* Stake */}
          <StakeForm
            onStake={async (amount: string) => {
              try {
                const parsed = BigInt(amount);
                await stake.write?.(parsed);
              } catch {
                alert("Invalid stake amount");
              }
            }}
          />

          {/* Withdraw */}
          <WithdrawForm
            onWithdraw={async (amount: string) => {
              try {
                const parsed = BigInt(amount);
                await withdraw.write?.(parsed);
              } catch {
                alert("Invalid withdraw amount");
              }
            }}
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded p-2 border border-slate-200">
          <h3 className="text-sm font-heading font-bold text-slate-800 mb-2">Quick Actions</h3>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={async () => await claimRewards.write?.()}
              className="flex-1 px-2 py-1.5 bg-green-600 hover:bg-green-700 text-white font-medium text-xs rounded transition-all duration-200"
            >
              Claim Rewards
            </button>

            <button
              onClick={async () => await emergencyWithdraw.write?.()}
              className="flex-1 px-2 py-1.5 bg-red-600 hover:bg-red-700 text-white font-medium text-xs rounded transition-all duration-200"
            >
              Emergency Withdraw
            </button>
          </div>
        </div>
      {/* </div> */}
    </Layout>
  );
}


export default App;
