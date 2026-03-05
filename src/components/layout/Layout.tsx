import { Layout as AntLayout } from 'antd'
import { Header } from './Header'
import type { ReactNode } from 'react'

const { Content } = AntLayout

interface LayoutProps {
  children: React.ReactNode
  tabItems?: { key: string; label: string }[]
  activeTab?: string
  onTabChange?: (key: string) => void
  searchNode?: ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children, tabItems, activeTab, onTabChange, searchNode }) => {
  return (
    <AntLayout style={{ minHeight: '100vh', background: 'var(--color-bg-secondary)' }}>
      <Header tabItems={tabItems} activeTab={activeTab} onTabChange={onTabChange} searchNode={searchNode} />
      <Content>{children}</Content>
    </AntLayout>
  )
}
