import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { useState } from 'react'
import { 
  Button, 
  Input, 
  Cell, 
  CellGroup, 
  Form,
  FormItem,
  Radio,
  RadioGroup,
  DatePicker
} from '@nutui/nutui-react-taro'
import { 
  User, 
  Phone, 
  Message, 
  Clock,
  Eye,
  Close,
  ArrowLeft
} from '@nutui/icons-react-taro'
import './RegisterForm.scss'

interface Endpoint {
  id: number
  name: string
  color: string
  icon: string
  description: string
  route: string
}

interface RegisterFormProps {
  endpoint: Endpoint | null
  onSuccess: () => void
  onBack: () => void
}

const RegisterForm: React.FC<RegisterFormProps> = ({ endpoint, onSuccess, onBack }) => {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [countdown, setCountdown] = useState(0)

  // 表单数据
  const [formData, setFormData] = useState({
    username: '',
    phone: '',
    password: '',
    confirmPassword: '',
    smsCode: '',
    realName: '',
    gender: '1', // 1-男 2-女
    birthDate: '',
    email: '',
    // 不同端的特殊字段
    memberType: '1', // 会员端：1-个人 2-家庭
    childName: '', // 家长端
    childAge: '', // 家长端
    companyName: '', // 团体端
    groupSize: '', // 团体端
    employeeId: '', // 员工端
    department: '', // 员工端
    coachType: '', // 教练端
    experience: '', // 教练端
  })

  // 根据端点获取注册字段配置
  const getRegisterFields = () => {
    if (!endpoint) return []

    const baseFields = [
      { key: 'username', label: '用户名', placeholder: '请输入用户名', required: true },
      { key: 'password', label: '密码', placeholder: '请输入密码', type: 'password', required: true },
      { key: 'confirmPassword', label: '确认密码', placeholder: '请再次输入密码', type: 'password', required: true },
      { key: 'realName', label: '真实姓名', placeholder: '请输入真实姓名', required: true },
      { key: 'gender', label: '性别', type: 'radio', required: true },
      { key: 'birthDate', label: '出生日期', type: 'date', required: true },
      { key: 'email', label: '邮箱', placeholder: '请输入邮箱', required: false },
    ]

    const endpointFields = {
      1: [ // 会员端
        { key: 'memberType', label: '会员类型', type: 'radio', required: true }
      ],
      2: [ // 家长端
        { key: 'childName', label: '孩子姓名', placeholder: '请输入孩子姓名', required: true },
        { key: 'childAge', label: '孩子年龄', placeholder: '请输入孩子年龄', required: true }
      ],
      3: [ // 团体端
        { key: 'companyName', label: '公司/团体名称', placeholder: '请输入公司或团体名称', required: true },
        { key: 'groupSize', label: '团体规模', placeholder: '请输入团体规模', required: true }
      ],
      4: [ // 员工端
        { key: 'employeeId', label: '员工编号', placeholder: '请输入员工编号', required: true },
        { key: 'department', label: '所属部门', placeholder: '请输入所属部门', required: true }
      ],
      5: [ // 教练端
        { key: 'coachType', label: '教练类型', placeholder: '请输入教练类型', required: true },
        { key: 'experience', label: '执教经验', placeholder: '请输入执教经验(年)', required: true }
      ]
    }

    return [...baseFields, ...(endpointFields[endpoint.id as keyof typeof endpointFields] || [])]
  }

  // 发送验证码
  const sendSmsCode = async () => {
    if (!formData.phone) {
      Taro.showToast({
        title: '请输入手机号',
        icon: 'none',
        duration: 2000
      })
      return
    }
    
    if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      Taro.showToast({
        title: '请输入正确的手机号',
        icon: 'none',
        duration: 2000
      })
      return
    }

    setLoading(true)
    try {
      // TODO: 调用发送验证码API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setCountdown(60)
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      Taro.showToast({
        title: '验证码已发送',
        icon: 'success',
        duration: 2000
      })
    } catch (error) {
      Taro.showToast({
        title: '发送失败，请重试',
        icon: 'none',
        duration: 2000
      })
    } finally {
      setLoading(false)
    }
  }

  // 验证表单
  const validateForm = () => {
    const fields = getRegisterFields()
    
    for (const field of fields) {
      if (field.required) {
        const value = formData[field.key as keyof typeof formData]
        if (!value) {
          Taro.showToast({
            title: `请填写${field.label}`,
            icon: 'none',
            duration: 2000
          })
          return false
        }
      }
    }

    // 验证密码一致性
    if (formData.password !== formData.confirmPassword) {
      Taro.showToast({
        title: '两次输入的密码不一致',
        icon: 'none',
        duration: 2000
      })
      return false
    }

    // 验证手机号格式
    if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      Taro.showToast({
        title: '请输入正确的手机号',
        icon: 'none',
        duration: 2000
      })
      return false
    }

    return true
  }

  // 提交注册
  const handleSubmit = async () => {
    if (!validateForm()) return

    setLoading(true)
    try {
      // TODO: 调用注册API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      Taro.showToast({
        title: '注册成功',
        icon: 'success',
        duration: 2000
      })
      onSuccess()
    } catch (error) {
      Taro.showToast({
        title: '注册失败，请重试',
        icon: 'none',
        duration: 2000
      })
    } finally {
      setLoading(false)
    }
  }

  // 渲染表单字段
  const renderField = (field: any) => {
    const { key, label, placeholder, type, required } = field
    const value = formData[key as keyof typeof formData]

    switch (type) {
      case 'password':
        return (
          <Cell key={key}>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder={placeholder}
              value={value as string}
              onChange={(val) => setFormData(prev => ({ ...prev, [key]: val }))}
            />
          </Cell>
        )

      case 'radio':
        if (key === 'gender') {
          return (
            <Cell key={key} title={label}>
              <RadioGroup value={value as string} onChange={(val) => setFormData(prev => ({ ...prev, [key]: val }))} direction="horizontal"> 
                <Radio value="1">男</Radio>
                <Radio value="2">女</Radio>
              </RadioGroup>
            </Cell>
          )
        } else if (key === 'memberType') {
          return (
            <Cell key={key} title={label}>
              <RadioGroup value={value as string} onChange={(val) => setFormData(prev => ({ ...prev, [key]: val }))} direction="horizontal">
                <Radio value="1">个人会员</Radio>
                <Radio value="2">家庭会员</Radio>
              </RadioGroup>
            </Cell>
          )
        }
        break

      case 'date':
        return (
          <Cell key={key} title={label}>
            <DatePicker
              value={new Date(value as string || Date.now())}
              onChange={(val) => setFormData(prev => ({ ...prev, [key]: val }))}
            />
          </Cell>
        )

      default:
        return (
          <Cell key={key}>
            <Input
              placeholder={placeholder}
              value={value as string}
              onChange={(val) => setFormData(prev => ({ ...prev, [key]: val }))}
            />
          </Cell>
        )
    }
  }

  return (
    <View className='register-form'>
      {/* 头部 */}
      <View className='register-header'>
        <View className='back-btn' onClick={onBack}>
          <ArrowLeft />
        </View>
        <Text className='title'>注册{endpoint?.name || '账号'}</Text>
      </View>

      {/* 表单内容 */}
      <View className='register-content'>
        {/* 手机验证码区域 */}
        <View className='verification-section'>
          <Text className='verification-title'>手机验证</Text>
          <View className='verification-inputs'>
            <View className='phone-input'>
              <Input
                placeholder='请输入手机号'
                value={formData.phone}
                onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
              />
            </View>
            <View className='code-button'>
              <Button
                size='small'
                type='primary'
                disabled={countdown > 0}
                onClick={sendSmsCode}
                style={endpoint ? { backgroundColor: endpoint.color } : {}}
              >
                {countdown > 0 ? `${countdown}s` : '获取验证码'}
              </Button>
            </View>
          </View>
          <View style={{ marginTop: 12 }} className='sms-input'>
            <Input
              placeholder='请输入验证码'
              value={formData.smsCode}
              onChange={(value) => setFormData(prev => ({ ...prev, smsCode: value }))}
            />
          </View>
        </View>

        {/* 基本信息区域 */}
        <View className='form-section'>
          <Text className='section-title'>基本信息</Text>
          <CellGroup>
            {getRegisterFields().slice(0, 4).map(renderField)}
          </CellGroup>
        </View>

        {/* 其他信息区域 */}
        <View className='form-section'>
          <Text className='section-title'>其他信息</Text>
          <CellGroup>
            {getRegisterFields().slice(4).map(renderField)}
          </CellGroup>
        </View>

        {/* 提交按钮 */}
        <View className='register-actions'>
          <Button
            type='primary'
            block
            loading={loading}
            onClick={handleSubmit}
            style={endpoint ? { backgroundColor: endpoint.color } : {}}
            className='register-button'
          >
            {loading ? '注册中...' : '立即注册'}
          </Button>
        </View>

        {/* 协议 */}
        <View className='agreement'>
          <Text className='agreement-text'>
            注册即表示同意
            <Text className='link-text' style={endpoint ? { color: endpoint.color } : {}}>
              《用户协议》
            </Text>
            和
            <Text className='link-text' style={endpoint ? { color: endpoint.color } : {}}>
              《隐私政策》
            </Text>
          </Text>
        </View>
      </View>
    </View>
  )
}

export default RegisterForm 