import { Row, Col, Modal, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { PortfolioCard } from './PortfolioCard'
import { PortfolioForm } from './PortfolioForm'
import { Loading } from '@/components/common/Loading'
import { Portfolio } from '@/types/portfolio'
import { usePortfolioStore } from '@/store/portfolioStore'
import { useState } from 'react'

interface PortfolioListProps {
  portfolios: Portfolio[]
  loading: boolean
}

export const PortfolioList: React.FC<PortfolioListProps> = ({ portfolios, loading }) => {
  const navigate = useNavigate()
  const { deletePortfolio, fetchPortfolios } = usePortfolioStore()
  const [editingPortfolio, setEditingPortfolio] = useState<Portfolio | undefined>()

  const handleView = (id: string) => {
    navigate(`/portfolio/${id}`)
  }

  const handleEdit = (portfolio: Portfolio) => {
    setEditingPortfolio(portfolio)
  }

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个组合吗？此操作不可恢复。',
      onOk: async () => {
        await deletePortfolio(id)
        message.success('删除成功')
        fetchPortfolios()
      },
    })
  }

  if (loading) {
    return <Loading />
  }

  if (portfolios.length === 0) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>暂无组合，请创建一个</div>
  }

  return (
    <>
      <Row gutter={[16, 16]}>
        {portfolios.map((portfolio) => (
          <Col key={portfolio.id} xs={24} sm={12} md={8} lg={6}>
            <PortfolioCard
              portfolio={portfolio}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </Col>
        ))}
      </Row>

      <PortfolioForm
        open={!!editingPortfolio}
        portfolio={editingPortfolio}
        onCancel={() => setEditingPortfolio(undefined)}
        onSuccess={() => {
          setEditingPortfolio(undefined)
          fetchPortfolios()
        }}
      />
    </>
  )
}
