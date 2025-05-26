import React,{useState} from 'react'
import { Form, FormItem, Input, Button,Uploader,Image } from '@nutui/nutui-react-taro'
import { View } from '@tarojs/components'
import { uploadFile, chooseImage, chooseFile } from '@/utils/upload'
import Taro from '@tarojs/taro'

// import './index.scss'

interface FormField {
  name: string
  label: string
 type: 'text' | 'password' | 'number' | 'textarea' | 'image' | 'file'
  placeholder?: string
  required?: boolean
  rules?: Array<{
    required?: boolean
    message?: string
    pattern?: RegExp
    validator?: (value: any) => boolean | Promise<boolean>
  }>,
  maxCount?: number // 图片上传最大数量
  uploadUrl?: string // 上传接口地址
  accept?: string // 文件类型限制
}

interface CustomFormProps {
  fields: FormField[]
  onSubmit: (values: Record<string, any>) => void
  onCancel?: () => void
  initialValues?: Record<string, any>
  submitText?: string
  cancelText?: string
  showCancel?: boolean
  loading?: boolean
}

const CustomForm: React.FC<CustomFormProps> = ({
  fields,
  onSubmit,
  onCancel,
  initialValues = {},
  submitText = '提交',
  cancelText = '取消',
  showCancel = true,
  loading = false
}) => {
  const [form] = Form.useForm()
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (file: string, field: FormField) => {
    if (!field.uploadUrl) {
      console.error('未配置上传地址')
      return
    }

    setUploading(true)
    try {
      const url = await uploadFile({
        url: field.uploadUrl,
        filePath: file,
        name: field.name
      })
      setUploading(false)
      return url
    } catch (error) {
      setUploading(false)
      Taro.showToast({
        title: '上传失败',
        icon: 'none'
      })
      throw error
    }
  }

  const handleSubmit = async () => {
    try {
      const values = await form?.validate()
      onSubmit(values)
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  const renderFormItem = (field: FormField) => {
    const { name, label, type, placeholder, required, rules = [] } = field

    if (required && !rules.some(rule => rule.required)) {
      rules.unshift({
        required: true,
        message: `请输入${label}`
      })
    }

    switch (type) {
      case 'image':
        return (
          <FormItem
            key={name}
            label={label}
            name={name}
            rules={rules}
            required={required}
          >
            <Uploader
              url={field.uploadUrl}
              maxCount={field.maxCount || 1}
              beforeUpload={async (file) => {
                const images = await chooseImage(1)
                if (images.length > 0) {
                  const url = await handleUpload(images[0], field)
                  return { url }
                }
                return false
              }}
            />
          </FormItem>
        )

      case 'file':
        return (
          <FormItem
            key={name}
            label={label}
            name={name}
            rules={rules}
            required={required}
          >
            <Uploader
              url={field.uploadUrl}
              maxCount={1}
              accept={field.accept}
              onBeforeUpload={async (file) => {
                const filePath = await chooseFile()
                const url = await handleUpload(filePath, field)
                return { url }
              }}
            />
          </FormItem>
        )

      default:
        return (
          <FormItem
            key={name}
            label={label}
            name={name}
            rules={rules}
            required={required}
          >
            <Input
              className="custom-form__input"
              type={type}
              placeholder={placeholder || `请输入${label}`}
              border={false}
            />
          </FormItem>
        )
    }
  }

  return (
    <Form
      form={form}
      initialValues={initialValues}
      divider
      labelPosition='top'
      className="custom-form"
    >
      {fields.map(renderFormItem)}
      <View className="custom-form__buttons">
        <Button
          block
          type="primary"
          loading={loading}
          onClick={handleSubmit}
        >
          {submitText}
        </Button>
        {showCancel && (
          <Button
            block
            className="custom-form__cancel"
            onClick={onCancel}
          >
            {cancelText}
          </Button>
        )}
      </View>
    </Form>
  )
}

export default CustomForm
