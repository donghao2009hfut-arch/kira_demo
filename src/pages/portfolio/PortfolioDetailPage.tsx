import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Space, Typography, Card, Modal, message } from 'antd'
import { ArrowLeftOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { Layout } from '@/components/layout/Layout'
import { SymbolTable } from '@/components/symbol/SymbolTable'
import { SymbolSearch } from '@/components/symbol/SymbolSearch'
import { PortfolioForm } from '@/components/portfolio/PortfolioForm'
import { usePortfolioStore } from '@/store/portfolioStore'
import { useSymbolStore } from '@/store/symbolStore'

const { Title, Text } = Typography

const PortfolioDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { portfolios, deletePortfolio, fetchPortfolios } = usePortfolioStore()
  const { symbols, loading, fetchSymbols, addSymbol, removeSymbol } = useSymbolStore()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const portfolio = portfolios.find((p) => p.id === id)

  useEffect(() => {
    if (id) {
      fetchSymbols(id)
    }
  }, [id, fetchSymbols])

  const handleDelete = () => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个组合吗？此操作不可恢复。',
      onOk: async () => {
        if (id) {
          await deletePortfolio(id)
          message.success('删除成功')
          navigate('/dashboard')
        }
      },
    })
  }

  const handleAddSymbol = async (symbolCode: string) => {
    if (id) {
      await addSymbol(id, symbolCode)
      message.success('添加成功')
      setIsSearchModalOpen(false)
      fetchSymbols(id)
    }
  }

  const handleRemoveSymbol = async (symbolId: string) => {
    if (id) {
      await removeSymbol(id, symbolId)
      message.success('移除成功')
      fetchSymbols(id)
    }
  }

  if (!portfolio) {
    return (
      <Layout>
        <div>组合不存在</div>
      </Layout>
    )
  }

  return (
    <Layout>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/dashboard')}>
          返回
        </Button>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Title level={2}>{portfolio.name}</Title>
              {portfolio.description && <Text type="secondary">{portfolio.description}</Text>}
            </div>
            <Space>
              <Button icon={<EditOutlined />} onClick={() => setIsEditModalOpen(true)}>
                编辑
              </Button>
              <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
                删除
              </Button>
            </Space>
          </div>
        </Card>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={3}>自选标的</Title>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsSearchModalOpen(true)}>
            添加标的
          </Button>
        </div>

        <SymbolTable symbols={symbols} loading={loading} onRemove={handleRemoveSymbol} />

        <PortfolioForm
          open={isEditModalOpen}
          portfolio={portfolio}
          onCancel={() => setIsEditModalOpen(false)}
          onSuccess={() => {
            setIsEditModalOpen(false)
            fetchPortfolios()
          }}
        />

        <Modal
          title="搜索标的"
          open={isSearchModalOpen}
          onCancel={() => setIsSearchModalOpen(false)}
          footer={null}
          width={600}
        >
          <SymbolSearch onSelect={handleAddSymbol} />
        </Modal>
      </Space>
    </Layout>
  )
}

export default PortfolioDetailPage
