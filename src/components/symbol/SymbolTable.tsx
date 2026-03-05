import { Table, Button, Space, Tag } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import { Symbol } from '@/types/symbol'
import type { ColumnsType } from 'antd/es/table'

interface SymbolTableProps {
  symbols: Symbol[]
  loading: boolean
  onRemove: (symbolId: string) => void
}

export const SymbolTable: React.FC<SymbolTableProps> = ({ symbols, loading, onRemove }) => {
  const columns: ColumnsType<Symbol> = [
    {
      title: '代码',
      dataIndex: 'code',
      key: 'code',
      width: 120,
    },
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '市场',
      dataIndex: 'market',
      key: 'market',
      width: 100,
      render: (market: string) => {
        const color = market === 'SH' ? 'red' : market === 'SZ' ? 'green' : 'blue'
        return <Tag color={color}>{market}</Tag>
      },
    },
    {
      title: '当前价',
      dataIndex: 'currentPrice',
      key: 'currentPrice',
      width: 120,
      render: (price: number) => `¥${price.toFixed(2)}`,
    },
    {
      title: '涨跌幅',
      dataIndex: 'changePercent',
      key: 'changePercent',
      width: 120,
      render: (percent: number) => {
        const color = percent > 0 ? 'red' : percent < 0 ? 'green' : 'gray'
        const prefix = percent > 0 ? '+' : ''
        return <span style={{ color }}>{prefix}{percent.toFixed(2)}%</span>
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onRemove(record.id)}
          >
            移除
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <Table
      columns={columns}
      dataSource={symbols}
      loading={loading}
      rowKey="id"
      pagination={false}
    />
  )
}
