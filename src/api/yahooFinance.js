// src/api/yahooFinance.js
import axios from 'axios';

const BASE_URL = 'https://query1.finance.yahoo.com/v8/finance/chart';

/**
 * Fetch OHLCV daily data for a given stock symbol.
 * @param {string} symbol - e.g., "AAPL"
 * @param {string} range - one of "1d","5d","1mo","3mo","6mo","1y","2y","5y","10y","ytd","max"
 * @param {string} interval - e.g., "1d","1wk","1mo"
 * @returns {Promise<Object>} { timestamp: [], open: [], high: [], low: [], close: [], volume: [] }
 */
export async function fetchOHLCV(symbol, range = '1mo', interval = '1d') {
  const url = `${BASE_URL}/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
  const response = await axios.get(url);
  const result = response.data.chart.result[0];
  const { timestamp, indicators } = result;
  const { quote } = indicators;
  return {
    timestamp,
    open: quote[0].open,
    high: quote[0].high,
    low: quote[0].low,
    close: quote[0].close,
    volume: quote[0].volume,
  };
}

/** Simple EMA wrapper using Yahoo endpoint (approx via technical analysis) */
export async function fetchEMA(symbol, period = 20, range = '1mo', interval = '1d') {
  // Yahoo Finance does not provide EMA directly; we compute client‑side.
  const data = await fetchOHLCV(symbol, range, interval);
  // Compute EMA using utility (fallback to client calculation later).
  return data; // placeholder – actual EMA calculation done client‑side.
}

export async function fetchRSI(symbol, period = 14, range = '1mo', interval = '1d') {
  const data = await fetchOHLCV(symbol, range, interval);
  return data; // placeholder – calculate RSI client‑side.
}

export async function fetchMACD(symbol, fast = 12, slow = 26, signal = 9, range = '1mo', interval = '1d') {
  const data = await fetchOHLCV(symbol, range, interval);
  return data; // placeholder – calculate MACD client‑side.
}
