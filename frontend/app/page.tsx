'use client';

import { useState } from 'react';
import PubMedInput from '../src/components/blocks/PubMedInput';
import SummaryTabs from '../src/components/blocks/SummaryTabs';
import VerifyButton from '../src/components/blocks/VerifyButton';
import { PubMedClient } from '../src/lib/pubmed/client';
import SummarizerService from '../src/lib/ai/summarizer';
import { blockchainService } from '../src/lib/blockchain/web3';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [paper, setPaper] = useState<any>(null);
  const [summaries, setSummaries] = useState<any>(null);
  const [hash, setHash] = useState<string>('');
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');

  const connectWallet = async () => {
    try {
      const address = await blockchainService.connect();
      setWalletConnected(true);
      setWalletAddress(address);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Please install MetaMask to use blockchain features');
    }
  };

  const handleFetch = async (pmid: string) => {
    setLoading(true);
    try {
      const client = new PubMedClient();
      const paperData = await client.fetchPaper(pmid);
      setPaper(paperData);
      
      const summarizer = await SummarizerService.getInstance();
      const summaryData = await summarizer.generateAllSummaries(paperData.abstract);
      setSummaries(summaryData);
      
      const mockHash = '0x' + Math.random().toString(16).substring(2, 10);
      setHash(mockHash);
      
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to fetch paper. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!walletConnected) {
      await connectWallet();
    }
    
    if (!paper || !summaries) {
      alert('Please fetch a paper and generate summaries first');
      return;
    }
    
    try {
      const result = await blockchainService.storeProof(
        paper.pmid,
        'patient',
        hash
      );
      
      alert(`✅ Verified! Transaction: ${result.txHash}`);
      
    } catch (error) {
      console.error('Verification error:', error);
      alert('Failed to verify on blockchain');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto py-4 px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">MedHash</h1>
              <p className="text-gray-600">Trust, but verify. We built the verify part.</p>
            </div>
            <div className="flex items-center gap-4">
              {!walletConnected ? (
                <button
                  onClick={connectWallet}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Connect Wallet
                </button>
              ) : (
                <span className="text-sm text-gray-600">
                  🔗 {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-12 px-4">
        {!paper ? (
          <div className="max-w-3xl mx-auto mt-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Medical Research, Verified
              </h2>
              <p className="text-lg text-gray-600">
                Enter any PubMed paper to get AI-powered summaries with blockchain proof
              </p>
            </div>
            <PubMedInput onFetch={handleFetch} />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{paper.title}</h2>
              <p className="text-sm text-gray-600 mb-3">PMID: {paper.pmid}</p>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">Generating AI summaries...</p>
              </div>
            ) : (
              summaries && (
                <>
                  <SummaryTabs summaries={summaries} />
                  <VerifyButton 
                    pmid={paper.pmid} 
                    summaryHash={hash}
                    onVerify={handleVerify}
                  />
                </>
              )
            )}
          </div>
        )}
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 text-center text-sm text-gray-500">
          <p>⚠️ For educational purposes only. Always consult a healthcare provider.</p>
        </div>
      </footer>
    </div>
  );
}