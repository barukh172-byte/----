import Parser from 'rss-parser';

const parser = new Parser();

export async function scrapeCryptoNews(): Promise<any[]> {
  try {
    // CoinDesk Main RSS Feed
    const url = 'https://www.coindesk.com/arc/outboundfeeds/rss/';
    const feed = await parser.parseURL(url);
    
    return feed.items.map((item, index) => ({
      id: `coindesk-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'CoinDesk',
      category: 'Crypto',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Crypto Hub'
    }));
  } catch (error: any) {
    console.error('Error scraping CoinDesk:', error.message);
    return [];
  }
}
