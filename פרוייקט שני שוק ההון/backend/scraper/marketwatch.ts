import Parser from 'rss-parser';

const parser = new Parser();

export async function scrapeMarketWatch(): Promise<any[]> {
  try {
    // MarketWatch Top Stories RSS Feed
    const url = 'https://www.marketwatch.com/rss/topstories';
    const feed = await parser.parseURL(url);
    
    return feed.items.map((item, index) => ({
      id: `marketwatch-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'MarketWatch',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Just now'
    }));
  } catch (error: any) {
    console.error('Error scraping MarketWatch:', error.message);
    return [];
  }
}
