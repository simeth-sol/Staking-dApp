import { useWriteContract } from 'wagmi';
import {
  STAKING_CONTRACT_ADDRESS,
  STAKING_CONTRACT_ABI,
  STAKING_TOKEN_ADDRESS,
  STAKING_TOKEN_ABI,
} from "../config/ABI";

export function useStakingActions() {
  const { writeContract, isPending, error } = useWriteContract();

  const approve = {
    write: async (amount: bigint) => {
      return writeContract({
        address: STAKING_TOKEN_ADDRESS as `0x${string}`,
        abi: STAKING_TOKEN_ABI,
        functionName: 'approve',
        args: [STAKING_CONTRACT_ADDRESS as `0x${string}`, amount]
      });
    },
    isPending,
    error,
  };

  const stake = {
    write: async (amount: bigint) => {
      return writeContract({
        address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
        abi: STAKING_CONTRACT_ABI,
        functionName: 'stake',
        args: [amount]
      });
    },
    isPending,
    error,
  };

  const withdraw = {
    write: async (amount: bigint) => {
      return writeContract({
        address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
        abi: STAKING_CONTRACT_ABI,
        functionName: 'withdraw',
        args: [amount]
      });
    },
    isPending,
    error,
  };

  const claimRewards = {
    write: async () => {
      return writeContract({
        address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
        abi: STAKING_CONTRACT_ABI,
        functionName: 'claimRewards',
        args: []
      });
    },
    isPending,
    error,
  };

  const emergencyWithdraw = {
    write: async () => {
      return writeContract({
        address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
        abi: STAKING_CONTRACT_ABI,
        functionName: 'emergencyWithdraw',
        args: []
      });
    },
    isPending,
    error,
  };

  return { 
    approve, 
    stake, 
    withdraw, 
    claimRewards, 
    emergencyWithdraw, 
    isPending, 
    error
  };
}