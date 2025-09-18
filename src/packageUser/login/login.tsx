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
  FormItem, Image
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
import { login, wechatLogin, register } from '@/api/user'
import { sendSmsCodeApi } from '@/api/common'
import { chooseImage, uploadFile } from '@/utils/upload'
import { addBaseUrl } from '@/utils/tools'

import './login.scss'

const Login = () => {
  const { endpoint } = useAppStore()
  const [showRegister, setShowRegister] = useState(false)
  const [showPhoneLogin, setShowPhoneLogin] = useState(false)
  const [loading, setLoading] = useState(false)

  // 表单数据
  const [formData, setFormData] = useState({
    phone: '',
    smsCode: '',
  })

  // 验证码倒计时
  const [countdown, setCountdown] = useState(0)

  // 注册表单数据
  const [registerData, setRegisterData] = useState({
    phone: '',
    smsCode: '',
    nickname: '',
    avatar: ''
  })
  const [registerCountdown, setRegisterCountdown] = useState(0)
  const [registerLoading, setRegisterLoading] = useState(false)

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
      // if (process.env.NODE_ENV === 'development') {
      //   console.log(res);
      //
      //   setFormData({
      //     ...formData,
      //     smsCode: res
      //   })
      // }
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

  // 注册验证码发送
  const sendRegisterSmsCode = async () => {
    if (!registerData.phone) {
      Taro.showToast({ title: '请输入手机号', icon: 'none', duration: 2000 })
      return
    }
    if (!/^1[3-9]\d{9}$/.test(registerData.phone)) {
      Taro.showToast({ title: '请输入正确的手机号', icon: 'none', duration: 2000 })
      return
    }
    setRegisterLoading(true)
    try {
      const res = await sendSmsCodeApi({
        phone: registerData.phone,
        type: 'verification'
      })
      setRegisterCountdown(60)
      // if (process.env.NODE_ENV === 'development') {
      //   setRegisterData({ ...registerData, smsCode: res })
      // }
      const timer = setInterval(() => {
        setRegisterCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      Taro.showToast({ title: '验证码已发送', icon: 'success', duration: 2000 })
    } catch {
      Taro.showToast({ title: '发送失败，请重试', icon: 'none', duration: 2000 })
    } finally {
      setRegisterLoading(false)
    }
  }

  // 注册头像上传
  const handleRegisterAvatarUpload = async () => {
    setRegisterLoading(true)
    try {
      const imagePaths = await chooseImage(1)
      if (imagePaths.length > 0) {
        // 可根据实际情况上传到服务器
        // const uploadUrl = await uploadFile({ ... })
        setRegisterData(prev => ({
          ...prev,
          avatar: addBaseUrl(imagePaths[0])
        }))
        Taro.showToast({ title: '头像已选择', icon: 'success', duration: 1500 })
      }
    } catch {
      Taro.showToast({ title: '头像选择失败', icon: 'none', duration: 2000 })
    } finally {
      setRegisterLoading(false)
    }
  }

  // 获取用户类型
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
    await handleWechatLogin()
    const res = await login({
      phone: formData.phone,
      code: formData.smsCode,
      openId: Taro.getStorageSync('openid'),
      deptId: 0,
      // ，1-会员，2-家长，3-团体，4-教练，5-员工，6-子女,示例值(1)
      userType: getUserType()
    })

    // 检查登录是否成功
    if (!res || !res.success) {
      // 如果返回的结果表示失败，显示错误信息
      const errorMsg = res?.msg || '验证码错误或已过期'
      Taro.showToast({
        title: errorMsg,
        icon: 'none',
        duration: 2000
      })
      return
    }

    // 从响应结果中获取token并存储
    const token = res?.token || res?.accessToken
    if (token) {
      // 清除旧token，存储新token
      Taro.removeStorageSync('token')
      Taro.setStorageSync('token', token)
    } else {
      // 如果没有token，可能是API格式不对
      Taro.showToast({
        title: '登录信息无效',
        icon: 'none',
        duration: 2000
      })
      return
    }

    Taro.showToast({
      title: '登录成功',
      icon: 'success',
      duration: 2000
    })

    // 获取选择的体育馆和身份信息
    const selectedGym = Taro.getStorageSync('selectedGym')
    const selectedIdentity = Taro.getStorageSync('selectedIdentity')

    // 登录成功后根据选择的身份跳转到对应页面
    if (selectedIdentity && selectedIdentity.route) {
      Taro.reLaunch({ url: selectedIdentity.route })
    } else if (selectedGym) {
      // 如果没有身份信息但有体育馆信息，跳转到场地列表页面
      Taro.reLaunch({ url: `/packageVenue/venue-list/index?gymId=${selectedGym.id}` })
    } else if (endpoint) {
      // 如果没有选择体育馆，跳转到默认端点页面
      Taro.reLaunch({ url: endpoint.route })
    }
  } catch (error) {
    // 处理具体的错误类型
    let errorMsg = '登录失败，请重试'

    // 如果错误对象中包含message或msg字段，使用它作为错误消息
    if (typeof error === 'object' && error !== null) {
      if ('message' in error && typeof error.message === 'string') {
        errorMsg = error.message
      } else if ('msg' in error && typeof error.msg === 'string') {
        errorMsg = error.msg
      } else if ('response' in error && error.response && typeof error.response === 'object') {
        // 尝试从response中获取错误信息
        const response = error.response
        if ('data' in response && typeof response.data === 'object' && response.data !== null) {
          const data = response.data
          if ('msg' in data && typeof data.msg === 'string') {
            errorMsg = data.msg
          }
        }
      }
    }

    Taro.showToast({
      title: errorMsg,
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
        code: loginResult,
        userType: getUserType()
      })
      console.log('result', result)
      if (result.registered === false) {
        // 如果用户未注册，提示需要注册
        Taro.showToast({
          title: '用户未注册，请先注册',
          icon: 'none',
          duration: 1000
        })
        // 切换到注册模式
        setShowRegister(true)
        return
      }

      // 从响应结果中获取openid
      const openid = result?.openId || result?.user?.openId
      if (openid) {
        // 可以将openid存储到本地或状态中，供后续使用
        Taro.setStorageSync('openid', openid)
      }

      // 检查是否有用户信息
      const user = result?.user
      if (user) {
        // 如果有用户信息，从响应结果中获取token并存储
        const token = result?.token || user?.token
        if (token) {
          // 清除旧token，存储新token
          Taro.removeStorageSync('token')
          Taro.setStorageSync('token', token)
        }

        Taro.showToast({
          title: '微信登录成功',
          icon: 'success',
          duration: 2000
        })

        // 获取选择的体育馆和身份信息
        const selectedGym = Taro.getStorageSync('selectedGym')
        const selectedIdentity = Taro.getStorageSync('selectedIdentity')

        // 登录成功后根据选择的身份跳转到对应页面
        if (selectedIdentity && selectedIdentity.route) {
          Taro.reLaunch({ url: selectedIdentity.route })
        } else if (selectedGym) {
          // 如果没有身份信息但有体育馆信息，跳转到场地列表页面
          Taro.reLaunch({ url: `/packageVenue/venue-list/index?gymId=${selectedGym.id}` })
        } else if (endpoint?.route) {
          // 如果没有选择体育馆，跳转到默认端点页面
          Taro.reLaunch({ url: endpoint.route })
        }
      } else {
        // 如果没有用户信息，提示需要手机验证码登录
        // Taro.showToast({
        //   title: '请使用手机验证码登录',
        //   icon: 'none',
        //   duration: 2000
        // })
        // 切换到验证码登录模式
        // setLoginType('sms')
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
      if (endpoint?.route) {
        Taro.reLaunch({ url: endpoint.route })
      }
    // } else {
    //   // 默认跳转到体育馆选择页面
    //   Taro.reLaunch({ url: '/pages/gym-selection/index' })
    // }
  }

  // 注册提交
  const handleRegister = async () => {
    const { phone, smsCode, nickname, avatar } = registerData
    if (!phone || !smsCode || !nickname) {
      Taro.showToast({ title: '请填写完整信息', icon: 'none', duration: 2000 })
      return
    }
    setRegisterLoading(true)
    try {
      await handleWechatLogin()
      const res = await register({
        phone,
        code: smsCode,
        nickname,
        // 去除头像的baseUrl部分，只保留路径
        avatar:  avatar ? avatar.replace(/^https?:\/\/[^\/]+/i, '') : '',
        userType: getUserType(),
        openId: Taro.getStorageSync('openid')
      })

      // 检查注册是否成功
      if (!res || !res.success) {
        const errorMsg = res?.msg || '注册失败，验证码可能错误或已过期'
        Taro.showToast({
          title: errorMsg,
          icon: 'none',
          duration: 2000
        })
        return
      }

      handleRegisterSuccess()
    } catch (error) {
      let errorMsg = '注册失败，请重试'

      // 提取错误信息
      if (typeof error === 'object' && error !== null) {
        if ('message' in error && typeof error.message === 'string') {
          errorMsg = error.message
        } else if ('msg' in error && typeof error.msg === 'string') {
          errorMsg = error.msg
        }
      }

      Taro.showToast({ title: errorMsg, icon: 'none', duration: 2000 })
    } finally {
      setRegisterLoading(false)
    }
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
          {/* 微信登录 - 默认选项 */}
          <View className='wechat-login'>
            <Button
              type='default'
              block
              icon={<img src={require('@/assets/images/wechat.svg')} style={{width: '20px', height: '20px'}} />}
              onClick={handleWechatLogin}
              loading={loading}
              style={{
                backgroundColor: '#07C160',
                color: '#fff',
                border: 'none',
                marginBottom: '20px'
              }}
            >
              微信登录
            </Button>
          </View>

          {/* 手机号登录选择按钮 */}
          {!showPhoneLogin && (
            <View className='phone-login-entry'>
              <Button
                type='default'
                block
                onClick={() => setShowPhoneLogin(true)}
                style={{
                  backgroundColor: '#f5f5f5',
                  color: '#333',
                  border: '1px solid #ddd',
                  marginBottom: '20px'
                }}
              >
                手机号登录
              </Button>
            </View>
          )}

          {/* 手机号登录表单 */}
          {showPhoneLogin && (
            <View className='phone-login-form' style={{ marginBottom: '20px' }}>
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

              <Button
                type='primary'
                block
                loading={loading}
                onClick={handleSmsLogin}
                style={{
                  marginTop: '15px',
                  ...(endpoint ? { backgroundColor: endpoint.color } : {})
                }}
              >
                {loading ? '登录中...' : '手机号登录'}
              </Button>

              <Button
                type='default'
                block
                onClick={() => setShowPhoneLogin(false)}
                style={{
                  marginTop: '10px',
                  backgroundColor: 'transparent',
                  color: '#999',
                  border: 'none'
                }}
              >
                返回微信登录
              </Button>
            </View>
          )}

          {/* 底部区域 - 跳过登录和注册新账号 */}
          <View style={{ position: 'absolute', bottom: 40, left: 0, right: 0, padding: '0 15px' }}>
            {/* 注册新账号按钮 */}
            <View style={{ marginBottom: 15 }}>
              <Button
                type='default'
                block
                onClick={() => setShowRegister(true)}
                style={{
                  backgroundColor: '#f5f5f5',
                  color: '#333',
                  border: '1px solid #ddd'
                }}
              >
                注册新账号
              </Button>
            </View>

            {/* 跳过登录按钮 */}
            <View className='skip-login'>
              <Button
                type='default'
                block
                onClick={handleSkipLogin}
                style={{
                  backgroundColor: 'transparent',
                  color: '#999',
                  border: 'none'
                }}
              >
                跳过登录，先看看
              </Button>
            </View>
          </View>
        </View>
      ) : (
        // 注册表单
        <View className='register-form'>
          <CellGroup>
            <Cell>
              <Input
                placeholder='请输入昵称'
                value={registerData.nickname}
                onChange={value => setRegisterData(prev => ({ ...prev, nickname: value }))}
                maxLength={20}
                type="nickname"
              />
            </Cell>
            <Cell>
              <View style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                {registerData.avatar ? (
                  <View style={{ marginRight: '15px', position: 'relative' }}>
                    <img
                      src={registerData.avatar}
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '1px solid #eaeaea'
                      }}
                    />
                    <View
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        backgroundColor: '#fff',
                        borderRadius: '50%',
                        padding: '2px',
                        border: '1px solid #eaeaea'
                      }}
                      onClick={handleRegisterAvatarUpload}
                    >
                      <Image
                        src={require('@/assets/images/camera.png')}
                        style={{ width: 20, height: 20 }}
                      />
                    </View>
                  </View>
                ) : (
                  <View
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      backgroundColor: '#f5f5f5',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: '15px',
                      border: '1px dashed #ccc'
                    }}
                    onClick={handleRegisterAvatarUpload}
                  >
                    <img
                      src={require('@/assets/images/camera.png')}
                      style={{ width: 24, height: 24, opacity: 0.6 }}
                    />
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: '14px', color: '#666' }}>
                    {registerData.avatar ? '点击头像更换' : '请上传您的头像'}
                  </Text>
                  <Text style={{ fontSize: '12px', color: '#999', display: 'block', marginTop: '4px' }}>
                    支持JPG、PNG格式
                  </Text>
                </View>
              </View>
            </Cell>
            <Cell>
              <Input
                placeholder='请输入手机号'
                value={registerData.phone}
                onChange={value => setRegisterData(prev => ({ ...prev, phone: value }))}
              />
            </Cell>
            <Cell>
              <Input
                placeholder='请输入验证码'
                value={registerData.smsCode}
                onChange={value => setRegisterData(prev => ({ ...prev, smsCode: value }))}
              />
              <Button
                size='small'
                type='primary'
                disabled={registerCountdown > 0}
                onClick={sendRegisterSmsCode}
                style={endpoint ? { backgroundColor: endpoint.color } : {}}
              >
                {registerCountdown > 0 ? `${registerCountdown}s` : '获取验证码'}
              </Button>
            </Cell>

          </CellGroup>
          <Button
            type='primary'
            block
            loading={registerLoading}
            onClick={handleRegister}
            style={{
              marginTop: '15px',
              ...(endpoint ? { backgroundColor: endpoint.color } : {})
            }}
          >
            {registerLoading ? '注册中...' : '注册'}
          </Button>
          <Button
            type='default'
            block
            onClick={() => setShowRegister(false)}
            style={{
              marginTop: '10px',
              backgroundColor: 'transparent',
              color: '#999',
              border: 'none'
            }}
          >
            返回登录
          </Button>
        </View>
      )}


    </View>
  )
}

export default Login
