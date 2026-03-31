import express from 'express';
import { scrapeYahooFinance } from '../scraper/yahooFinance';
import { scrapeCNBC } from '../scraper/cnbc';
import { scrapeMarketWatch } from '../scraper/marketwatch';
import { tagNewsItem } from '../utils/tagger';
import NodeCache from 'node-cache';

const router = express.Router();
const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes

// GET /api/news
router.get('/', async (req, res) => {
  try {
    // UPDATED CACHE KEY TO v5 TO FORCE REFRESH
    const cachedNews = cache.get('latest_news_v5');
    if (cachedNews) {
      res.json({ success: true, count: (cachedNews as any[]).length, data: cachedNews, cached: true });
      return;
    }

    // Parallel scraping from all major sources
    console.log('Fetching news from all sources...');
    const [yahooNews, cnbcNews, mwNews] = await Promise.all([
      scrapeYahooFinance(),
      scrapeCNBC(),
      scrapeMarketWatch()
    ]);
    
    console.log(`Live Source Counts - Yahoo: ${yahooNews.length}, CNBC: ${cnbcNews.length}, MW: ${mwNews.length}`);
    
    const combinedNews = [...yahooNews, ...cnbcNews, ...mwNews];
    
    // Apply Smart Tagging and ensure uniqueness by link
    const uniqueNewsMap = new Map();
    
    combinedNews.forEach(item => {
      // Re-tag items for categorical precision
      item.category = tagNewsItem(item.title, item.category);
      
      if (!uniqueNewsMap.has(item.link)) {
        uniqueNewsMap.set(item.link, item);
      }
    });

    const uniqueNews = Array.from(uniqueNewsMap.values());
    console.log(`Total unique news items: ${uniqueNews.length}`);
    
    cache.set('latest_news_v5', uniqueNews);
    
    res.json({ success: true, count: uniqueNews.length, data: uniqueNews, cached: false });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
