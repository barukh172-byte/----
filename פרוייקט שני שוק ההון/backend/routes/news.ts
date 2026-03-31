import express from 'express';
import { scrapeYahooFinance } from '../scraper/yahooFinance';
import NodeCache from 'node-cache';

const router = express.Router();
const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes

// GET /api/news
router.get('/', async (req, res) => {
  try {
    const cachedNews = cache.get('latest_news_v3');
    if (cachedNews) {
      res.json({ success: true, count: (cachedNews as any[]).length, data: cachedNews, cached: true });
      return;
    }

    // Consolidated scraping for US News (Yahoo-only)
    const yahooFinance = await scrapeYahooFinance();
    
    // Ensure uniqueness by link
    const uniqueNews = Array.from(new Map(yahooFinance.map(item => [item.link, item])).values());
    
    cache.set('latest_news_v3', uniqueNews);
    
    res.json({ success: true, count: uniqueNews.length, data: uniqueNews, cached: false });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
