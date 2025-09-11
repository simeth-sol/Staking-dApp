import { useState, useEffect, useCallback, useMemo } from 'react';
import { usePublicClient } from 'wagmi';
import { getContract } from 'viem';
import { STAKING_CONTRACT_ADDRESS, STAKING_CONTRACT_ABI, STAKING_TOKEN_ADDRESS, STAKING_TOKEN_ABI } from "../config/ABI";

export function useUserStakingData(userAddress: string | undefined) {
  const publicClient = usePublicClient();
  const [data, setData] = useState({
    stakes: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    pendingRewards: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    unlockTime: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    stakeTimestamp: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    token: {
      balance: undefined as bigint | undefined,
      allowance: undefined as bigint | undefined,
      decimals: undefined as number | undefined,
      isLoading: false,
      error: null as string | null,
    }
  });

  const fetchData = useCallback(async () => {
    if (!publicClient || !userAddress) {
      setData(prev => ({
        ...prev,
        stakes: { ...prev.stakes, isLoading: false },
        pendingRewards: { ...prev.pendingRewards, isLoading: false },
        unlockTime: { ...prev.unlockTime, isLoading: false },
        stakeTimestamp: { ...prev.stakeTimestamp, isLoading: false },
        token: { ...prev.token, isLoading: false }
      }));
      return;
    }

    try {
      setData(prev => ({
        ...prev,
        stakes: { ...prev.stakes, isLoading: true, error: null },
        pendingRewards: { ...prev.pendingRewards, isLoading: true, error: null },
        unlockTime: { ...prev.unlockTime, isLoading: true, error: null },
        stakeTimestamp: { ...prev.stakeTimestamp, isLoading: true, error: null },
        token: { ...prev.token, isLoading: true, error: null }
      }));

      const stakingContract = getContract({
        address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
        abi: STAKING_CONTRACT_ABI,
        client: publicClient
      });
      
      const tokenContract = getContract({
        address: STAKING_TOKEN_ADDRESS as `0x${string}`,
        abi: STAKING_TOKEN_ABI,
        client: publicClient
      });

      // Fetch all data in parallel
      const [userInfo, pendingRewards, unlockTime, tokenBalance, allowance, decimals] = await Promise.all([
        stakingContract.read.userInfo([userAddress as `0x${string}`]),
        stakingContract.read.getPendingRewards([userAddress as `0x${string}`]),
        stakingContract.read.getTimeUntilUnlock([userAddress as `0x${string}`]),
        tokenContract.read.balanceOf([userAddress as `0x${string}`]),
        tokenContract.read.allowance([userAddress as `0x${string}`, STAKING_CONTRACT_ADDRESS as `0x${string}`]),
        tokenContract.read.decimals()
      ]);

      setData({
        stakes: { data: (userInfo as bigint[])[0], isLoading: false, error: null },
        pendingRewards: { data: pendingRewards as bigint, isLoading: false, error: null },
        unlockTime: { data: unlockTime as bigint, isLoading: false, error: null },
        stakeTimestamp: { data: (userInfo as bigint[])[1], isLoading: false, error: null }, // lastStakeTimestamp is the second element
        token: {
          balance: tokenBalance as bigint,
          allowance: allowance as bigint,
          decimals: Number(decimals),
          isLoading: false,
          error: null
        }
      });
    } catch (error: any) {
      console.error('Error fetching user data:', error);
      setData(prev => ({
        ...prev,
        stakes: { ...prev.stakes, isLoading: false, error: error.message },
        pendingRewards: { ...prev.pendingRewards, isLoading: false, error: error.message },
        unlockTime: { ...prev.unlockTime, isLoading: false, error: error.message },
        stakeTimestamp: { ...prev.stakeTimestamp, isLoading: false, error: error.message },
        token: { ...prev.token, isLoading: false, error: error.message }
      }));
    }
  }, [publicClient, userAddress]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Set up polling every 3 minutes (180 seconds) to reduce UI refreshing
  useEffect(() => {
    if (!userAddress) return;

    const interval = setInterval(fetchData, 180000);
    return () => clearInterval(interval);
  }, [fetchData, userAddress]);

  // Memoize return values to prevent unnecessary re-renders
  return useMemo(() => ({
    stakes: data.stakes,
    pendingRewards: data.pendingRewards,
    unlockTime: data.unlockTime,
    stakeTimestamp: data.stakeTimestamp,
    token: data.token,
    refetch: fetchData
  }), [data.stakes, data.pendingRewards, data.unlockTime, data.stakeTimestamp, data.token, fetchData]);
}