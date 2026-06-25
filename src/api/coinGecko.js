import axios from 'axios';

/**
 * Fetch OHLCV data for a cryptocurrency from CoinGecko.
 * @param {string} id - CoinGecko ID (e.g., 'bitcoin').
 * @param {number} days - Number of days of history (default 30).
 * @returns {Promise<Array>} Array of candles: [{ time: number (ms), open, high, low, close, volume }]
 */
export async function fetchCryptoOHLCV(id, days = 30) {
  const response = await axios.get('https://api.coingecko.com/api/v3/coins/' + id + '/market_chart', {
    params: { vs_currency: 'usd', days }
  });
  const prices = response.data.prices; // [ [timestamp, price], ... ]
  const volumes = response.data.total_volumes; // same structure
  const candles = prices.map((p, i) => ({
    time: p[0],
    close: p[1],
    // CoinGecko does not provide open/high/low directly; approximate using neighboring points
    open: i > 0 ? prices[i - 1][1] : p[1],
    high: Math.max(p[1], i > 0 ? prices[i - 1][1] : p[1]),
    low: Math.min(p[1], i > 0 ? prices[i - 1][1] : p[1]),
    volume: volumes[i] ? volumes[i][1] : 0
  }));
  return candles;
}
