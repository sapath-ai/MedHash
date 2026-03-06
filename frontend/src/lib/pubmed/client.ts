export interface PubMedPaper {
  pmid: string;
  title: string;
  abstract: string;
  authors: string[];
  journal: string;
  year: string;
}

export class PubMedClient {
  private readonly baseUrl = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
  
  extractPMID(input: string): string | null {
    const match = input.match(/\d{8}/);
    return match ? match[0] : null;
  }
  
  async fetchPaper(pmid: string): Promise<PubMedPaper> {
    const url = `${this.baseUrl}/efetch.fcgi?db=pubmed&id=${pmid}&retmode=xml`;
    const response = await fetch(url);
    const text = await response.text();
    
    const title = text.match(/<ArticleTitle>(.*?)<\/ArticleTitle>/)?.[1] || 'No title';
    const abstract = text.match(/<AbstractText>(.*?)<\/AbstractText>/s)?.[1]?.replace(/<[^>]*>/g, '') || 'No abstract';
    
    return {
      pmid,
      title,
      abstract,
      authors: [],
      journal: '',
      year: ''
    };
  }
}