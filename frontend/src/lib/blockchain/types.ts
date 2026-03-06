export interface TransactionReceipt {
  success: boolean;
  txHash: string;
  blockNumber: number;
  timestamp: string;
}

export interface VerificationResult {
  verified: boolean;
  timestamp: string | null;
}

export interface Proof {
  hash: string;
  timestamp: number;
  pmid: string;
  summaryType: string;
}