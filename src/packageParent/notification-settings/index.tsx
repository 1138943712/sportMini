import React, { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import {
  Cell,
  CellGroup,
  Switch,
  Button,
  Loading,
  Divider
} from '@nutui/nutui-react-taro';
import { ArrowLeft, Message, Wallet, Fabulous } from '@nutui/icons-react-taro';
import './index.scss';

// 通知设置接口
interface NotificationSettings {
  enrollmentSuccess: boolean; // 报名成功通知
  rechargeSuccess: boolean;   // 充值成功通知
  courseReminder: boolean;    // 课程提醒
  paymentReminder: boolean;   // 支付提醒
  systemNotification: boolean; // 系统通知
  promotionNotification: boolean; // 优惠活动通知
}

const NotificationSettingsPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<NotificationSettings>({
    enrollmentSuccess: true,
    rechargeSuccess: true,
    courseReminder: true,
    paymentReminder: true,
    systemNotification: true,
    promotionNotification: false
  });

  // 模拟获取通知设置
  const fetchNotificationSettings = async () => {
    try {
      setLoading(true);

      // 模拟API延迟
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 模拟从服务器获取设置
      const mockSettings: NotificationSettings = {
        enrollmentSuccess: true,
        rechargeSuccess: true,
        courseReminder: true,
        paymentReminder: false,
        systemNotification: true,
        promotionNotification: false
      };

      setSettings(mockSettings);
    } catch (error) {
      console.error('获取通知设置失败:', error);
      Taro.showToast({
        title: '获取设置失败',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // 保存通知设置
  const saveNotificationSettings = async () => {
    try {
      setSaving(true);

      // 模拟API延迟
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 模拟保存到服务器
      console.log('保存通知设置:', settings);

      Taro.showToast({
        title: '设置保存成功',
        icon: 'success'
      });
    } catch (error) {
      console.error('保存通知设置失败:', error);
      Taro.showToast({
        title: '保存失败',
        icon: 'error'
      });
    } finally {
      setSaving(false);
    }
  };

  // 处理开关切换
  const handleSwitchChange = (key: keyof NotificationSettings, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // 返回上一页
  const handleGoBack = () => {
    Taro.navigateBack();
  };

  // 重置设置
  const handleReset = () => {
    Taro.showModal({
      title: '确认重置',
      content: '确定要重置所有通知设置为默认值吗？',
      success: (res) => {
        if (res.confirm) {
          setSettings({
            enrollmentSuccess: true,
            rechargeSuccess: true,
            courseReminder: true,
            paymentReminder: true,
            systemNotification: true,
            promotionNotification: false
          });
          Taro.showToast({
            title: '已重置为默认设置',
            icon: 'success'
          });
        }
      }
    });
  };

  useEffect(() => {
    fetchNotificationSettings();
  }, []);

  if (loading) {
    return (
      <View className="notification-settings-page">
        <View className="loading-container">
          <Loading type="spinner" size="24" />
          <Text>加载中...</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="notification-settings-page">

      {/* 设置内容 */}
      <View className="settings-content">
        {/* 重要通知 */}
        <View className="settings-section">
          <View className="section-header">
            <Fabulous className="section-icon" size="18"/>
            <Text className="section-title">重要通知</Text>
          </View>
          <Text className="section-description">关键业务相关的通知提醒</Text>

          <CellGroup>
            <Cell
              title="报名成功通知"
              description="孩子成功报名课程时接收通知"
              extra={
                <Switch
                  checked={settings.enrollmentSuccess}
                  onChange={(value) => handleSwitchChange('enrollmentSuccess', value)}
                />
              }
            />
            <Cell
              title="充值成功通知"
              description="账户充值成功时接收通知"
              extra={
                <Switch
                  checked={settings.rechargeSuccess}
                  onChange={(value) => handleSwitchChange('rechargeSuccess', value)}
                />
              }
            />
            <Cell
              title="支付提醒"
              description="订单待支付时接收提醒"
              extra={
                <Switch
                  checked={settings.paymentReminder}
                  onChange={(value) => handleSwitchChange('paymentReminder', value)}
                />
              }
            />
          </CellGroup>
        </View>

        <Divider />

        {/* 课程相关 */}
        <View className="settings-section">
          <View className="section-header">
            <Message className="section-icon" size="18" />
            <Text className="section-title">课程相关</Text>
          </View>
          <Text className="section-description">课程安排和提醒相关通知</Text>

          <CellGroup>
            <Cell
              title="课程提醒"
              description="上课前接收提醒通知"
              extra={
                <Switch
                  checked={settings.courseReminder}
                  onChange={(value) => handleSwitchChange('courseReminder', value)}
                />
              }
            />
          </CellGroup>
        </View>

        <Divider />

        {/* 系统通知 */}
        <View className="settings-section">
          <View className="section-header">
            <Wallet className="section-icon" size="18" />
            <Text className="section-title">系统通知</Text>
          </View>
          <Text className="section-description">系统更新和活动相关通知</Text>

          <CellGroup>
            <Cell
              title="系统通知"
              description="系统维护、更新等重要通知"
              extra={
                <Switch
                  checked={settings.systemNotification}
                  onChange={(value) => handleSwitchChange('systemNotification', value)}
                />
              }
            />
            <Cell
              title="优惠活动通知"
              description="促销活动和优惠信息推送"
              extra={
                <Switch
                  checked={settings.promotionNotification}
                  onChange={(value) => handleSwitchChange('promotionNotification', value)}
                />
              }
            />
          </CellGroup>
        </View>

        {/* 操作按钮 */}
        <View className="action-buttons">
          <Button
            type="primary"
            size="large"
            loading={saving}
            onClick={saveNotificationSettings}
            className="save-button"
          >
            {saving ? '保存中...' : '保存设置'}
          </Button>

          <Button
            type="default"
            size="large"
            onClick={handleReset}
            className="reset-button"
          >
            重置为默认
          </Button>
        </View>

        {/* 说明文字 */}
        <View className="notice-section">
          <Text className="notice-title">温馨提示</Text>
          <Text className="notice-text">• 关闭通知可能会导致您错过重要信息</Text>
          <Text className="notice-text">• 系统通知建议保持开启状态</Text>
          <Text className="notice-text">• 设置修改后立即生效</Text>
        </View>
      </View>
    </View>
  );
};

export default NotificationSettingsPage;
