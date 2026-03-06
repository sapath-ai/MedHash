import { BrowserProvider, Contract } from 'ethers';
import MedHashABI from './MedHashABI.json';

// Default local Hardhat address - we'll update this after deployment
const CONTRACT_ADDRESS = '0x5FbDB2315678afecb367f032d93F642f64180aa3';

export class BlockchainService {
  private provider: BrowserProvider | null = null;
  private contract: Contract | null = null;
  private signerAddress: string = '';

  constructor() {
    // Don't throw error in constructor - wait for connect()
    if (typeof window !== 'undefined' && window.ethereum) {
      this.provider = new BrowserProvider(window.ethereum);
    }
  }

  async connect(): Promise<string> {
    try {
      if (!window.ethereum) {
        throw new Error('Please install MetaMask to use blockchain features');
      }
      
      if (!this.provider) {
        this.provider = new BrowserProvider(window.ethereum);
      }
      
      const signer = await this.provider.getSigner();
      this.signerAddress = await signer.getAddress();
      this.contract = new Contract(CONTRACT_ADDRESS, MedHashABI, signer);
      
      return this.signerAddress;
    } catch (error) {
      console.error('Connection error:', error);
      throw error;
    }
  }

  async storeProof(pmid: string, summaryType: string, summaryHash: string) {
    try {
      if (!this.contract) {
        await this.connect();
      }
      
      const tx = await this.contract!.storeProof(pmid, summaryType, summaryHash);
      const receipt = await tx.wait();
      
      return {
        success: true,
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Store error:', error);
      throw error;
    }
  }

  async verifyProof(pmid: string, summaryType: string, summaryHash: string) {
    try {
      if (!this.contract) {
        await this.connect();
      }
      
      const result = await this.contract!.verifyProof(pmid, summaryType, summaryHash);
      
      return {
        verified: result[0],
        timestamp: result[1] ? new Date(Number(result[1]) * 1000).toISOString() : null
      };
    } catch (error) {
      console.error('Verify error:', error);
      throw error;
    }
  }

  isConnected(): boolean {
    return this.contract !== null;
  }

  getSignerAddress(): string {
    return this.signerAddress;
  }
}

export const blockchainService = new BlockchainService();