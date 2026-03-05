import { Card, Typography, Space, Button } from 'antd'
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { Portfolio } from '@/types/portfolio'

const { Text } = Typography

interface PortfolioCardProps {
  portfolio: Portfolio
  onView: (id: string) => void
  onEdit: (portfolio: Portfolio) => void
  onDelete: (id: string) => void
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  portfolio,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <Card
      hoverable
      actions={[
        <Button type="text" icon={<EyeOutlined />} onClick={() => onView(portfolio.id)}>
          查看
        </Button>,
        <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(portfolio)}>
          编辑
        </Button>,
        <Button type="text" danger icon={<DeleteOutlined />} onClick={() => onDelete(portfolio.id)}>
          删除
        </Button>,
      ]}
    >
      <Space direction="vertical" size="small" style={{ width: '100%' }}>
        <Text strong style={{ fontSize: '18px' }}>
          {portfolio.name}
        </Text>
        {portfolio.description && <Text type="secondary">{portfolio.description}</Text>}
        <Text type="secondary">标的数量: {portfolio.symbolCount || 0}</Text>
        <Text type="secondary">创建时间: {new Date(portfolio.createdAt).toLocaleDateString()}</Text>
      </Space>
    </Card>
  )
}
