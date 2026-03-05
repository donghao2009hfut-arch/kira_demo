import { useState } from 'react'
import { Input, List, Button, Space, Tag, message } from 'antd'
import { SearchOutlined, PlusOutlined } from '@ant-design/icons'
import { Symbol } from '@/types/symbol'
import { symbolApi } from '@/services/api/symbol'

interface SymbolSearchProps {
  onSelect: (symbolCode: string) => void
}

export const SymbolSearch: React.FC<SymbolSearchProps> = ({ onSelect }) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Symbol[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) {
      message.warning('请输入搜索关键词')
      return
    }

    setLoading(true)
    try {
      const data = await symbolApi.search(query)
      setResults(data)
    } catch (error) {
      message.error('搜索失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
      <Input.Search
        placeholder="输入股票代码或名称"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onSearch={handleSearch}
        loading={loading}
        enterButton={<SearchOutlined />}
      />

      <List
        dataSource={results}
        loading={loading}
        locale={{ emptyText: '暂无搜索结果' }}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => onSelect(item.code)}
              >
                添加
              </Button>,
            ]}
          >
            <List.Item.Meta
              title={
                <Space>
                  <span>{item.code}</span>
                  <span>{item.name}</span>
                  <Tag color={item.market === 'SH' ? 'red' : 'green'}>{item.market}</Tag>
                </Space>
              }
              description={
                <Space>
                  <span>当前价: ¥{item.currentPrice.toFixed(2)}</span>
                  <span style={{ color: item.changePercent > 0 ? 'red' : 'green' }}>
                    {item.changePercent > 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                  </span>
                </Space>
              }
            />
          </List.Item>
        )}
      />
    </Space>
  )
}
