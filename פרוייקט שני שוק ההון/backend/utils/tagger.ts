/**
 * Smart Tagger Utility
 * Categorizes news headlines based on content themes and tickers.
 */

export type NewsCategory = 'Markets' | 'Sectors' | 'Stocks' | 'Crypto' | 'All';

const KEYWORDS: Record<Exclude<NewsCategory, 'All'>, string[]> = {
  Crypto: [
    'crypto', 'bitcoin', 'btc', 'eth', 'ethereum', 'solana', 'sol', 'doge', 'binance', 
    'coinbase', 'ledger', 'ripple', 'xrp', 'blockchain', 'halving', 'mining'
  ],
  Stocks: [
    'apple', 'aapl', 'msft', 'microsoft', 'meta', 'facebook', 'nvda', 'nvidia', 
    'tsla', 'tesla', 'amzn', 'amazon', 'goog', 'google', 'alphabet', 'stock', 
    'shares', 'earnings', 'ipo', 'dividend', 'ceo', 'revenue'
  ],
  Markets: [
    'fed', 'federal reserve', 'interest rates', 'inflation', 'cpi', 'gdp', 'recession', 
    'treasuries', 'yield', 's&p', 'nasdaq', 'dow jones', 'spy', 'qqq', 'market', 
    'wall street', 'analyst', 'forecast', 'economy'
  ],
  Sectors: [
    'energy', 'oil', 'gas', 'fintech', 'bank', 'banking', 'healthcare', 'pharma', 
    'retail', 'consumer', 'real estate', 'housing', 'semiconductor', 'utilities'
  ]
};

export function tagNewsItem(title: string, currentCategory?: string): string {
  const lowerTitle = title.toLowerCase();
  
  // If explicitly tagged by the source, respect that first if it matches our types
  if (currentCategory && Object.keys(KEYWORDS).includes(currentCategory)) {
    return currentCategory;
  }

  // Check for keywords
  for (const [category, keywords] of Object.entries(KEYWORDS)) {
    if (keywords.some(word => lowerTitle.includes(word))) {
      return category;
    }
  }

  // Fallback to Markets for financial news or Stocks
  return 'Markets';
}
