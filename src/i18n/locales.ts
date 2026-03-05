// 多语言文本定义
export const locales = {
  zh: {
    // Header
    logout: '登出',

    // Tabs
    allSymbols: '全部标的',
    myWatchlist: '我的自选',

    // 表格列
    colCode: '股票代码',
    colName: '股票名称',
    colPrice: '当前价',
    colChange: '涨跌额',
    colChangePct: '涨跌幅',
    colYtd: '年初至今',
    colVolume: '成交量',
    colTurnover: '成交额',
    colTurnoverRate: '换手率',
    colPE: '市盈率(TTM)',
    colDividend: '股息率',
    colMarketCap: '市值',
    colAction: '操作',

    // 操作
    follow: '关注',
    followed: '已关注',
    followAdded: '已添加关注',
    followRemoved: '已取消关注',

    // 搜索
    searchPlaceholder: '搜索代码或名称',

    // 登录页
    loginTitle: '登录账户',
    emailLabel: '邮箱',
    emailPlaceholder: 'your@email.com',
    passwordLabel: '密码',
    passwordPlaceholder: '输入密码',
    loginBtn: '登录',
    noAccount: '还没有账号？',
    registerLink: '立即注册',
    loginSuccess: '登录成功',
    loginFailed: '邮箱或密码错误',

    // 注册页
    registerTitle: '创建账户',
    passwordPlaceholderReg: '设置密码（至少 6 位）',
    verifyCodeLabel: '邮箱验证码',
    verifyCodePlaceholder: '输入 6 位验证码',
    sendCode: '获取验证码',
    resendCode: '秒后重试',
    registerBtn: '注册',
    hasAccount: '已有账号？',
    loginLink: '立即登录',
    codeSent: '验证码已发送到您的邮箱（模拟：123456）',
    registerSuccess: '注册成功！',

    // 品牌
    brandSlogan: '投资股票、ETF、期权',
    brandDesc: '专业的股票自选组合管理系统',

    // 列描述（hover tooltip）
    colPriceDesc: '该股票最新成交价格。',
    colChangeDesc: '当日价格相对昨日收盘价的绝对变动金额。',
    colChangePctDesc: '当日价格相对昨日收盘价的百分比变动。',
    colYtdDesc: '年初至今的累计涨跌幅，反映本年度以来的整体表现。',
    colVolumeDesc: '当日已成交的股票总手数，反映市场交投活跃程度。',
    colTurnoverDesc: '当日成交的总金额（成交量×成交价），反映资金流动规模。',
    colTurnoverRateDesc: '当日成交量占流通股本的比例，越高说明换手越频繁。',
    colPEDesc: '市盈率(TTM)：股价除以过去12个月每股收益，衡量估值高低。',
    colDividendDesc: '股息率：年度每股股息除以当前股价，反映分红回报水平。',
    colMarketCapDesc: '总市值：当前股价乘以总股本，反映公司整体市场价值。',

    // 错误
    loadFailed: '加载行情失败',
  },
  en: {
    // Header
    logout: 'Logout',

    // Tabs
    allSymbols: 'All Symbols',
    myWatchlist: 'My Watchlist',

    // 表格列
    colCode: 'Symbol',
    colName: 'Name',
    colPrice: 'Price',
    colChange: 'Change',
    colChangePct: 'Chg%',
    colYtd: 'YTD',
    colVolume: 'Volume',
    colTurnover: 'Turnover',
    colTurnoverRate: 'Turnover Rate',
    colPE: 'P/E (TTM)',
    colDividend: 'Div Yield',
    colMarketCap: 'Mkt Cap',
    colAction: 'Action',

    // 操作
    follow: 'Follow',
    followed: 'Following',
    followAdded: 'Added to watchlist',
    followRemoved: 'Removed from watchlist',

    // 搜索
    searchPlaceholder: 'Search symbol or name',

    // 登录页
    loginTitle: 'Log in to Account',
    emailLabel: 'Email',
    emailPlaceholder: 'your@email.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter password',
    loginBtn: 'Log In',
    noAccount: "Don't have an account?",
    registerLink: 'Sign up',
    loginSuccess: 'Login successful',
    loginFailed: 'Invalid email or password',

    // 注册页
    registerTitle: 'Create Account',
    passwordPlaceholderReg: 'Set password (min 6 chars)',
    verifyCodeLabel: 'Verification Code',
    verifyCodePlaceholder: 'Enter 6-digit code',
    sendCode: 'Send Code',
    resendCode: 's to resend',
    registerBtn: 'Sign Up',
    hasAccount: 'Already have an account?',
    loginLink: 'Log in',
    codeSent: 'Code sent to your email (mock: 123456)',
    registerSuccess: 'Registration successful!',

    // 品牌
    brandSlogan: 'Invest in Stocks, ETFs & Options',
    brandDesc: 'Professional stock watchlist management',

    // 列描述（hover tooltip）
    colPriceDesc: 'Latest traded price of the stock.',
    colChangeDesc: 'Absolute price change compared to previous close.',
    colChangePctDesc: 'Percentage price change compared to previous close.',
    colYtdDesc: 'Year-to-date return, showing cumulative performance since Jan 1.',
    colVolumeDesc: 'Total shares traded today, indicating market activity level.',
    colTurnoverDesc: 'Total trading value today (volume × price), reflecting capital flow.',
    colTurnoverRateDesc: 'Shares traded as % of float; higher means more active turnover.',
    colPEDesc: 'P/E (TTM): Price divided by trailing 12-month EPS, a valuation metric.',
    colDividendDesc: 'Dividend yield: annual dividend per share divided by current price.',
    colMarketCapDesc: 'Market cap: current price × total shares, reflecting company size.',

    // 错误
    loadFailed: 'Failed to load market data',
  },
} as const

export type Locale = keyof typeof locales
export type LocaleKeys = keyof typeof locales.zh
