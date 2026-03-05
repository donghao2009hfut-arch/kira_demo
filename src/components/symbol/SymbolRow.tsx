import { Space, Tag, Button } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import { Symbol } from '@/types/symbol'

interface SymbolRowProps {
  symbol: Symbol
  onRemove: (symbolId: string) => void
}

export const SymbolRow: React.FC<SymbolRowProps> = ({ symbol, onRemove }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
      <Space size="large">
        <Space>
          <span style={{ fontWeight: 'bold' }}>{symbol.code}</span>
          <span>{symbol.name}</span>
          <Tag color={symbol.market === 'SH' ? 'red' : 'green'}>{symbol.market}</Tag>
        </Space>
        <Space>
          <span>¥{symbol.currentPrice.toFixed(2)}</span>
          <span style={{ color: symbol.changePercent > 0 ? 'red' : 'green' }}>
            {symbol.changePercent > 0 ? '+' : ''}{symbol.changePercent.toFixed(2)}%
          </span>
        </Space>
      </Space>
      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        onClick={() => onRemove(symbol.id)}
      >
        移除
      </Button>
    </div>
  )
}
