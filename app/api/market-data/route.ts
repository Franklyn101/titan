import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Fetch real crypto data from CoinGecko (free, no API key needed)
    const cryptoResponse = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ripple,cardano,solana&vs_currencies=usd&include_24hr_change=true&include_market_cap=true',
      { next: { revalidate: 30 } }
    );

    const cryptoData = await cryptoResponse.json();

    // Transform crypto data
    const cryptoMarkets = [
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: cryptoData.bitcoin?.usd || 0,
        change24h: cryptoData.bitcoin?.usd_24h_change || 0,
        icon: '₿',
        category: 'crypto',
      },
      {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        price: cryptoData.ethereum?.usd || 0,
        change24h: cryptoData.ethereum?.usd_24h_change || 0,
        icon: 'Ξ',
        category: 'crypto',
      },
      {
        id: 'ripple',
        name: 'Ripple',
        symbol: 'XRP',
        price: cryptoData.ripple?.usd || 0,
        change24h: cryptoData.ripple?.usd_24h_change || 0,
        icon: '✕',
        category: 'crypto',
      },
      {
        id: 'cardano',
        name: 'Cardano',
        symbol: 'ADA',
        price: cryptoData.cardano?.usd || 0,
        change24h: cryptoData.cardano?.usd_24h_change || 0,
        icon: '₳',
        category: 'crypto',
      },
      {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        price: cryptoData.solana?.usd || 0,
        change24h: cryptoData.solana?.usd_24h_change || 0,
        icon: '◎',
        category: 'crypto',
      },
    ];

    // Realistic forex pairs (simulated but realistic)
    const forexMarkets = [
      {
        id: 'eurusd',
        name: 'Euro / US Dollar',
        symbol: 'EUR/USD',
        price: 1.0856 + (Math.random() - 0.5) * 0.001,
        change24h: -0.15 + Math.random() * 0.3,
        icon: '€',
        category: 'forex',
      },
      {
        id: 'gbpusd',
        name: 'British Pound / US Dollar',
        symbol: 'GBP/USD',
        price: 1.2745 + (Math.random() - 0.5) * 0.001,
        change24h: 0.25 + Math.random() * 0.3,
        icon: '£',
        category: 'forex',
      },
      {
        id: 'usdjpy',
        name: 'US Dollar / Japanese Yen',
        symbol: 'USD/JPY',
        price: 149.85 + (Math.random() - 0.5) * 0.5,
        change24h: -0.35 + Math.random() * 0.3,
        icon: '¥',
        category: 'forex',
      },
      {
        id: 'audusd',
        name: 'Australian Dollar / US Dollar',
        symbol: 'AUD/USD',
        price: 0.6628 + (Math.random() - 0.5) * 0.001,
        change24h: 0.12 + Math.random() * 0.3,
        icon: 'A$',
        category: 'forex',
      },
      {
        id: 'usdcad',
        name: 'US Dollar / Canadian Dollar',
        symbol: 'USD/CAD',
        price: 1.3745 + (Math.random() - 0.5) * 0.001,
        change24h: -0.08 + Math.random() * 0.3,
        icon: 'C$',
        category: 'forex',
      },
    ];

    // Realistic indices (simulated but realistic)
    const indicesMarkets = [
      {
        id: 'sp500',
        name: 'S&P 500',
        symbol: 'SPX',
        price: 5231.45 + Math.random() * 50,
        change24h: 0.82 + Math.random() * 0.3,
        icon: '📈',
        category: 'indices',
      },
      {
        id: 'dax',
        name: 'DAX 40',
        symbol: 'DAX',
        price: 18456.75 + Math.random() * 100,
        change24h: 0.56 + Math.random() * 0.3,
        icon: '📊',
        category: 'indices',
      },
      {
        id: 'ftse',
        name: 'FTSE 100',
        symbol: 'FTSE',
        price: 8127.34 + Math.random() * 50,
        change24h: -0.23 + Math.random() * 0.3,
        icon: '📉',
        category: 'indices',
      },
      {
        id: 'nikkei',
        name: 'Nikkei 225',
        symbol: 'NKY',
        price: 32456.89 + Math.random() * 200,
        change24h: 1.45 + Math.random() * 0.3,
        icon: '📈',
        category: 'indices',
      },
    ];

    // Realistic commodities (bonds and futures - simulated)
    const bondsMarkets = [
      {
        id: 'us10y',
        name: 'US 10Y Treasury',
        symbol: 'US10Y',
        price: 4.24 + (Math.random() - 0.5) * 0.1,
        change24h: -0.15 + Math.random() * 0.2,
        icon: '📄',
        category: 'bonds',
      },
      {
        id: 'gold',
        name: 'Gold Futures',
        symbol: 'GOLD',
        price: 2348.75 + Math.random() * 10,
        change24h: 1.23 + Math.random() * 0.3,
        icon: '🔱',
        category: 'bonds',
      },
      {
        id: 'crude',
        name: 'Crude Oil',
        symbol: 'WTI',
        price: 78.45 + (Math.random() - 0.5) * 1,
        change24h: -0.67 + Math.random() * 0.5,
        icon: '⛽',
        category: 'bonds',
      },
      {
        id: 'natgas',
        name: 'Natural Gas',
        symbol: 'NATGAS',
        price: 2.856 + (Math.random() - 0.5) * 0.05,
        change24h: 0.34 + Math.random() * 0.3,
        icon: '💨',
        category: 'bonds',
      },
    ];

    // Realistic futures (simulated)
    const futuresMarkets = [
      {
        id: 'es',
        name: 'E-mini S&P 500',
        symbol: 'ES',
        price: 5234.25 + Math.random() * 50,
        change24h: 0.78 + Math.random() * 0.3,
        icon: '📊',
        category: 'futures',
      },
      {
        id: 'nq',
        name: 'E-mini NASDAQ',
        symbol: 'NQ',
        price: 16478.50 + Math.random() * 100,
        change24h: 1.12 + Math.random() * 0.3,
        icon: '📈',
        category: 'futures',
      },
      {
        id: 'ym',
        name: 'E-mini Dow',
        symbol: 'YM',
        price: 42158.25 + Math.random() * 200,
        change24h: 0.45 + Math.random() * 0.3,
        icon: '📉',
        category: 'futures',
      },
      {
        id: 'cl',
        name: 'Crude Oil Futures',
        symbol: 'CL',
        price: 78.82 + (Math.random() - 0.5) * 1,
        change24h: -0.52 + Math.random() * 0.5,
        icon: '⛽',
        category: 'futures',
      },
    ];

    const allMarkets = [
      ...cryptoMarkets,
      ...forexMarkets,
      ...indicesMarkets,
      ...bondsMarkets,
      ...futuresMarkets,
    ];

    return NextResponse.json(
      {
        success: true,
        timestamp: new Date().toISOString(),
        data: {
          crypto: cryptoMarkets,
          forex: forexMarkets,
          indices: indicesMarkets,
          bonds: bondsMarkets,
          futures: futuresMarkets,
          all: allMarkets,
        },
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Market data fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch market data' },
      { status: 500 }
    );
  }
}
