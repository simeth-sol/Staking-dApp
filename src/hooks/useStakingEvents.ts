import { useEffect } from "react";
import { usePublicClient } from 'wagmi';
import {  STAKING_CONTRACT_ADDRESS,STAKING_CONTRACT_ABI } from "../config/ABI";

type UseStakingEventsOptions = {
  userAddress?: string;
  onAnyEvent?: () => void;
};

/**
 * Subscribes to staking contract events and triggers a callback to refresh UI.
 */
export function useStakingEvents({ userAddress, onAnyEvent }: UseStakingEventsOptions) {
  const publicClient = usePublicClient();

  useEffect(() => {
    if (!publicClient || !onAnyEvent) return;

    const unsubscribeFunctions: (() => void)[] = [];

    // Watch for Staked events
    const unwatchStaked = publicClient.watchContractEvent({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_CONTRACT_ABI,
      eventName: 'Staked',
      onLogs: () => onAnyEvent()
    });
    unsubscribeFunctions.push(unwatchStaked);

    // Watch for Withdrawn events
    const unwatchWithdrawn = publicClient.watchContractEvent({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_CONTRACT_ABI,
      eventName: 'Withdrawn',
      onLogs: () => onAnyEvent()
    });
    unsubscribeFunctions.push(unwatchWithdrawn);

    // Watch for RewardsClaimed events
    const unwatchRewardsClaimed = publicClient.watchContractEvent({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_CONTRACT_ABI,
      eventName: 'RewardsClaimed',
      onLogs: () => onAnyEvent()
    });
    unsubscribeFunctions.push(unwatchRewardsClaimed);

    // Watch for EmergencyWithdrawn events
    const unwatchEmergencyWithdrawn = publicClient.watchContractEvent({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_CONTRACT_ABI,
      eventName: 'EmergencyWithdrawn',
      onLogs: () => onAnyEvent()
    });
    unsubscribeFunctions.push(unwatchEmergencyWithdrawn);

    return () => {
      // Unsubscribe from all events
      unsubscribeFunctions.forEach(unsubscribe => unsubscribe());
    };
  }, [publicClient, userAddress, onAnyEvent]);
}