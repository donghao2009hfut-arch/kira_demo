import { Form, Input, Button, Typography } from 'antd'
import { MailOutlined, LockOutlined, SunOutlined, MoonOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useLocaleStore } from '@/store/localeStore'
import { useThemeStore } from '@/store/themeStore'
import './auth.css'

const { Title, Text } = Typography

const LoginPage = () => {
  const navigate = useNavigate()
  const { login, loading } = useAuthStore()
  const { t } = useLocaleStore()
  const { isDark, toggle: toggleTheme } = useThemeStore()

  const handleSubmit = async (values: { email: string; password: string }) => {
    try {
      await login(values.email, values.password)
      navigate('/symbols')
    } catch (error) {
      // 错误已在 store 中处理
    }
  }

  return (
    <div className={`auth-container${isDark ? ' auth-dark' : ''}`}>
      {/* 右上角主题切换 */}
      <Button
        type="text"
        icon={isDark ? <SunOutlined /> : <MoonOutlined />}
        onClick={toggleTheme}
        className="auth-theme-btn"
      />

      <div className="auth-left">
        <div className="auth-brand">
          <img src="/src/pic/logo.png" alt="logo" style={{ height: 48, width: 48, objectFit: 'contain' }} />
          <h1 className="brand-title">StockWatch</h1>
        </div>
        <div className="auth-description">
          <h2>{t('brandSlogan')}</h2>
          <p>{t('brandDesc')}</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <Title level={2} style={{ marginBottom: 32, fontWeight: 600 }}>
            {t('loginTitle')}
          </Title>

          <Form onFinish={handleSubmit} autoComplete="off" layout="vertical"
            initialValues={{ email: 'demo@example.com', password: 'password' }}
          >
            <Form.Item
              label={t('emailLabel')}
              name="email"
              rules={[
                { required: true, message: t('emailLabel') },
                { type: 'email', message: t('emailPlaceholder') },
              ]}
            >
              <Input
                prefix={<MailOutlined style={{ color: '#8c8c8c' }} />}
                placeholder={t('emailPlaceholder')}
                size="large"
                className="auth-input"
              />
            </Form.Item>

            <Form.Item
              label={t('passwordLabel')}
              name="password"
              rules={[
                { required: true, message: t('passwordLabel') },
                { min: 6, message: t('passwordPlaceholder') },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#8c8c8c' }} />}
                placeholder={t('passwordPlaceholder')}
                size="large"
                className="auth-input"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                size="large"
                className="auth-button"
              >
                {t('loginBtn')}
              </Button>
            </Form.Item>

            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Text type="secondary">{t('noAccount')}</Text>{' '}
              <Link to="/register" className="auth-link">{t('registerLink')}</Link>
            </div>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
