import Parser from 'rss-parser';

const parser = new Parser();

export async function scrapeCNBC(): Promise<any[]> {
  try {
    // CNBC Finance RSS Feed
    const url = 'https://www.cnbc.com/id/10000664/device/rss/rss.html';
    const feed = await parser.parseURL(url);
    
    return feed.items.map((item, index) => ({
      id: `cnbc-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'CNBC',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Just now'
    }));
  } catch (error: any) {
    console.error('Error scraping CNBC:', error.message);
    return [];
  }
}
