import { useState } from 'react'
import { Form, Input, Button, Typography, Space, message } from 'antd'
import { MailOutlined, LockOutlined, SafetyOutlined, SunOutlined, MoonOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useLocaleStore } from '@/store/localeStore'
import { useThemeStore } from '@/store/themeStore'
import './auth.css'

const { Title, Text } = Typography

interface RegisterFormValues {
  email: string
  password: string
  verificationCode: string
}

const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const { register, loading } = useAuthStore()
  const { t } = useLocaleStore()
  const { isDark, toggle: toggleTheme } = useThemeStore()
  const [form] = Form.useForm()
  const [countdown, setCountdown] = useState(0)

  // 模拟发送验证码
  const handleSendCode = async () => {
    try {
      const email = form.getFieldValue('email')
      if (!email) {
        message.warning(t('emailLabel'))
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        message.warning(t('emailPlaceholder'))
        return
      }

      message.success(t('codeSent'))
      setCountdown(60)

      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } catch (error) {
      message.error(t('loadFailed'))
    }
  }

  const handleRegister = async (values: RegisterFormValues) => {
    try {
      if (values.verificationCode !== '123456') {
        message.error(t('verifyCodePlaceholder'))
        return
      }

      await register({
        email: values.email,
        password: values.password,
      })

      message.success(t('registerSuccess'))
      navigate('/symbols')
    } catch (error) {
      message.error(t('loadFailed'))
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
            {t('registerTitle')}
          </Title>

          <Form form={form} onFinish={handleRegister} autoComplete="off" layout="vertical">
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
                { min: 6, message: t('passwordPlaceholderReg') },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#8c8c8c' }} />}
                placeholder={t('passwordPlaceholderReg')}
                size="large"
                className="auth-input"
              />
            </Form.Item>

            <Form.Item
              label={t('verifyCodeLabel')}
              name="verificationCode"
              rules={[
                { required: true, message: t('verifyCodeLabel') },
                { len: 6, message: t('verifyCodePlaceholder') },
              ]}
            >
              <Space.Compact style={{ width: '100%' }}>
                <Input
                  prefix={<SafetyOutlined style={{ color: '#8c8c8c' }} />}
                  placeholder={t('verifyCodePlaceholder')}
                  size="large"
                  className="auth-input"
                  maxLength={6}
                />
                <Button
                  size="large"
                  onClick={handleSendCode}
                  disabled={countdown > 0}
                  style={{ width: 120 }}
                >
                  {countdown > 0 ? `${countdown}${t('resendCode')}` : t('sendCode')}
                </Button>
              </Space.Compact>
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
                {t('registerBtn')}
              </Button>
            </Form.Item>

            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Text type="secondary">{t('hasAccount')}</Text>{' '}
              <Link to="/login" className="auth-link">{t('loginLink')}</Link>
            </div>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
