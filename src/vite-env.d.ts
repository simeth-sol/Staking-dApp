/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STAKING_CONTRACT_ADDRESS: string
  readonly VITE_STAKING_TOKEN_ADDRESS: string
  readonly VITE_RPC_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
