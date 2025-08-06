import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app'
import {
  Button,
  Input,
  Cell,
  CellGroup,
  Divider,
  Dialog,
  Form,
  FormItem
} from '@nutui/nutui-react-taro'
import {
  User,
  Clock,
  Phone,
  Message,
  Star,
  Eye,
  Close,
} from '@nutui/icons-react-taro'
import RegisterForm from '@/components/RegisterForm/RegisterForm'
import { login, wechatLogin } from '@/api/user'
import './login.scss'
import { sendSmsCodeApi } from '@/api/common'

const Login = () => {
  const { endpoint } = useAppStore()
  const [loginType, setLoginType] = useState<'password' | 'sms'>('password')
  const [showRegister, setShowRegister] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  // 表单数据
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone: '',
    smsCode: '',
  })

  // 验证码倒计时
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    // 设置导航栏颜色
    if (endpoint) {
      Taro.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: endpoint.color,
        animation: {
          duration: 300,
          timingFunc: 'easeInOut',
        },
      })
    }
  }, [endpoint])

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
    const res = await sendSmsCodeApi({
        phone: formData.phone,
        type: 'verification'
      })

      setCountdown(60)
      // 在开发环境下，设置验证码为返回data
      if (process.env.NODE_ENV === 'development') {
        console.log(res);

        setFormData({
          ...formData,
          smsCode: res
        })
      }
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

  // 账号密码登录
  const handlePasswordLogin = async () => {
    if (!formData.username || !formData.password) {
      Taro.showToast({
        title: '请填写完整信息',
        icon: 'none',
        duration: 2000
      })
      return
    }

    setLoading(true)
    try {
      // TODO: 调用登录API
      const res = await login({
        username: formData.username,
        password: formData.password
      })

      // 从响应结果中获取token并存储
      const token = res?.token || res?.accessToken
      if (token) {
        Taro.setStorageSync('token', token)
      }

      Taro.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 2000
      })

      // 获取选择的体育馆信息
      const selectedGym = Taro.getStorageSync('selectedGym')

      // 登录成功后跳转到场地列表页面
      if (selectedGym) {
        Taro.reLaunch({ url: `/pages/venue-list/index?gymId=${selectedGym.id}` })
      } else if (endpoint) {
        // 如果没有选择体育馆，跳转到默认端点页面
        Taro.reLaunch({ url: endpoint.route })
      }
    } catch (error) {
      Taro.showToast({
        title: '登录失败，请重试',
        icon: 'none',
        duration: 2000
      })
    } finally {
      setLoading(false)
    }
  }
  const getUserType = () => {
    if (!endpoint) return 1
    // 根据endpoint.id来判断用户类型
    // 1-会员端，2-家长端，3-团体端，4-教练端，5-员工端
    switch (endpoint.id) {
      case 1:
        return 1 // 会员
      case 2:
        return 2 // 家长
      case 3:
        return 3 // 团体
      case 4:
        return 4 // 教练
      case 5:
        return 5 // 员工
      default:
        return 1 // 默认为会员
    }
  }
  // 获取微信登录的code
  const getWechatLoginCode = async () => {
    return new Promise<string>((resolve, reject) => {
      Taro.login({
        success: (res) => {
          if (res.code) {
            resolve(res.code)
          } else {
            reject(new Error('获取微信登录code失败'))
          }
        },
        fail: (error) => {
          reject(error)
        }
      })
    })
  }
  // 验证码登录
  const handleSmsLogin = async () => {
 if (!formData.phone || !formData.smsCode) {
      Taro.showToast({
        title: '请填写完整信息',
        icon: 'none',
        duration: 2000
      })
      return
    }

    setLoading(true)
    try {
      // TODO: 调用验证码登录API
      await handleWechatLogin()
      const res = await login({
        phone: formData.phone,
        code: formData.smsCode,
        openId: Taro.getStorageSync('openid'),
        deptId: 0,
        // ，1-会员，2-家长，3-团体，4-教练，5-员工，6-子女,示例值(1)
        userType: getUserType()
      })

      // 从响应结果中获取token并存储
      const token = res?.token || res?.accessToken
      if (token) {
        Taro.setStorageSync('token', token)
      }

      console.log(res);

      Taro.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 2000
      })

      // 获取选择的体育馆信息
      const selectedGym = Taro.getStorageSync('selectedGym')

      // 登录成功后跳转到场地列表页面
      if (selectedGym) {
        Taro.reLaunch({ url: `/pages/venue-list/index?gymId=${selectedGym.id}` })
      } else if (endpoint) {
        // 如果没有选择体育馆，跳转到默认端点页面
        Taro.reLaunch({ url: endpoint.route })
      }
    } catch (error) {
      Taro.showToast({
        title: '登录失败，请重试',
        icon: 'none',
        duration: 2000
      })
    } finally {
      setLoading(false)
    }
  }

  // 微信登录
  const handleWechatLogin = async () => {
    setLoading(true)
    try {
      // 获取微信登录code
      const loginResult = await getWechatLoginCode()

      // 调用后端微信登录API
      const result = await wechatLogin({
        code: loginResult
      })

      // 从响应结果中获取openid
      const openid = result?.openid || result?.openId
      if (openid) {
        // 可以将openid存储到本地或状态中，供后续使用
        Taro.setStorageSync('openid', openid)
      }

      // 检查是否有用户信息
      const user = result?.user
      if (user) {
        // 如果有用户信息，从user对象中获取token并存储
        const token = result?.token || user?.token
        if (token) {
          Taro.setStorageSync('token', token)
        }

        Taro.showToast({
          title: '微信登录成功',
          icon: 'success',
          duration: 2000
        })

        // 获取选择的体育馆信息
        const selectedGym = Taro.getStorageSync('selectedGym')

        // 登录成功后跳转到场地列表页面
        // if (selectedGym) {
        //   Taro.reLaunch({ url: `/pages/venue-list/index?gymId=${selectedGym.id}` })
        // } else if (endpoint) {
          // 如果没有选择体育馆，跳转到默认端点页面
          Taro.reLaunch({ url: endpoint.route })
        // }
      } else {
        // 如果没有用户信息，提示需要手机验证码登录
        Taro.showToast({
          title: '请使用手机验证码登录',
          icon: 'none',
          duration: 2000
        })
        // 切换到验证码登录模式
        setLoginType('sms')
      }
    } catch (error) {
      console.error('微信登录失败：', error)
      // 不需要显示Toast，因为拦截器已经处理了
    } finally {
      setLoading(false)
    }
  }

  // 注册成功回调
  const handleRegisterSuccess = () => {
    setShowRegister(false)
    Taro.showToast({
      title: '注册成功，请登录',
      icon: 'success',
      duration: 2000
    })
  }

  // 跳过登录
  const handleSkipLogin = () => {
    // 获取选择的体育馆信息
    const selectedGym = Taro.getStorageSync('selectedGym')

    // if (selectedGym) {
    //   // 如果有选择的体育馆，直接跳转到场地列表页面
    //   Taro.reLaunch({ url: `/pages/venue-list/index?gymId=${selectedGym.id}` })
    // } else if (endpoint) {
      // 如果没有选择体育馆，跳转到默认端点页面
      Taro.reLaunch({ url: endpoint.route })
    // } else {
    //   // 默认跳转到体育馆选择页面
    //   Taro.reLaunch({ url: '/pages/gym-selection/index' })
    // }
  }

  return (
    <View className='login-container'>
      {/* 头部 */}
      <View className='login-header'>
        <Text className='welcome-text'>
          欢迎使用{endpoint?.name || '系统'}
        </Text>
        <Text className='subtitle'>请选择登录方式</Text>
      </View>

      {/* 登录表单 */}
      {!showRegister ? (
        <View className='login-content'>
          {/* 登录方式切换 */}
          <View className='login-type-switch'>
            <Button
              type={loginType === 'password' ? 'primary' : 'default'}
              size='small'
              onClick={() => setLoginType('password')}
              style={loginType === 'password' && endpoint ? { backgroundColor: endpoint.color } : {}}
            >
              账号密码登录
            </Button>
            <Button
              type={loginType === 'sms' ? 'primary' : 'default'}
              size='small'
              onClick={() => setLoginType('sms')}
              style={loginType === 'sms' && endpoint ? { backgroundColor: endpoint.color } : {}}
            >
              验证码登录
            </Button>
          </View>

          {/* 账号密码登录 */}
          {loginType === 'password' && (
            <CellGroup>
              <Cell>
                <Input
                  placeholder='请输入用户名/手机号'
                  value={formData.username}
                  onChange={(value) => setFormData(prev => ({ ...prev, username: value }))}
                />
              </Cell>
              <Cell>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='请输入密码'
                  value={formData.password}
                  onChange={(value) => setFormData(prev => ({ ...prev, password: value }))}
                />
              </Cell>
            </CellGroup>
          )}

          {/* 验证码登录 */}
          {loginType === 'sms' && (
            <CellGroup>
              <Cell>
                <Input
                  placeholder='请输入手机号'
                  value={formData.phone}
                  onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
                />
              </Cell>
              <Cell>
                <Input
                  placeholder='请输入验证码'
                  value={formData.smsCode}
                  onChange={(value) => setFormData(prev => ({ ...prev, smsCode: value }))}
                />
                <Button
                  size='small'
                  type='primary'
                  disabled={countdown > 0}
                  onClick={sendSmsCode}
                  style={endpoint ? { backgroundColor: endpoint.color } : {}}
                >
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </Button>
              </Cell>
            </CellGroup>
          )}

          {/* 登录按钮 */}
          <View className='login-actions'>
            <Button
              type='primary'
              block
              loading={loading}
              onClick={loginType === 'password' ? handlePasswordLogin : handleSmsLogin}
              style={endpoint ? { backgroundColor: endpoint.color } : {}}
            >
              {loading ? '登录中...' : '登录'}
            </Button>

            {/* 跳过登录按钮 */}
            <Button
              type='default'
              block
              onClick={handleSkipLogin}
              style={{ marginTop: '10px' }}
            >
              跳过登录，先看看
            </Button>
          </View>

          {/* 微信登录 */}
          <View className='wechat-login'>
            <Divider>或</Divider>
            <Button
              type='default'
              block
              icon={<img src={require('@/assets/images/wechat.svg')} style={{width: '20px', height: '20px'}} />}
              onClick={handleWechatLogin}
              loading={loading}
              style={{
                backgroundColor: '#07C160',
                color: '#fff',
                border: 'none'
              }}
            >
              微信登录
            </Button>
          </View>

          {/* 注册链接 */}
          <View className='register-link'>
            <Text>还没有账号？</Text>
            <Text
              className='link-text'
              onClick={() => setShowRegister(true)}
              style={endpoint ? { color: endpoint.color } : {}}
            >
              立即注册
            </Text>
          </View>
        </View>
      ) : (
        /* 注册表单 */
        <RegisterForm
          endpoint={endpoint}
          onSuccess={handleRegisterSuccess}
          onBack={() => setShowRegister(false)}
        />
      )}
    </View>
  )
}

export default Login
