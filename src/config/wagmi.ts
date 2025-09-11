// import { getDefaultConfig } from '@rainbow-me/rainbowkit';
// import {
//   mainnet,
//   polygon,
//   optimism,
//   arbitrum,
//   base,
//   sepolia,
//   polygonMumbai,
//   optimismSepolia,
//   arbitrumSepolia,
//   baseSepolia,
// } from 'wagmi/chains';

// const projectId = import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID || 'demo-project-id';

// export const config = getDefaultConfig({
//   appName: 'Staking dApp',
//   projectId,
//   chains: [
//     // Since you're using Sepolia, put it first for better UX
//     sepolia,
//     mainnet,
//     polygon,
//     optimism,
//     arbitrum,
//     base,
//     ...(import.meta.env.VITE_ENABLE_TESTNETS === 'true'
//       ? [polygonMumbai, optimismSepolia, arbitrumSepolia, baseSepolia]
//       : []),
//   ],
//   ssr: false,
// });
