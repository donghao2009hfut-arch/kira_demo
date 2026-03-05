import { useEffect, useState, useRef, useCallback } from 'react'
import { Input, Table, Button, Tooltip, Spin } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { useSymbolStore } from '@/store/symbolStore'
import { useLocaleStore } from '@/store/localeStore'
import type { Symbol } from '@/types/symbol'
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table'
import type { SorterResult } from 'antd/es/table/interface'
import './SymbolListPage.css'

// 格式化成交量（根据语言显示不同单位）
const fmtVolume = (v: number, locale: string) => {
  if (locale === 'en') {
    if (v >= 1e9) return `${(v / 1e9).toFixed(2)}B`
    if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`
    if (v >= 1e3) return `${(v / 1e3).toFixed(2)}K`
    return v.toString()
  }
  if (v >= 1e8) return `${(v / 1e8).toFixed(2)}亿`
  if (v >= 1e4) return `${(v / 1e4).toFixed(2)}万`
  return v.toString()
}

// 格式化成交额
const fmtTurnover = (v: number) => {
  if (v >= 1e12) return `$${(v / 1e12).toFixed(2)}T`
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`
  if (v >= 1e6) return `$${(v / 1e6).toFixed(2)}M`
  return `$${v}`
}

// 格式化市值
const fmtMarketCap = (v: number) => {
  if (v >= 1e12) return `$${(v / 1e12).toFixed(2)}T`
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`
  if (v >= 1e6) return `$${(v / 1e6).toFixed(2)}M`
  return `$${v}`
}

const SymbolListPage: React.FC = () => {
  const navigate = useNavigate()
  const { allSymbols, favoriteSymbolIds, loading, fetchAllSymbols, toggleFavorite, isFavorite } = useSymbolStore()
  const { t, locale } = useLocaleStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('favorites')
  const [sortedInfo, setSortedInfo] = useState<SorterResult<Symbol>>({})
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [mobilePageSize, setMobilePageSize] = useState(20) // 无限滚动已加载条数
  const symbolsRef = useRef<Symbol[]>([])
  const sentinelRef = useRef<HTMLDivElement>(null) // 哨兵元素

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 重置无限滚动（切换 Tab 或搜索时）
  useEffect(() => { setMobilePageSize(20) }, [activeTab, searchQuery])

  // IntersectionObserver 监听哨兵，滚动到底加载更多
  const handleSentinel = useCallback((entries: IntersectionObserverEntry[]) => {
    if (entries[0].isIntersecting) {
      setMobilePageSize((prev) => prev + 20)
    }
  }, [])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el || !isMobile) return
    const observer = new IntersectionObserver(handleSentinel, { threshold: 0.1 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [isMobile, handleSentinel])

  useEffect(() => { fetchAllSymbols() }, [fetchAllSymbols])

  useEffect(() => {
    const interval = setInterval(() => { fetchAllSymbols() }, 5000)
    return () => clearInterval(interval)
  }, [fetchAllSymbols])

  useEffect(() => { symbolsRef.current = allSymbols }, [allSymbols])

  const myFavoriteSymbols = allSymbols.filter((s) => favoriteSymbolIds.includes(s.id))
  const currentSymbols = activeTab === 'all' ? allSymbols : myFavoriteSymbols
  const filteredSymbols = currentSymbols.filter(
    (s) =>
      s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTableChange = (
    _pagination: TablePaginationConfig,
    _filters: Record<string, unknown>,
    sorter: SorterResult<Symbol> | SorterResult<Symbol>[]
  ) => {
    setSortedInfo(Array.isArray(sorter) ? sorter[0] : sorter)
  }

  // 根据语言动态计算列宽，英文列标题更长需要更多空间
  const colW = {
    code:         110,
    name:         locale === 'en' ? 160 : 160,
    price:        locale === 'en' ? 90  : 90,
    change:       locale === 'en' ? 90  : 85,
    changePct:    locale === 'en' ? 80  : 90,
    ytd:          locale === 'en' ? 80  : 95,
    volume:       locale === 'en' ? 100 : 100,
    turnover:     locale === 'en' ? 110 : 110,
    turnoverRate: locale === 'en' ? 130 : 85,
    pe:           locale === 'en' ? 100 : 105,
    dividend:     locale === 'en' ? 100 : 80,
    marketCap:    locale === 'en' ? 110 : 110,
    action:       locale === 'en' ? 90  : 70,
  }

  const columns: ColumnsType<Symbol> = [
    {
      title: t('colCode'),
      dataIndex: 'code',
      key: 'code',
      width: colW.code,
      fixed: 'left',
      sortOrder: sortedInfo.columnKey === 'code' ? sortedInfo.order : null,
      sorter: (a, b) => a.code.localeCompare(b.code),
      render: (code: string, record: Symbol) => (
        <span className="code-cell">
          <span className="market-prefix">{record.market}</span>
          {code}
        </span>
      ),
    },
    {
      title: t('colName'),
      dataIndex: 'name',
      key: 'name',
      width: colW.name,
      fixed: 'left',
      sortOrder: sortedInfo.columnKey === 'name' ? sortedInfo.order : null,
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name: string, record: Symbol) => (
        <span className="name-cell name-link" onClick={() => navigate(`/symbols/${record.id}`)}>
          {name}
        </span>
      ),
    },
    {
      title: <Tooltip title={t('colPriceDesc')}>{t('colPrice')}</Tooltip>,
      dataIndex: 'currentPrice',
      key: 'currentPrice',
      width: colW.price,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'currentPrice' ? sortedInfo.order : null,
      sorter: (a, b) => a.currentPrice - b.currentPrice,
      render: (price: number, record: Symbol) => (
        <span className={record.change >= 0 ? 'price-positive' : 'price-negative'}>
          {price.toFixed(2)}
        </span>
      ),
    },
    {
      title: <Tooltip title={t('colChangeDesc')}>{t('colChange')}</Tooltip>,
      dataIndex: 'change',
      key: 'change',
      width: colW.change,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'change' ? sortedInfo.order : null,
      sorter: (a, b) => a.change - b.change,
      render: (change: number) => {
        const cls = change > 0 ? 'price-positive' : change < 0 ? 'price-negative' : 'price-neutral'
        return <span className={cls}>{change > 0 ? '+' : ''}{change.toFixed(2)}</span>
      },
    },
    {
      title: <Tooltip title={t('colChangePctDesc')}>{t('colChangePct')}</Tooltip>,
      dataIndex: 'changePercent',
      key: 'changePercent',
      width: colW.changePct,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'changePercent' ? sortedInfo.order : null,
      sorter: (a, b) => a.changePercent - b.changePercent,
      render: (pct: number) => {
        const cls = pct > 0 ? 'price-positive' : pct < 0 ? 'price-negative' : 'price-neutral'
        return <span className={cls}>{pct > 0 ? '+' : ''}{pct.toFixed(2)}%</span>
      },
    },
    {
      title: <Tooltip title={t('colYtdDesc')}>{t('colYtd')}</Tooltip>,
      dataIndex: 'ytdPercent',
      key: 'ytdPercent',
      width: colW.ytd,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'ytdPercent' ? sortedInfo.order : null,
      sorter: (a, b) => a.ytdPercent - b.ytdPercent,
      render: (pct: number) => {
        const cls = pct > 0 ? 'price-positive' : pct < 0 ? 'price-negative' : 'price-neutral'
        return <span className={cls}>{pct > 0 ? '+' : ''}{pct.toFixed(2)}%</span>
      },
    },
    {
      title: <Tooltip title={t('colVolumeDesc')}>{t('colVolume')}</Tooltip>,
      dataIndex: 'volume',
      key: 'volume',
      width: colW.volume,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'volume' ? sortedInfo.order : null,
      sorter: (a, b) => a.volume - b.volume,
      render: (v: number) => <span className="num-cell">{fmtVolume(v, locale)}</span>,
    },
    {
      title: <Tooltip title={t('colTurnoverDesc')}>{t('colTurnover')}</Tooltip>,
      dataIndex: 'turnover',
      key: 'turnover',
      width: colW.turnover,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'turnover' ? sortedInfo.order : null,
      sorter: (a, b) => a.turnover - b.turnover,
      render: (v: number) => <span className="num-cell">{fmtTurnover(v)}</span>,
    },
    {
      title: <Tooltip title={t('colTurnoverRateDesc')}>{t('colTurnoverRate')}</Tooltip>,
      dataIndex: 'turnoverRate',
      key: 'turnoverRate',
      width: colW.turnoverRate,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'turnoverRate' ? sortedInfo.order : null,
      sorter: (a, b) => a.turnoverRate - b.turnoverRate,
      render: (v: number) => <span className="num-cell">{v.toFixed(2)}%</span>,
    },
    {
      title: <Tooltip title={t('colPEDesc')}>{t('colPE')}</Tooltip>,
      dataIndex: 'pe',
      key: 'pe',
      width: colW.pe,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'pe' ? sortedInfo.order : null,
      sorter: (a, b) => (a.pe ?? 0) - (b.pe ?? 0),
      render: (v: number | null) => <span className="num-cell">{v !== null ? v.toFixed(2) : '-'}</span>,
    },
    {
      title: <Tooltip title={t('colDividendDesc')}>{t('colDividend')}</Tooltip>,
      dataIndex: 'dividendYield',
      key: 'dividendYield',
      width: colW.dividend,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'dividendYield' ? sortedInfo.order : null,
      sorter: (a, b) => (a.dividendYield ?? 0) - (b.dividendYield ?? 0),
      render: (v: number | null) => <span className="num-cell">{v !== null ? `${v.toFixed(2)}%` : '-'}</span>,
    },
    {
      title: <Tooltip title={t('colMarketCapDesc')}>{t('colMarketCap')}</Tooltip>,
      dataIndex: 'marketCap',
      key: 'marketCap',
      width: colW.marketCap,
      align: 'right',
      sortOrder: sortedInfo.columnKey === 'marketCap' ? sortedInfo.order : null,
      sorter: (a, b) => a.marketCap - b.marketCap,
      render: (v: number) => <span className="num-cell">{fmtMarketCap(v)}</span>,
    },
    {
      title: t('colAction'),
      key: 'favorite',
      width: colW.action,
      align: 'center',
      fixed: 'right',
      render: (_, record) => {
        const favorited = isFavorite(record.id)
        return (
          <Button
            type="link"
            className={`follow-btn ${favorited ? 'followed' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleFavorite(record.id)
            }}
          >
            {favorited ? t('followed') : t('follow')}
          </Button>
        )
      },
    },
  ]

  const tabItems = [
    { key: 'favorites', label: t('myWatchlist') },
    { key: 'all', label: t('allSymbols') },
  ]

  const searchNode = (
    <Input
      placeholder={t('searchPlaceholder')}
      prefix={<SearchOutlined />}
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      style={{ width: isMobile ? 160 : 240 }}
      allowClear
    />
  )

  // 移动端无限滚动列表
  const visibleSymbols = filteredSymbols.slice(0, mobilePageSize)
  const hasMore = mobilePageSize < filteredSymbols.length

  const mobileList = (
    <div className="mobile-list">
      {/* 移动端搜索框 */}
      <div className="mobile-search">
        <Input
          placeholder={t('searchPlaceholder')}
          prefix={<SearchOutlined />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          allowClear
        />
      </div>

      {/* 卡片列表 */}
      {loading && visibleSymbols.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
      ) : (
        visibleSymbols.map((item) => {
          const isUp = item.change >= 0
          const color = isUp ? '#26a69a' : '#ef5350'
          const favorited = isFavorite(item.id)
          return (
            <div key={item.id} className="mobile-card" onClick={() => navigate(`/symbols/${item.id}`)}>
              <div className="mobile-card-left">
                <div className="mobile-card-code">{item.code}</div>
                <div className="mobile-card-name">{item.name}</div>
              </div>
              <div className="mobile-card-mid">
                <div style={{ color, fontWeight: 600, fontSize: 16 }}>{item.currentPrice.toFixed(2)}</div>
                <div style={{ color, fontSize: 12 }}>{isUp ? '+' : ''}{item.changePercent.toFixed(2)}%</div>
              </div>
              <div className="mobile-card-right">
                <Button
                  size="small"
                  type={favorited ? 'primary' : 'default'}
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id) }}
                  style={{ fontSize: 12, padding: '0 8px' }}
                >
                  {favorited ? t('followed') : t('follow')}
                </Button>
              </div>
            </div>
          )
        })
      )}

      {/* 哨兵元素：滚动到此处触发加载更多 */}
      {hasMore && <div ref={sentinelRef} className="mobile-sentinel"><Spin size="small" /></div>}
      {!hasMore && filteredSymbols.length > 0 && (
        <div className="mobile-end">{locale === 'zh' ? '已加载全部' : 'All loaded'}</div>
      )}
    </div>
  )

  return (
    <Layout tabItems={tabItems} activeTab={activeTab} onTabChange={setActiveTab} searchNode={searchNode}>
      <div className="symbol-page">
        {isMobile ? mobileList : (
        <Table
          showSorterTooltip={false}
          columns={columns}
          dataSource={filteredSymbols}
          loading={loading}
          rowKey="id"
          scroll={{ x: locale === 'en' ? 1450 : 1300, y: 'calc(100vh - 60px - 39px - 56px)' }}
          rowClassName={(_, index) => (index % 2 === 0 ? 'row-even' : 'row-odd')}
          onChange={handleTableChange}
          pagination={{
            pageSize: 100,
            showSizeChanger: true,
            pageSizeOptions: ['50', '100', '200', '500'],
          }}
          size="small"
        />
        )}
      </div>
    </Layout>
  )
}

export default SymbolListPage
