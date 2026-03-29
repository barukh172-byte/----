import Parser from 'rss-parser';

const parser = new Parser();

export async function scrapeYahooFinance(): Promise<any[]> {
  try {
    // Yahoo Finance Top Stories RSS
    const feed = await parser.parseURL('https://finance.yahoo.com/news/rssindex');
    
    return feed.items.slice(0, 10).map((item, index) => ({
      id: `yahoo-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'Yahoo Finance',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Just now'
    }));
  } catch (error: any) {
    console.error('Error scraping Yahoo Finance:', error.message);
    return [];
  }
}
