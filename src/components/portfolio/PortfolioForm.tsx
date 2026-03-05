import { useEffect } from 'react'
import { Modal, Form, Input, message } from 'antd'
import { Portfolio } from '@/types/portfolio'
import { usePortfolioStore } from '@/store/portfolioStore'

interface PortfolioFormProps {
  open: boolean
  portfolio?: Portfolio
  onCancel: () => void
  onSuccess: () => void
}

interface FormValues {
  name: string
  description?: string
}

export const PortfolioForm: React.FC<PortfolioFormProps> = ({
  open,
  portfolio,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm()
  const { createPortfolio, updatePortfolio } = usePortfolioStore()

  useEffect(() => {
    if (open && portfolio) {
      form.setFieldsValue({
        name: portfolio.name,
        description: portfolio.description,
      })
    } else {
      form.resetFields()
    }
  }, [open, portfolio, form])

  const handleSubmit = async (values: FormValues) => {
    try {
      if (portfolio) {
        await updatePortfolio(portfolio.id, values)
        message.success('更新成功')
      } else {
        await createPortfolio(values)
        message.success('创建成功')
      }
      onSuccess()
    } catch (error) {
      message.error('操作失败，请重试')
    }
  }

  return (
    <Modal
      title={portfolio ? '编辑组合' : '创建组合'}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item
          name="name"
          label="组合名称"
          rules={[{ required: true, message: '请输入组合名称' }]}
        >
          <Input placeholder="请输入组合名称" />
        </Form.Item>

        <Form.Item name="description" label="描述">
          <Input.TextArea rows={4} placeholder="请输入组合描述（可选）" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
