import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Descriptions, Tag, Spin, message } from 'antd'
import { ArrowLeftOutlined, StarOutlined, StarFilled } from '@ant-design/icons'
import { useSymbolStore } from '@/store/symbolStore'
import { useThemeStore } from '@/store/themeStore'
import { useLocaleStore } from '@/store/localeStore'
import { Layout } from '@/components/layout/Layout'
import type { SymbolDetail } from '@/types/symbol'
import './SymbolDetailPage.css'

const SymbolDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useSymbolStore()
  const { isDark } = useThemeStore()
  const { locale } = useLocaleStore()
  const [detail, setDetail] = useState<SymbolDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetch(`/api/symbols/${id}`)
      .then((r) => r.json())
      .then((data) => { setDetail(data); setLoading(false) })
      .catch(() => { message.error('加载失败'); setLoading(false) })
  }, [id])

  if (loading) return <div className="detail-loading"><Spin size="large" /></div>
  if (!detail) return null

  const favorited = isFavorite(detail.id)
  const isUp = detail.change >= 0
  const priceColor = isUp ? '#26a69a' : '#ef5350'

  // 格式化大数字
  const fmtNum = (v: number) => {
    if (locale === 'en') {
      if (v >= 1e12) return `$${(v / 1e12).toFixed(2)}T`
      if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`
      if (v >= 1e6) return `$${(v / 1e6).toFixed(2)}M`
      return `$${v.toFixed(0)}`
    }
    if (v >= 1e12) return `${(v / 1e12).toFixed(2)}万亿`
    if (v >= 1e8) return `${(v / 1e8).toFixed(2)}亿`
    if (v >= 1e4) return `${(v / 1e4).toFixed(2)}万`
    return v.toFixed(0)
  }

  const fmtShares = (v: number) => {
    if (locale === 'en') {
      if (v >= 1e9) return `${(v / 1e9).toFixed(2)}B`
      if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`
      return v.toFixed(0)
    }
    if (v >= 1e8) return `${(v / 1e8).toFixed(2)}亿`
    if (v >= 1e4) return `${(v / 1e4).toFixed(2)}万`
    return v.toFixed(0)
  }

  const zh = locale === 'zh'

  return (
    <Layout>
      <div className={`detail-page${isDark ? ' detail-dark' : ''}`}>
      {/* 顶部导航栏 */}
      <div className="detail-header">
        <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} className="detail-back" />
        <div className="detail-title-group">
          <span className="detail-code">{detail.code}</span>
          <span className="detail-name">{detail.name}</span>
          <Tag color="blue" style={{ marginLeft: 8 }}>{detail.market}</Tag>
        </div>
        <Button
          type={favorited ? 'primary' : 'default'}
          icon={favorited ? <StarFilled /> : <StarOutlined />}
          onClick={() => toggleFavorite(detail.id)}
          size="small"
        >
          {favorited ? (zh ? '已自选' : 'Following') : (zh ? '加自选' : 'Follow')}
        </Button>
      </div>

      {/* 价格区域 */}
      <div className="detail-price-section">
        <div className="detail-price" style={{ color: priceColor }}>
          {detail.currentPrice.toFixed(2)}
          <span className="detail-currency"> USD</span>
        </div>
        <div className="detail-change" style={{ color: priceColor }}>
          {isUp ? '+' : ''}{detail.change.toFixed(2)}
          &nbsp;
          {isUp ? '+' : ''}{detail.changePercent.toFixed(2)}%
        </div>
      </div>

      {/* 核心指标网格 */}
      <div className="detail-grid">
        {[
          { label: zh ? '今开' : 'Open',        value: detail.open.toFixed(2) },
          { label: zh ? '最高' : 'High',         value: <span style={{ color: '#26a69a' }}>{detail.high.toFixed(2)}</span> },
          { label: zh ? '昨收' : 'Prev Close',   value: detail.prevClose.toFixed(2) },
          { label: zh ? '最低' : 'Low',          value: <span style={{ color: '#ef5350' }}>{detail.low.toFixed(2)}</span> },
          { label: zh ? '换手率' : 'Turnover Rate', value: `${detail.turnoverRate.toFixed(2)}%` },
          { label: zh ? '均价' : 'Avg Price',    value: detail.avgPrice.toFixed(2) },
          { label: zh ? '市盈TTM' : 'P/E TTM',   value: detail.pe?.toFixed(2) ?? '-' },
          { label: zh ? '市盈动' : 'P/E Fwd',    value: detail.peForward?.toFixed(2) ?? '-' },
          { label: zh ? '市净率' : 'P/B',        value: detail.pb?.toFixed(2) ?? '-' },
          { label: zh ? '收益TTM' : 'EPS TTM',   value: detail.eps?.toFixed(2) ?? '-' },
          { label: zh ? '量比' : 'Vol Ratio',    value: detail.volRatio.toFixed(2) },
          { label: zh ? '振幅' : 'Amplitude',    value: `${detail.amplitude.toFixed(2)}%` },
          { label: zh ? '成交量' : 'Volume',     value: fmtShares(detail.volume) },
          { label: zh ? '成交额' : 'Turnover',   value: fmtNum(detail.turnover) },
          { label: zh ? '总市值' : 'Mkt Cap',    value: fmtNum(detail.marketCap) },
          { label: zh ? '流通市值' : 'Float Cap', value: fmtNum(detail.floatMarketCap) },
          { label: zh ? '总股本' : 'Shares',     value: fmtShares(detail.totalShares) },
          { label: zh ? '流通股本' : 'Float',    value: fmtShares(detail.floatShares) },
          { label: zh ? '52周最高' : '52W High',  value: <span style={{ color: '#26a69a' }}>{detail.week52High.toFixed(2)}</span> },
          { label: zh ? '52周最低' : '52W Low',   value: <span style={{ color: '#ef5350' }}>{detail.week52Low.toFixed(2)}</span> },
          { label: zh ? '股息率' : 'Div Yield',  value: detail.dividendYield ? `${detail.dividendYield.toFixed(2)}%` : '-' },
          { label: zh ? '年初至今' : 'YTD',       value: <span style={{ color: detail.ytdPercent >= 0 ? '#26a69a' : '#ef5350' }}>{detail.ytdPercent >= 0 ? '+' : ''}{detail.ytdPercent.toFixed(2)}%</span> },
        ].map((item) => (
          <div key={item.label} className="detail-grid-item">
            <span className="detail-grid-label">{item.label}</span>
            <span className="detail-grid-value">{item.value}</span>
          </div>
        ))}
      </div>

      {/* 公司简介 */}
      <div className="detail-section">
        <div className="detail-section-title">{zh ? '公司简介' : 'About'}</div>
        <Descriptions column={2} size="small" className="detail-desc">
          <Descriptions.Item label={zh ? '所属行业' : 'Industry'}>{detail.industry}</Descriptions.Item>
          <Descriptions.Item label={zh ? '上市市场' : 'Market'}>{detail.market}</Descriptions.Item>
        </Descriptions>
        <p className="detail-about">{detail.description}</p>
      </div>
    </div>
    </Layout>
  )
}

export default SymbolDetailPage
