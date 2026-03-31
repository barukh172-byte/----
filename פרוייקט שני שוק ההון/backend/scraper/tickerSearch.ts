import Parser from 'rss-parser';
import axios from 'axios';

const parser = new Parser();

export async function scrapeTickerNews(symbol: string): Promise<any[]> {
  try {
    const uppercaseSymbol = symbol.toUpperCase();
    
    // 1. Google News Search RSS (Global & Ticker specific)
    const googleUrl = `https://news.google.com/rss/search?q=${uppercaseSymbol}+stock&hl=en-US&gl=US&ceid=US:en`;
    
    // 2. Yahoo Finance Ticker RSS (Official Ticker feed)
    const yahooUrl = `https://feeds.finance.yahoo.com/rss/2.0/headline?s=${uppercaseSymbol}&region=US&lang=en-US`;
    
    const [googleFeed, yahooFeed] = await Promise.all([
      parser.parseURL(googleUrl),
      parser.parseURL(yahooUrl)
    ]);
    
    const googleItems = googleFeed.items.map((item, index) => ({
      id: `ticker-google-${uppercaseSymbol}-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'Google News Search',
      category: 'Stocks',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Deep Search'
    }));

    const yahooItems = yahooFeed.items.map((item, index) => ({
      id: `ticker-yahoo-${uppercaseSymbol}-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'Yahoo Finance Ticker',
      category: 'Stocks',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Deep Search'
    }));

    // Combine and deduplicate by title/link
    const combined = [...yahooItems, ...googleItems];
    const unique = Array.from(new Map(combined.map(i => [i.link, i])).values());
    
    return unique;
  } catch (error: any) {
    console.error(`Error in Deep Ticker Search for ${symbol}:`, error.message);
    return [];
  }
}
