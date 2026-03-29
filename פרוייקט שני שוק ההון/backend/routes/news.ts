import express from 'express';
import { scrapeGoogleNews } from '../scraper/googleNews';
import { scrapeYahooFinance } from '../scraper/yahooFinance';
import NodeCache from 'node-cache';

const router = express.Router();
const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes

// GET /api/news
router.get('/', async (req, res) => {
  try {
    const cachedNews = cache.get('latest_news_v2');
    if (cachedNews) {
      res.json({ success: true, count: (cachedNews as any[]).length, data: cachedNews, cached: true });
      return;
    }

    // Parallel scraping for US News
    const [googleNews, yahooFinance] = await Promise.all([
      scrapeGoogleNews(),
      scrapeYahooFinance()
    ]);
    
    // Combine and shuffle slightly
    const combinedNews = [...googleNews, ...yahooFinance];
    
    // Ensure uniqueness by link and re-sort by index/source
    const uniqueNews = Array.from(new Map(combinedNews.map(item => [item.link, item])).values());
    
    cache.set('latest_news_v2', uniqueNews);
    
    res.json({ success: true, count: uniqueNews.length, data: uniqueNews, cached: false });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
