// src/components/Chart.jsx
import React, { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';
import { fetchOHLCV } from '../api/yahooFinance.js';
import { fetchCryptoOHLCV } from '../api/coinGecko.js';
import { calculateEMA, calculateRSI, calculateMACD, detectCrosses, calcSupportResistance } from '../utils/indicators.js';

export default function Chart({ watchlist }) {
  const chartContainerRef = useRef();
  const chartRef = useRef();
  const priceSeriesRef = useRef();

  // Load first symbol from watchlist for demo
  const symbol = watchlist?.items?.[0]?.symbol || watchlist?.items?.[0]?.id; // crypto id fallback

  useEffect(() => {
    if (!symbol) return;
    // Initialize chart once
    chartRef.current = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      layout: {
        background: { type: 'solid', color: 'hsl(220, 15%, 12%)' },
        textColor: 'hsl(0, 0%, 90%)',
      },
      grid: { vertLines: { visible: false }, horzLines: { visible: false } },
      crossHair: { mode: 0 },
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false },
    });
    priceSeriesRef.current = chartRef.current.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderDownColor: '#ef5350',
      borderUpColor: '#26a69a',
      wickDownColor: '#ef5350',
      wickUpColor: '#26a69a',
    });
    // Volume series
    const volumeSeries = chartRef.current.addHistogramSeries({
      color: '#26a69a',
      priceFormat: { type: 'volume' },
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    const loadData = async () => {
      let data;
      if (watchlist.name && watchlist.name.toLowerCase().includes('crypto')) {
        // assume crypto id stored as `id`
        data = await fetchCryptoOHLCV(symbol);
        // data already in [{time, open, high, low, close, volume}]
        priceSeriesRef.current.setData(data.map(d => ({ time: d.time / 1000, open: d.open, high: d.high, low: d.low, close: d.close })));
        volumeSeries.setData(data.map(d => ({ time: d.time / 1000, value: d.volume })));
      } else {
        const ohlcv = await fetchOHLCV(symbol);
        const candles = ohlcv.timestamp.map((t, i) => ({
          time: t,
          open: ohlcv.open[i],
          high: ohlcv.high[i],
          low: ohlcv.low[i],
          close: ohlcv.close[i],
        }));
        priceSeriesRef.current.setData(candles);
        volumeSeries.setData(ohlcv.timestamp.map((t, i) => ({ time: t, value: ohlcv.volume[i] })));
        // Example: compute EMA 20 and add as line series
        const ema20 = calculateEMA(candles.map(c => c.close), 20);
        const emaSeries = chartRef.current.addLineSeries({ color: 'hsl(160, 60%, 45%)', lineWidth: 2 });
        emaSeries.setData(ema20.map((val, idx) => ({ time: candles[idx].time, value: val })));
        // Detect crosses between EMA and price close (simple example)
        const crosses = detectCrosses(candles.map(c => c.close), ema20);
        crosses.forEach(idx => {
          const price = candles[idx].close;
          chartRef.current.addMarker({ time: candles[idx].time, position: 'aboveBar', color: '#ffeb3b', shape: 'circle', text: 'Cross' });
        });
        // Support/Resistance (auto) – optional visualization
        const sr = calcSupportResistance(candles);
        sr.supports.forEach(level => {
          chartRef.current.addPriceLine(priceSeriesRef.current, { price: level, color: '#90caf9', lineWidth: 1, lineStyle: 2, axisLabelVisible: true });
        });
        sr.resistances.forEach(level => {
          chartRef.current.addPriceLine(priceSeriesRef.current, { price: level, color: '#ef9a9a', lineWidth: 1, lineStyle: 2, axisLabelVisible: true });
        });
      }
    };
    loadData();
    // Resize handling
    const handleResize = () => {
      chartRef.current.applyOptions({ width: chartContainerRef.current.clientWidth, height: chartContainerRef.current.clientHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      chartRef.current.remove();
    };
  }, [symbol, watchlist]);

  return <div ref={chartContainerRef} className="w-full h-full" />;
}
