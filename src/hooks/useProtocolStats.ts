import { useState, useEffect, useCallback, useMemo } from 'react';
import { usePublicClient } from 'wagmi';
import { getContract } from 'viem';
import { STAKING_CONTRACT_ADDRESS, STAKING_CONTRACT_ABI } from "../config/ABI";

export function useProtocolStats() {
  const publicClient = usePublicClient();
  const [data, setData] = useState({
    totalStaked: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    rewardRate: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    minLockDuration: { data: undefined as bigint | undefined, isLoading: false, error: null as string | null },
    apr: { data: 0, isLoading: false, error: null as string | null }
  });

  const fetchData = useCallback(async () => {
    if (!publicClient) {
      setData(prev => ({
        ...prev,
        totalStaked: { ...prev.totalStaked, isLoading: false },
        rewardRate: { ...prev.rewardRate, isLoading: false },
        minLockDuration: { ...prev.minLockDuration, isLoading: false },
        apr: { ...prev.apr, isLoading: false }
      }));
      return;
    }

    try {
      setData(prev => ({
        ...prev,
        totalStaked: { ...prev.totalStaked, isLoading: true, error: null },
        rewardRate: { ...prev.rewardRate, isLoading: true, error: null },
        minLockDuration: { ...prev.minLockDuration, isLoading: true, error: null },
        apr: { ...prev.apr, isLoading: true, error: null }
      }));

      const stakingContract = getContract({
        address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
        abi: STAKING_CONTRACT_ABI,
        client: publicClient
      });

      // Fetch protocol stats in parallel
      const [totalStaked, rewardRate, minLockDuration] = await Promise.all([
        stakingContract.read.totalStaked(),
        stakingContract.read.currentRewardRate(),
        stakingContract.read.minLockDuration()
      ]);

      // Calculate APR - assuming rewardRate is in basis points per year
      // If rewardRate is 4000 (40%), divide by 100 to get percentage
      const apr = rewardRate ? (Number(rewardRate) / 100) : 0;

      setData({
        totalStaked: { data: totalStaked as bigint, isLoading: false, error: null },
        rewardRate: { data: rewardRate as bigint, isLoading: false, error: null },
        minLockDuration: { data: minLockDuration as bigint, isLoading: false, error: null },
        apr: { data: apr, isLoading: false, error: null }
      });
    } catch (error: any) {
      console.error('Error fetching protocol stats:', error);
      setData(prev => ({
        ...prev,
        totalStaked: { ...prev.totalStaked, isLoading: false, error: error.message },
        rewardRate: { ...prev.rewardRate, isLoading: false, error: error.message },
        minLockDuration: { ...prev.minLockDuration, isLoading: false, error: error.message },
        apr: { ...prev.apr, isLoading: false, error: error.message }
      }));
    }
  }, [publicClient]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Set up polling every 5 minutes (300 seconds) to reduce UI refreshing
  useEffect(() => {
    const interval = setInterval(fetchData, 300000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Memoize return values to prevent unnecessary re-renders
  return useMemo(() => ({
    totalStaked: data.totalStaked,
    rewardRate: data.rewardRate,
    minLockDuration: data.minLockDuration,
    apr: data.apr,
    refetch: fetchData
  }), [data.totalStaked, data.rewardRate, data.minLockDuration, data.apr, fetchData]);
}