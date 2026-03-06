'use client';

import { useState } from 'react';
import { PubMedClient } from '../../lib/pubmed/client';
import { isValidPMID } from '../../lib/pubmed/utils';

export default function PubMedInput({ onFetch }: { onFetch: (pmid: string) => void }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const client = new PubMedClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const pmid = client.extractPMID(input);
    
    if (!pmid || !isValidPMID(pmid)) {
      setError('Invalid PubMed URL or PMID');
      return;
    }

    setLoading(true);
    try {
      await onFetch(pmid);
    } catch (err) {
      setError('Failed to fetch paper');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter PubMed URL or PMID (e.g., 38277423)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
          disabled={loading}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Fetching...' : 'Fetch Paper'}
        </button>
      </form>
    </div>
  );
}
