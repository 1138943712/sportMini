import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { Button, Card, Avatar, Dialog, Form, FormItem, Input, Picker, ConfigProvider, ActionSheet, Toast } from '@nutui/nutui-react-taro'
import { Plus, Edit, Delete, User, Calendar } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { addChildApi, editChildApi, searchChildApi, getChildDetailApi } from '@/api/child'
import './index.scss'

interface ChildInfo {
  id?: number
  realName: string
  gender: number
  birthday: string
  schoolName?: string
  grade?: string
  hobby?: string
  avatar?: string
  parentId?: number
  relationType?: number
}

const ChildManagementPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#667eea'

  const [children, setChildren] = useState<ChildInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [currentChild, setCurrentChild] = useState<ChildInfo | null>(null)
  const [showActionSheet, setShowActionSheet] = useState(false)
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null)

  // 表单数据
  const [formData, setFormData] = useState<ChildInfo>({
    realName: '',
    gender: 1,
    birthday: '',
    schoolName: '',
    grade: '',
    hobby: '',
    avatar: '',
    relationType: 1
  })

  // 性别选项
  const genderOptions = [
    { text: '男', value: 1 },
    { text: '女', value: 2 }
  ]

  // 关系类型选项
  const relationOptions = [
    { text: '父子', value: 1 },
    { text: '母子', value: 2 },
    { text: '父女', value: 3 },
    { text: '母女', value: 4 },
    { text: '其他', value: 5 }
  ]

  // 年级选项
  const gradeOptions = [
    { text: '幼儿园小班', value: '幼儿园小班' },
    { text: '幼儿园中班', value: '幼儿园中班' },
    { text: '幼儿园大班', value: '幼儿园大班' },
    { text: '一年级', value: '一年级' },
    { text: '二年级', value: '二年级' },
    { text: '三年级', value: '三年级' },
    { text: '四年级', value: '四年级' },
    { text: '五年级', value: '五年级' },
    { text: '六年级', value: '六年级' },
    { text: '初一', value: '初一' },
    { text: '初二', value: '初二' },
    { text: '初三', value: '初三' },
    { text: '高一', value: '高一' },
    { text: '高二', value: '高二' },
    { text: '高三', value: '高三' }
  ]

  // 获取子女列表
  const fetchChildren = async () => {
    try {
      setLoading(true)
      const res = await searchChildApi({})
      console.log('获取子女列表成功:', res)
      if (res && Array.isArray(res)) {
        setChildren(res)
      }
    } catch (error) {
      console.error('获取子女列表失败:', error)
      Taro.showToast({
        title: '获取子女列表失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  // 添加子女
  const handleAddChild = async () => {
    try {
      if (!formData.realName.trim()) {
        Taro.showToast({
          title: '请输入子女姓名',
          icon: 'none'
        })
        return
      }

      if (!formData.birthday) {
        Taro.showToast({
          title: '请选择生日',
          icon: 'none'
        })
        return
      }

      const res = await addChildApi(formData)
      console.log('添加子女成功:', res)
      
      Taro.showToast({
        title: '添加成功',
        icon: 'success'
      })
      
      setShowAddDialog(false)
      resetForm()
      fetchChildren()
    } catch (error) {
      console.error('添加子女失败:', error)
      Taro.showToast({
        title: '添加失败',
        icon: 'none'
      })
    }
  }

  // 编辑子女
  const handleEditChild = async () => {
    try {
      if (!formData.realName.trim()) {
        Taro.showToast({
          title: '请输入子女姓名',
          icon: 'none'
        })
        return
      }

      if (!formData.birthday) {
        Taro.showToast({
          title: '请选择生日',
          icon: 'none'
        })
        return
      }

      const res = await editChildApi(formData)
      console.log('编辑子女成功:', res)
      
      Taro.showToast({
        title: '编辑成功',
        icon: 'success'
      })
      
      setShowEditDialog(false)
      resetForm()
      fetchChildren()
    } catch (error) {
      console.error('编辑子女失败:', error)
      Taro.showToast({
        title: '编辑失败',
        icon: 'none'
      })
    }
  }

  // 删除子女
  const handleDeleteChild = async (childId: number) => {
    try {
      // 这里需要添加删除API
      console.log('删除子女:', childId)
      
      Taro.showToast({
        title: '删除成功',
        icon: 'success'
      })
      
      fetchChildren()
    } catch (error) {
      console.error('删除子女失败:', error)
      Taro.showToast({
        title: '删除失败',
        icon: 'none'
      })
    }
  }

  // 重置表单
  const resetForm = () => {
    setFormData({
      realName: '',
      gender: 1,
      birthday: '',
      schoolName: '',
      grade: '',
      hobby: '',
      avatar: '',
      relationType: 1
    })
    setCurrentChild(null)
  }

  // 打开添加对话框
  const openAddDialog = () => {
    resetForm()
    setShowAddDialog(true)
  }

  // 打开编辑对话框
  const openEditDialog = async (child: ChildInfo) => {
    try {
      if (child.id) {
        const res = await getChildDetailApi(child.id)
        console.log('获取子女详情成功:', res)
        if (res) {
          setFormData(res)
          setCurrentChild(res)
          setShowEditDialog(true)
        }
      }
    } catch (error) {
      console.error('获取子女详情失败:', error)
      Taro.showToast({
        title: '获取详情失败',
        icon: 'none'
      })
    }
  }

  // 显示操作菜单
  const showChildActions = (childId: number) => {
    setSelectedChildId(childId)
    setShowActionSheet(true)
  }

  // 处理操作菜单选择
  const handleActionSelect = (action: string) => {
    setShowActionSheet(false)
    
    if (!selectedChildId) return
    
    const child = children.find(c => c.id === selectedChildId)
    if (!child) return

    switch (action) {
      case 'edit':
        openEditDialog(child)
        break
      case 'delete':
        Taro.showModal({
          title: '确认删除',
          content: `确定要删除子女"${child.realName}"吗？`,
          success: (res) => {
            if (res.confirm) {
              handleDeleteChild(selectedChildId)
            }
          }
        })
        break
    }
  }

  // 格式化性别
  const formatGender = (gender: number) => {
    return gender === 1 ? '男' : '女'
  }

  // 格式化关系类型
  const formatRelationType = (relationType: number) => {
    const relation = relationOptions.find(r => r.value === relationType)
    return relation ? relation.text : '未知'
  }

  // 计算年龄
  const calculateAge = (birthday: string) => {
    if (!birthday) return ''
    const birth = new Date(birthday)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return `${age}岁`
  }

  useEffect(() => {
    fetchChildren()
  }, [])

  if (loading) {
    return (
      <View className="child-management-page">
        <View className="loading-container">
          <Text className="loading-text">加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className="child-management-page">
        {/* 头部 */}
        <View className="page-header">
          <View className="header-content">
            <View className="header-left">
              <User size="20" color={themeColor} />
              <Text className="page-title">子女管理</Text>
            </View>
            <Button
              type="primary"
              size="small"
              icon={<Plus size="14" />}
              onClick={openAddDialog}
            >
              添加子女
            </Button>
          </View>
        </View>

        {/* 子女列表 */}
        <View className="children-list">
          {children.length > 0 ? (
            children.map((child) => (
              <Card key={child.id} className="child-card">
                <View className="child-content">
                  <Avatar
                    size="large"
                    src={child.avatar}
                    className="child-avatar"
                  >
                    {child.realName.charAt(0)}
                  </Avatar>
                  
                  <View className="child-info">
                    <View className="child-basic">
                      <Text className="child-name">{child.realName}</Text>
                      <Text className="child-gender">{formatGender(child.gender)}</Text>
                    </View>
                    
                    <View className="child-details">
                      {child.birthday && (
                        <Text className="child-age">{calculateAge(child.birthday)}</Text>
                      )}
                      {child.grade && (
                        <Text className="child-grade">{child.grade}</Text>
                      )}
                    </View>
                    
                    {child.schoolName && (
                      <Text className="child-school">{child.schoolName}</Text>
                    )}
                    
                    {child.hobby && (
                      <Text className="child-hobby">爱好：{child.hobby}</Text>
                    )}
                  </View>
                  
                  <View className="child-actions">
                    <Button
                      size="small"
                      type="default"
                      icon={<Edit size="12" />}
                      onClick={() => openEditDialog(child)}
                    >
                      编辑
                    </Button>
                  </View>
                </View>
              </Card>
            ))
          ) : (
            <View className="empty-state">
              <User size="48" color="#ccc" />
              <Text className="empty-text">暂无子女信息</Text>
              <Text className="empty-desc">点击右上角添加子女</Text>
            </View>
          )}
        </View>

        {/* 添加子女对话框 */}
        <Dialog
          title="添加子女"
          visible={showAddDialog}
          onClose={() => setShowAddDialog(false)}
          onConfirm={handleAddChild}
          confirmText="确认添加"
          cancelText="取消"
        >
          <Form>
            <FormItem label="姓名" required>
              <Input
                placeholder="请输入子女姓名"
                value={formData.realName}
                onChange={(value) => setFormData({ ...formData, realName: value })}
              />
            </FormItem>
            
            <FormItem label="性别" required>
              <Picker
                options={genderOptions}
                value={formData.gender}
                onConfirm={(value) => setFormData({ ...formData, gender: value as number })}
              >
                <View className="picker-display">
                  {formatGender(formData.gender)}
                </View>
              </Picker>
            </FormItem>
            
            <FormItem label="生日" required>
              <Picker
                type="date"
                value={formData.birthday}
                onConfirm={(value) => setFormData({ ...formData, birthday: value as string })}
              >
                <View className="picker-display">
                  {formData.birthday || '请选择生日'}
                </View>
              </Picker>
            </FormItem>
            
            <FormItem label="年级">
              <Picker
                options={gradeOptions}
                value={formData.grade}
                onConfirm={(value) => setFormData({ ...formData, grade: value as string })}
              >
                <View className="picker-display">
                  {formData.grade || '请选择年级'}
                </View>
              </Picker>
            </FormItem>
            
            <FormItem label="学校">
              <Input
                placeholder="请输入学校名称"
                value={formData.schoolName}
                onChange={(value) => setFormData({ ...formData, schoolName: value })}
              />
            </FormItem>
            
            <FormItem label="爱好">
              <Input
                placeholder="请输入兴趣爱好"
                value={formData.hobby}
                onChange={(value) => setFormData({ ...formData, hobby: value })}
              />
            </FormItem>
            
            <FormItem label="关系">
              <Picker
                options={relationOptions}
                value={formData.relationType}
                onConfirm={(value) => setFormData({ ...formData, relationType: value as number })}
              >
                <View className="picker-display">
                  {formatRelationType(formData.relationType || 1)}
                </View>
              </Picker>
            </FormItem>
          </Form>
        </Dialog>

        {/* 编辑子女对话框 */}
        <Dialog
          title="编辑子女"
          visible={showEditDialog}
          onClose={() => setShowEditDialog(false)}
          onConfirm={handleEditChild}
          confirmText="确认修改"
          cancelText="取消"
        >
          <Form>
            <FormItem label="姓名" required>
              <Input
                placeholder="请输入子女姓名"
                value={formData.realName}
                onChange={(value) => setFormData({ ...formData, realName: value })}
              />
            </FormItem>
            
            <FormItem label="性别" required>
              <Picker
                options={genderOptions}
                value={formData.gender}
                onConfirm={(value) => setFormData({ ...formData, gender: value as number })}
              >
                <View className="picker-display">
                  {formatGender(formData.gender)}
                </View>
              </Picker>
            </FormItem>
            
            <FormItem label="生日" required>
              <Picker
                type="date"
                value={formData.birthday}
                onConfirm={(value) => setFormData({ ...formData, birthday: value as string })}
              >
                <View className="picker-display">
                  {formData.birthday || '请选择生日'}
                </View>
              </Picker>
            </FormItem>
            
            <FormItem label="年级">
              <Picker
                options={gradeOptions}
                value={formData.grade}
                onConfirm={(value) => setFormData({ ...formData, grade: value as string })}
              >
                <View className="picker-display">
                  {formData.grade || '请选择年级'}
                </View>
              </Picker>
            </FormItem>
            
            <FormItem label="学校">
              <Input
                placeholder="请输入学校名称"
                value={formData.schoolName}
                onChange={(value) => setFormData({ ...formData, schoolName: value })}
              />
            </FormItem>
            
            <FormItem label="爱好">
              <Input
                placeholder="请输入兴趣爱好"
                value={formData.hobby}
                onChange={(value) => setFormData({ ...formData, hobby: value })}
              />
            </FormItem>
            
            <FormItem label="关系">
              <Picker
                options={relationOptions}
                value={formData.relationType}
                onConfirm={(value) => setFormData({ ...formData, relationType: value as number })}
              >
                <View className="picker-display">
                  {formatRelationType(formData.relationType || 1)}
                </View>
              </Picker>
            </FormItem>
          </Form>
        </Dialog>
      </View>
    </ConfigProvider>
  )
}

export default ChildManagementPage