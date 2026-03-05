import { useState, useEffect } from 'react'
import { Layout, Button, Space, Tabs, Tooltip, Drawer } from 'antd'
import { LogoutOutlined, UserOutlined, SunOutlined, MoonOutlined, MenuOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { useLocaleStore } from '@/store/localeStore'
import type { ReactNode } from 'react'

const { Header: AntHeader } = Layout

interface HeaderProps {
  tabItems?: { key: string; label: string }[]
  activeTab?: string
  onTabChange?: (key: string) => void
  searchNode?: ReactNode
}

export const Header: React.FC<HeaderProps> = ({ tabItems, activeTab, onTabChange, searchNode }) => {
  const navigate = useNavigate()
  const { logout } = useAuthStore()
  const { isDark, toggle: toggleTheme } = useThemeStore()
  const { locale, toggle: toggleLocale } = useLocaleStore()
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // 移动端「更多」抽屉内容
  const moreDrawer = (
    <Drawer
      title={locale === 'zh' ? '更多' : 'More'}
      placement="right"
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      width={220}
    >
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {/* 语言切换 */}
        <Button block onClick={() => { toggleLocale(); setDrawerOpen(false) }}>
          {locale === 'zh' ? '切换为 English' : 'Switch to 中文'}
        </Button>

        {/* 深色模式 */}
        <Button block icon={isDark ? <SunOutlined /> : <MoonOutlined />} onClick={() => { toggleTheme(); setDrawerOpen(false) }}>
          {isDark ? (locale === 'zh' ? '浅色模式' : 'Light Mode') : (locale === 'zh' ? '深色模式' : 'Dark Mode')}
        </Button>

        {/* 用户 */}
        <Button block icon={<UserOutlined />}>
          {locale === 'zh' ? '我的账户' : 'My Account'}
        </Button>

        {/* 登出 */}
        <Button block danger icon={<LogoutOutlined />} onClick={() => { handleLogout(); setDrawerOpen(false) }}>
          {locale === 'zh' ? '登出' : 'Logout'}
        </Button>
      </Space>
    </Drawer>
  )

  return (
    <>
      <AntHeader style={{
        display: 'flex',
        alignItems: 'center',
        padding: isMobile ? '0 12px' : '0 16px',
        background: isDark ? '#252526' : '#fff',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
        borderBottom: `1px solid ${isDark ? '#3c3c3c' : '#f0f0f0'}`,
        height: 60,
        gap: isMobile ? 12 : 30,
      }}>
        {/* Logo + Title */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', flexShrink: 0 }}
          onClick={() => navigate('/symbols')}
        >
          <img src="/src/pic/logo.png" alt="logo" style={{ height: 32, width: 32, objectFit: 'contain' }} />
          {!isMobile && (
            <span style={{ fontSize: 18, fontWeight: 700, color: isDark ? '#cccccc' : '#1a1a1a', letterSpacing: '-0.3px' }}>
              Webull
            </span>
          )}
        </div>

        {/* Tab 导航（移动端居中） */}
        {tabItems && (
          <Tabs
            activeKey={activeTab}
            items={tabItems}
            onChange={onTabChange}
            size="small"
            style={{ marginBottom: 0, flexShrink: 0, ...(isMobile && { flex: 1, display: 'flex', justifyContent: 'center' }) }}
            tabBarStyle={{ marginBottom: 0, borderBottom: 'none', ...(isMobile && { justifyContent: 'center' }) }}
            tabBarGutter={isMobile ? 32 : 0}
          />
        )}

        {/* 搜索框插槽：仅桌面端显示 */}
        {searchNode && !isMobile && (
          <div style={{ flexShrink: 0 }}>{searchNode}</div>
        )}

        {/* 弹性占位 */}
        <div style={{ flex: 1 }} />

        {/* 桌面端工具栏 */}
        {!isMobile && (
          <Space size={4} style={{ whiteSpace: 'nowrap' }}>
            <Button type="text" size="small" onClick={toggleLocale} style={{ fontWeight: 600, fontSize: 13, minWidth: 36 }}>
              {locale === 'zh' ? '中' : 'EN'}
            </Button>
            <Button type="text" size="small" icon={isDark ? <SunOutlined /> : <MoonOutlined />} onClick={toggleTheme} />
            <Button type="text" size="small" icon={<UserOutlined />} />
            <Tooltip title={locale === 'zh' ? '登出' : 'Logout'}>
              <Button size="small" icon={<LogoutOutlined />} onClick={handleLogout} />
            </Tooltip>
          </Space>
        )}

        {/* 移动端「更多」按钮 */}
        {isMobile && (
          <Button type="text" icon={<MenuOutlined />} onClick={() => setDrawerOpen(true)} />
        )}
      </AntHeader>

      {moreDrawer}
    </>
  )
}
