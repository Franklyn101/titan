export const features = [
  {
    icon: "📈",
    title: "Real-Time Market Data",
    description: "Access live market quotes and charts for all major assets"
  },
  {
    icon: "🛡️",
    title: "Secure Trading",
    description: "Industry-leading security protocols protecting your account"
  },
  {
    icon: "⚡",
    title: "Fast Execution",
    description: "Lightning-fast order execution with minimal latency"
  },
  {
    icon: "💼",
    title: "Professional Tools",
    description: "Advanced charting and analysis tools for serious traders"
  },
  {
    icon: "🌍",
    title: "Global Markets",
    description: "Trade assets from markets around the world 24/5"
  },
  {
    icon: "📱",
    title: "Mobile Trading",
    description: "Trade on the go with our mobile app"
  }
];

export const tradingProducts = [
  { name: "Forex", icon: "💱", description: "Currency pairs" },
  { name: "Shares", icon: "📊", description: "Global stocks" },
  { name: "Indices", icon: "📈", description: "Major indices" },
  { name: "Gold", icon: "🥇", description: "Precious metals" },
  { name: "Oil", icon: "⛽", description: "Energy trading" },
  { name: "Crypto", icon: "₿", description: "Cryptocurrencies" }
];

export const cryptoAssets = [
  { name: "Bitcoin", symbol: "BTC", price: "$43,500", change: "+5.2%", icon: "₿" },
  { name: "Ethereum", symbol: "ETH", price: "$2,380", change: "+3.8%", icon: "Ξ" },
  { name: "Ripple", symbol: "XRP", price: "$0.52", change: "+2.1%", icon: "✕" },
  { name: "Cardano", symbol: "ADA", price: "$0.98", change: "+1.5%", icon: "₳" }
];

export const tradingPlans = {
  forex: [
    {
      name: "Beginner",
      minDeposit: "$100",
      leverage: "1:30",
      spread: "From 1.2 pips",
      features: ["Demo Account", "Live Chat Support", "Basic Charts"]
    },
    {
      name: "Professional",
      minDeposit: "$500",
      leverage: "1:200",
      spread: "From 0.6 pips",
      features: ["Advanced Tools", "Priority Support", "Market News", "Economic Calendar"],
      popular: true
    },
    {
      name: "Elite",
      minDeposit: "$5,000",
      leverage: "1:500",
      spread: "From 0.1 pips",
      features: ["Dedicated Manager", "VIP Support", "Custom Solutions", "Premium Signals"]
    }
  ],
  stocks: [
    {
      name: "Starter",
      minDeposit: "$250",
      leverage: "1:5",
      features: ["100+ Stocks", "Real-time Data", "Portfolio Tools"]
    },
    {
      name: "Advanced",
      minDeposit: "$1,000",
      leverage: "1:10",
      features: ["1000+ Stocks", "Advanced Charts", "Options Trading", "Dividends Reinvestment"],
      popular: true
    },
    {
      name: "Premium",
      minDeposit: "$10,000",
      leverage: "1:20",
      features: ["All Assets", "API Access", "Low Commissions", "Personal Analyst"]
    }
  ],
  crypto: [
    {
      name: "Basic",
      minDeposit: "$50",
      leverage: "1:2",
      features: ["Spot Trading", "Mobile App", "Basic Charts"]
    },
    {
      name: "Advanced",
      minDeposit: "$500",
      leverage: "1:10",
      features: ["Margin Trading", "Advanced Charts", "20+ Altcoins"],
      popular: true
    },
    {
      name: "Institutional",
      minDeposit: "$50,000",
      leverage: "1:50",
      features: ["OTC Desk", "Custom Trading", "API Access", "Dedicated Support"]
    }
  ],
  "real-estate": [
    {
      name: "Entry",
      minDeposit: "$1,000",
      leverage: "1:3",
      features: ["REITs Trading", "Global Properties", "Yield Reports"]
    },
    {
      name: "Professional",
      minDeposit: "$5,000",
      leverage: "1:5",
      features: ["Direct Property", "Custom Portfolios", "Expert Analysis"],
      popular: true
    },
    {
      name: "Exclusive",
      minDeposit: "$25,000",
      leverage: "1:10",
      features: ["Development Deals", "Custom Structures", "Property Manager"]
    }
  ]
};

export const trustFeatures = [
  { title: "Licensed & Regulated", description: "Fully compliant with international standards" },
  { title: "Segregated Accounts", description: "Your funds are kept separate and protected" },
  { title: "24/7 Support", description: "Expert support team available around the clock" },
  { title: "Transparent Pricing", description: "No hidden fees or surprise charges" }
];

export const steps = [
  {
    number: "1",
    title: "Create Account",
    description: "Sign up in minutes with our easy-to-use registration"
  },
  {
    number: "2",
    title: "Deposit Funds",
    description: "Choose from multiple payment methods for convenience"
  },
  {
    number: "3",
    title: "Start Trading",
    description: "Access live markets and execute your first trade"
  },
  {
    number: "4",
    title: "Grow Wealth",
    description: "Monitor performance and optimize your strategy"
  }
];

export const testimonials = [
  {
    name: "John Smith",
    role: "Professional Trader",
    content: "The platform's speed and reliability have exceeded my expectations."
  },
  {
    name: "Sarah Johnson",
    role: "Beginner Investor",
    content: "User-friendly interface made it easy to start trading immediately."
  },
  {
    name: "Michael Chen",
    role: "Forex Specialist",
    content: "Best spreads and execution in the industry. Highly recommended!"
  }
];
