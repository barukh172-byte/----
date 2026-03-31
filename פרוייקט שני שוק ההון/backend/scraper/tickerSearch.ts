import Parser from 'rss-parser';

const parser = new Parser();

export async function scrapeTickerNews(symbol: string): Promise<any[]> {
  try {
    const query = symbol.toUpperCase();
    
    // DETECT CRYPTO: Either ends with -USD or is a common coin
    const isCrypto = query.endsWith('-USD') || 
                    ['BTC', 'ETH', 'SOL', 'DOGE', 'XRP', 'ADA', 'BNB', 'DOT', 'MATIC', 'LINK'].includes(query);
    
    // 1. Google News Search RSS (Professional Query)
    let googleUrl = '';
    if (isCrypto) {
      // Focus on blockchain, crypto news, and decentralization to get high-density results
      const baseCoin = query.replace('-USD', '');
      googleUrl = `https://news.google.com/rss/search?q=%22${baseCoin}%22+crypto+news+blockchain+analysis+market&hl=en-US&gl=US&ceid=US:en`;
    } else {
      // Focus on stock market and finance
      googleUrl = `https://news.google.com/rss/search?q=%22${query}%22+stock+market+finance+analysis&hl=en-US&gl=US&ceid=US:en`;
    }
    
    // 2. Yahoo Finance Ticker RSS (Direct Official Headlines)
    const yahooUrl = `https://feeds.finance.yahoo.com/rss/2.0/headline?s=${query}&region=US&lang=en-US`;
    
    const [googleFeed, yahooFeed] = await Promise.all([
      parser.parseURL(googleUrl),
      parser.parseURL(yahooUrl)
    ]).catch(err => {
      console.warn(`Partial failure in Deep Search for ${query}:`, err.message);
      return [ { items: [] }, { items: [] } ];
    });
    
    const googleItems = googleFeed.items.map((item, index) => ({
      id: `ticker-google-${query}-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'Deep Intelligence',
      category: isCrypto ? 'Crypto' : 'Stocks', // ENRICHED CATEGORY DETECTION
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Deep Search'
    }));

    const yahooItems = yahooFeed.items.map((item, index) => ({
      id: `ticker-yahoo-${query}-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'Market Ticker',
      category: isCrypto ? 'Crypto' : 'Stocks',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Deep Search'
    }));

    // Combine and deduplicate by title/link
    const combined = [...yahooItems, ...googleItems];
    const unique = Array.from(new Map(combined.map(i => [i.link, i])).values());
    
    return unique.slice(0, 50);
  } catch (error: any) {
    console.error(`Error in Deep Ticker Search for ${symbol}:`, error.message);
    return [];
  }
}
