# Wallet Connection Troubleshooting Guide

## ✅ Fixed Issues
- **Missing wagmi config file** - ✅ RESOLVED
- **Syntax errors in hooks** - ✅ RESOLVED  
- **Missing CSS imports** - ✅ RESOLVED

## 🔍 Common Wallet Connection Issues & Solutions

### 1. **Browser Issues**
```bash
# Clear browser cache and cookies
# Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
# Try incognito/private mode
```

### 2. **Network Issues**
- Make sure you're on the **Sepolia testnet** (your contracts are deployed there)
- Check if MetaMask is connected to Sepolia
- Your RPC URL: `https://eth-sepolia.g.alchemy.com/v2/_UsybjK1RuYQGzqTIQmyPdBUOLVviAJm`

### 3. **Browser Console Errors**
Open Developer Tools (F12) and check for:
- Red errors in Console tab
- Network tab for failed requests
- Any CORS errors

### 4. **MetaMask Issues**
- Update MetaMask to latest version
- Disconnect and reconnect wallet
- Reset MetaMask connection for localhost:5173

### 5. **Environment Variables**
Your current setup (✅ looks good):
```
VITE_WALLET_CONNECT_PROJECT_ID=cd3f68fbd507ae330ba29232540fa0df
VITE_ENABLE_TESTNETS=true
VITE_STAKING_CONTRACT_ADDRESS=0xDcb12961Bf8A6c138368f8966ACAA6909832f5e3
VITE_STAKING_TOKEN_ADDRESS=0x82302DD3d22F7d1db0642B44e035b75CF876C2F8
```

## 🚀 Testing Steps

1. **Start Development Server**
   ```bash
   npm run dev
   ```

2. **Open Browser**
   - Go to: http://localhost:5173/
   - Check for any console errors

3. **Test Wallet Connection**
   - Click the "Connect Wallet" button
   - Try different wallets (MetaMask, WalletConnect, etc.)
   - Check if Sepolia network is suggested/selected

## 🆘 If Still Not Working

Please check browser console and share:
1. Any red error messages
2. Network requests that are failing
3. Which wallet you're trying to connect with
4. Current MetaMask network

## 📋 Quick Debug Checklist
- [ ] npm run dev is running without errors
- [ ] Browser console shows no red errors  
- [ ] MetaMask is installed and updated
- [ ] Connected to Sepolia testnet
- [ ] Tried hard refresh (Ctrl+F5)
- [ ] Tried incognito mode
