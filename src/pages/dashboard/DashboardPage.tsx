import { useEffect } from 'react'
import { Button, Space, Typography } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { Layout } from '@/components/layout/Layout'
import { PortfolioList } from '@/components/portfolio/PortfolioList'
import { PortfolioForm } from '@/components/portfolio/PortfolioForm'
import { usePortfolioStore } from '@/store/portfolioStore'
import { useState } from 'react'

const { Title } = Typography

const DashboardPage: React.FC = () => {
  const { portfolios, loading, fetchPortfolios } = usePortfolioStore()
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetchPortfolios()
  }, [fetchPortfolios])

  return (
    <Layout>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={2}>我的自选组合</Title>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
            创建组合
          </Button>
        </div>

        <PortfolioList portfolios={portfolios} loading={loading} />

        <PortfolioForm
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false)
            fetchPortfolios()
          }}
        />
      </Space>
    </Layout>
  )
}

export default DashboardPage
