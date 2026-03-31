import express from 'express';
import { scrapeYahooFinance } from '../scraper/yahooFinance';
import { scrapeCNBC } from '../scraper/cnbc';
import { scrapeMarketWatch } from '../scraper/marketwatch';
import { scrapeCryptoNews } from '../scraper/cryptoScraper';
import { scrapeTickerNews } from '../scraper/tickerSearch';
import { tagNewsItem } from '../utils/tagger';
import NodeCache from 'node-cache';

const router = express.Router();
const cache = new NodeCache({ stdTTL: 300 }); // Cache for 5 minutes

// GET /api/news/ticker/:symbol - Deep Search Engine
router.get('/ticker/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    if (!symbol) return res.status(400).json({ success: false, error: 'Symbol is required' });

    console.log(`Starting Deep Search for Ticker: ${symbol}`);
    const tickerNews = await scrapeTickerNews(symbol);
    
    res.json({ success: true, count: tickerNews.length, data: tickerNews });
  } catch (error) {
    console.error('Error fetching ticker news:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// GET /api/news - Global Dashboard Feed
router.get('/', async (req, res) => {
  try {
    const cachedNews = cache.get('latest_news_v6'); // New key for Phase 8
    if (cachedNews) {
      res.json({ success: true, count: (cachedNews as any[]).length, data: cachedNews, cached: true });
      return;
    }

    console.log('Fetching Global News from all sources (Stocks & Crypto)...');
    const [yahooNews, cnbcNews, mwNews, cryptoNews] = await Promise.all([
      scrapeYahooFinance(),
      scrapeCNBC(),
      scrapeMarketWatch(),
      scrapeCryptoNews()
    ]);
    
    console.log(`Live Counts - Yahoo: ${yahooNews.length}, CNBC: ${cnbcNews.length}, MW: ${mwNews.length}, Crypto: ${cryptoNews.length}`);
    
    const combinedNews = [...yahooNews, ...cnbcNews, ...mwNews, ...cryptoNews];
    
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
    console.log(`Total unique news items for dashboard: ${uniqueNews.length}`);
    
    cache.set('latest_news_v6', uniqueNews);
    
    res.json({ success: true, count: uniqueNews.length, data: uniqueNews, cached: false });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
