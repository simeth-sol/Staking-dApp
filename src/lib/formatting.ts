import { ethers } from 'ethers';

/**
 * Format a BigInt token amount with proper decimals
 */
export function formatTokenAmount(amount: bigint | undefined, decimals: number | undefined): string {
  if (amount === undefined || decimals === undefined) return '0';
  
  try {
    const formatted = ethers.formatUnits(amount, decimals);
    const num = parseFloat(formatted);
    
    // Format with appropriate decimal places for token amounts
    if (num === 0) return '0';
    
    // For very small amounts, show with more precision
    if (num < 0.000001) return '< 0.000001';
    if (num < 0.01) return num.toFixed(8);
    
    // For amounts less than 1, show with appropriate precision
    if (num < 1) return num.toFixed(6);
    
    // For amounts 1 and above, show as whole numbers or with minimal decimals
    if (num >= 1000000) {
      // For millions, use compact notation
      const millions = num / 1000000;
      return millions >= 100 ? Math.round(millions) + 'M' : millions.toFixed(1) + 'M';
    }
    
    if (num >= 1000) {
      // For thousands, show as whole numbers
      return Math.round(num).toLocaleString();
    }
    
    if (num >= 100) {
      // For hundreds, show as whole numbers
      return Math.round(num).toString();
    }
    
    if (num >= 1) {
      // For single digits to double digits, show with 1-2 decimal places
      return num.toFixed(2);
    }
    
    return num.toFixed(2);
  } catch (error) {
    console.error('Error formatting token amount:', error);
    return '0';
  }
}

/**
 * Format ETH amount
 */
export function formatETH(amount: bigint | undefined): string {
  if (amount === undefined) return '0';
  
  try {
    const formatted = ethers.formatEther(amount);
    const num = parseFloat(formatted);
    
    if (num === 0) return '0';
    if (num < 0.0001) return '< 0.0001';
    return num.toFixed(4);
  } catch (error) {
    console.error('Error formatting ETH amount:', error);
    return '0';
  }
}

/**
 * Parse token amount from string input
 */
export function parseTokenAmount(amount: string, decimals: number): bigint {
  try {
    return ethers.parseUnits(amount, decimals);
  } catch (error) {
    console.error('Error parsing token amount:', error);
    return 0n;
  }
}

/**
 * Format duration in seconds to human readable format
 */
export function formatDuration(seconds: bigint | number | undefined): string {
  if (seconds === undefined) return '0s';
  
  const totalSeconds = Number(seconds);
  if (totalSeconds <= 0) return '0s';
  
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;
  
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (remainingSeconds > 0 && parts.length < 2) parts.push(`${remainingSeconds}s`);
  
  return parts.length > 0 ? parts.join(' ') : '0s';
}
