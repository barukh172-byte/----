import Parser from 'rss-parser';

const parser = new Parser();

export async function scrapeGoogleNews(): Promise<any[]> {
  try {
    // RSS Feed for Finance news from the last 24h
    const feed = await parser.parseURL('https://news.google.com/rss/search?q=when:1d+finance&hl=en-US&gl=US&ceid=US:en');
    
    return feed.items.slice(0, 10).map((item, index) => ({
      id: `google-${index}-${Date.now()}`,
      title: item.title,
      link: item.link,
      source: 'Google News',
      timestamp: item.pubDate ? new Date(item.pubDate).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }) : 'Just now'
    }));
  } catch (error: any) {
    console.error('Error scraping Google News:', error.message);
    return [];
  }
}
