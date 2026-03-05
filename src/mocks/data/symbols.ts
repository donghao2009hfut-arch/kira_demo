import type { Symbol } from '@/types/symbol'

const rnd = (min: number, max: number, d = 2) => Number((Math.random() * (max - min) + min).toFixed(d))
const rndInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

const make = (id: string, code: string, name: string, basePrice: number): Symbol => {
  const currentPrice = rnd(basePrice * 0.85, basePrice * 1.15)
  const changePercent = rnd(-9.9, 9.9)
  const change = Number((currentPrice * changePercent / 100).toFixed(2))
  const ytdPercent = rnd(-40, 120)
  const volume = rndInt(500000, 200000000)
  const turnover = Number((currentPrice * volume).toFixed(0))
  const turnoverRate = rnd(0.3, 15)
  const pe: number | null = Math.random() > 0.15 ? rnd(8, 180) : null
  const dividendYield: number | null = Math.random() > 0.5 ? rnd(0.1, 5) : null
  const marketCap = Number((currentPrice * rndInt(50000000, 8000000000)).toFixed(0))
  return { id, code, name, market: 'US', currentPrice, change, changePercent, ytdPercent, volume, turnover, turnoverRate, pe, dividendYield, marketCap }
}

// 纳斯达克真实股票池（100支）
const nasdaqPool: [string, string, number][] = [
  ['AAPL', 'Apple Inc.', 175], ['MSFT', 'Microsoft Corp.', 380], ['NVDA', 'NVIDIA Corp.', 500],
  ['GOOGL', 'Alphabet Inc. A', 140], ['GOOG', 'Alphabet Inc. C', 142], ['META', 'Meta Platforms', 350],
  ['AMZN', 'Amazon.com Inc.', 152], ['TSLA', 'Tesla Inc.', 245], ['AVGO', 'Broadcom Inc.', 900],
  ['COST', 'Costco Wholesale', 580], ['NFLX', 'Netflix Inc.', 450], ['AMD', 'Advanced Micro Devices', 120],
  ['ADBE', 'Adobe Inc.', 480], ['QCOM', 'Qualcomm Inc.', 130], ['INTC', 'Intel Corp.', 43],
  ['CSCO', 'Cisco Systems', 50], ['INTU', 'Intuit Inc.', 600], ['AMAT', 'Applied Materials', 160],
  ['LRCX', 'Lam Research', 700], ['MU', 'Micron Technology', 85], ['KLAC', 'KLA Corp.', 550],
  ['MRVL', 'Marvell Technology', 65], ['SNPS', 'Synopsys Inc.', 500], ['CDNS', 'Cadence Design', 260],
  ['ASML', 'ASML Holding', 700], ['TXN', 'Texas Instruments', 160], ['ADI', 'Analog Devices', 190],
  ['MCHP', 'Microchip Technology', 80], ['SWKS', 'Skyworks Solutions', 100], ['MPWR', 'Monolithic Power', 550],
  ['PANW', 'Palo Alto Networks', 300], ['CRWD', 'CrowdStrike Holdings', 250], ['FTNT', 'Fortinet Inc.', 65],
  ['ZS', 'Zscaler Inc.', 200], ['OKTA', 'Okta Inc.', 90], ['CYBR', 'CyberArk Software', 220],
  ['DDOG', 'Datadog Inc.', 120], ['SNOW', 'Snowflake Inc.', 160], ['MDB', 'MongoDB Inc.', 380],
  ['TEAM', 'Atlassian Corp.', 200], ['NOW', 'ServiceNow Inc.', 750], ['CRM', 'Salesforce Inc.', 260],
  ['WDAY', 'Workday Inc.', 240], ['VEEV', 'Veeva Systems', 200], ['HUBS', 'HubSpot Inc.', 550],
  ['ZM', 'Zoom Video Comm.', 68], ['DOCU', 'DocuSign Inc.', 60], ['TWLO', 'Twilio Inc.', 65],
  ['SHOP', 'Shopify Inc.', 70], ['SQ', 'Block Inc.', 75], ['PYPL', 'PayPal Holdings', 65],
  ['COIN', 'Coinbase Global', 180], ['HOOD', 'Robinhood Markets', 18], ['AFRM', 'Affirm Holdings', 40],
  ['UBER', 'Uber Technologies', 57], ['LYFT', 'Lyft Inc.', 12], ['ABNB', 'Airbnb Inc.', 145],
  ['DASH', 'DoorDash Inc.', 100], ['RBLX', 'Roblox Corp.', 35], ['U', 'Unity Software', 25],
  ['TTWO', 'Take-Two Interactive', 155], ['EA', 'Electronic Arts', 130], ['ATVI', 'Activision Blizzard', 90],
  ['NTES', 'NetEase Inc.', 90], ['BIDU', 'Baidu Inc.', 112], ['JD', 'JD.com Inc.', 32],
  ['PDD', 'PDD Holdings', 140], ['BABA', 'Alibaba Group', 78], ['BILI', 'Bilibili Inc.', 18],
  ['IQ', 'iQIYI Inc.', 4], ['XPEV', 'XPeng Inc.', 13], ['NIO', 'NIO Inc.', 8],
  ['LI', 'Li Auto Inc.', 35], ['RIVN', 'Rivian Automotive', 15], ['LCID', 'Lucid Group', 3],
  ['PTON', 'Peloton Interactive', 5], ['ROKU', 'Roku Inc.', 70], ['SPOT', 'Spotify Technology', 250],
  ['PINS', 'Pinterest Inc.', 35], ['SNAP', 'Snap Inc.', 11], ['MTCH', 'Match Group', 35],
  ['BMRN', 'BioMarin Pharma', 90], ['BIIB', 'Biogen Inc.', 230], ['GILD', 'Gilead Sciences', 80],
  ['AMGN', 'Amgen Inc.', 280], ['REGN', 'Regeneron Pharma', 900], ['VRTX', 'Vertex Pharma', 430],
  ['MRNA', 'Moderna Inc.', 100], ['ILMN', 'Illumina Inc.', 130], ['ISRG', 'Intuitive Surgical', 380],
  ['IDXX', 'IDEXX Laboratories', 500], ['ALGN', 'Align Technology', 280], ['DXCM', 'DexCom Inc.', 120],
  ['GEHC', 'GE HealthCare', 80], ['PODD', 'Insulet Corp.', 200], ['HOLX', 'Hologic Inc.', 75],
  ['EXAS', 'Exact Sciences', 55], ['NVCR', 'NovoCure Ltd.', 20], ['SGEN', 'Seagen Inc.', 200],
]

export const mockSymbols: Symbol[] = []

// 生成 1000 条纳斯达克股票数据（循环扩展）
for (let i = 0; i < 1000; i++) {
  const [baseCode, baseName, basePrice] = nasdaqPool[i % nasdaqPool.length]
  const suffix = i >= nasdaqPool.length ? `.${Math.floor(i / nasdaqPool.length) + 1}` : ''
  mockSymbols.push(make(
    `nasdaq-${i + 1}`,
    suffix ? `${baseCode}${suffix}` : baseCode,
    suffix ? `${baseName} ${Math.floor(i / nasdaqPool.length) + 1}` : baseName,
    basePrice
  ))
}

// 组合-标的关联存储（内存）
export const portfolioSymbolsMap: Record<string, string[]> = {}
