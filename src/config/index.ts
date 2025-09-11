import { STAKING_CONTRACT_ABI } from "./ABI";

export const governanceContractConfig = {
    address: import.meta.env.VITE_STAKING_CONTRACT_ABI,
    abi: STAKING_CONTRACT_ABI,
};
