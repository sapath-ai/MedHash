import { PubMedPaper } from '../../types/pubmed';

export function formatAuthors(authors: string[], maxAuthors: number = 5): string {
  if (!authors || authors.length === 0) return 'No authors listed';
  
  if (authors.length <= maxAuthors) {
    return authors.join(', ');
  }
  
  const displayed = authors.slice(0, maxAuthors).join(', ');
  return `${displayed} et al.`;
}

export function formatCitation(paper: PubMedPaper): string {
  const authors = formatAuthors(paper.authors, 3);
  return `${authors} (${paper.year}). ${paper.title}. ${paper.journal}. PMID: ${paper.pmid}`;
}

export function isValidPMID(pmid: string): boolean {
  return /^\d{1,8}$/.test(pmid);
}