import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import { Tag, Button, Loading, Divider } from '@nutui/nutui-react-taro';
import { ArrowLeft, Clock, Wallet, Location, User, Phone, Message } from '@nutui/icons-react-taro';
import Taro, { useRouter } from '@tarojs/taro';
import './consumption-detail.scss';

interface ConsumptionDetail {
  id: string;
  type: 'basketball_reservation' | 'membership_recharge' | 'coaching_service' | 'equipment_rental' | 'other';
  typeName: string;
  amount: number;
  paymentMethod: 'balance' | 'wechat' | 'alipay' | 'card';
  paymentMethodName: string;
  consumptionTime: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  statusName: string;
  description: string;
  venue?: string;
  coach?: string;
  duration?: string;
  orderNumber: string;
  transactionId?: string;
  refundAmount?: number;
  refundTime?: string;
  refundReason?: string;
  contactPhone?: string;
  contactName?: string;
  remarks?: string;
}

const ConsumptionDetail: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [detail, setDetail] = useState<ConsumptionDetail | null>(null);

  // 模拟数据
  const mockDetail: ConsumptionDetail = {
    id: '1',
    type: 'basketball_reservation',
    typeName: '篮球场地预订',
    amount: 120,
    paymentMethod: 'wechat',
    paymentMethodName: '微信支付',
    consumptionTime: '2024-01-15 14:30:00',
    status: 'completed',
    statusName: '已完成',
    description: '室内篮球场A区，2小时',
    venue: '室内篮球场A区',
    duration: '2小时',
    orderNumber: 'BB202401150001',
    transactionId: 'WX202401151430001',
    contactPhone: '13800138000',
    contactName: '张三',
    remarks: '请提前10分钟到达场地'
  };

  useEffect(() => {
    if (router.params.id) {
      loadDetail(router.params.id);
    }
  }, [router.params.id]);

  const loadDetail = async (id: string) => {
    setLoading(true);
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      setDetail(mockDetail);
    } catch (error) {
      console.error('加载消费详情失败:', error);
      Taro.showToast({
        title: '加载失败',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'danger';
      case 'refunded':
        return 'info';
      default:
        return 'default';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'balance':
        return <Wallet size={16} />;
      case 'wechat':
        return <View className="payment-icon wechat">微</View>;
      case 'alipay':
        return <View className="payment-icon alipay">支</View>;
      case 'card':
        return <View className="payment-icon card">卡</View>;
      default:
        return <Wallet size={16} />;
    }
  };

  const formatTime = (timeStr: string) => {
    const date = new Date(timeStr);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const handleBack = () => {
    Taro.navigateBack();
  };

  const handleContact = () => {
    if (detail?.contactPhone) {
      Taro.makePhoneCall({
        phoneNumber: detail.contactPhone
      });
    }
  };

  const handleMessage = () => {
    Taro.showToast({
      title: '消息功能开发中',
      icon: 'none'
    });
  };

  const handleRefund = () => {
    Taro.showModal({
      title: '申请退款',
      content: '确定要申请退款吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({
            title: '退款申请已提交',
            icon: 'success'
          });
        }
      }
    });
  };

  const handleRepay = () => {
    Taro.showModal({
      title: '重新支付',
      content: '确定要重新支付吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({
            title: '跳转支付页面',
            icon: 'none'
          });
        }
      }
    });
  };

  const renderLoading = () => (
    <View className="loading-container">
      <Loading type="spinner" />
      <Text className="loading-text">加载中...</Text>
    </View>
  );

  const renderDetail = () => {
    if (!detail) return null;

    return (
      <View className="detail-content">
        {/* 状态卡片 */}
        <View className="status-card">
          <View className="status-header">
            <Text className="status-title">{detail.typeName}</Text>
            <Tag type={getStatusColor(detail.status)}>
              {detail.statusName}
            </Tag>
          </View>
          <View className="status-amount">
            <Text className="amount-text">¥{detail.amount.toFixed(2)}</Text>
          </View>
        </View>

        {/* 基本信息 */}
        <View className="info-section">
          <View className="section-title">
            <Text className="title-text">基本信息</Text>
          </View>
          <View className="info-list">
            <View className="info-item">
              <Text className="info-label">订单编号</Text>
              <Text className="info-value">{detail.orderNumber}</Text>
            </View>
            <View className="info-item">
              <Text className="info-label">消费时间</Text>
              <Text className="info-value">{formatTime(detail.consumptionTime)}</Text>
            </View>
            <View className="info-item">
              <Text className="info-label">支付方式</Text>
              <View className="info-value payment-method">
                {getPaymentMethodIcon(detail.paymentMethod)}
                <Text>{detail.paymentMethodName}</Text>
              </View>
            </View>
            {detail.transactionId && (
              <View className="info-item">
                <Text className="info-label">交易流水号</Text>
                <Text className="info-value">{detail.transactionId}</Text>
              </View>
            )}
          </View>
        </View>

        {/* 服务详情 */}
        <View className="info-section">
          <View className="section-title">
            <Text className="title-text">服务详情</Text>
          </View>
          <View className="info-list">
            <View className="info-item">
              <Text className="info-label">服务描述</Text>
              <Text className="info-value">{detail.description}</Text>
            </View>
            {detail.venue && (
              <View className="info-item">
                <Text className="info-label">场地信息</Text>
                <View className="info-value">
                  <Location size={14} />
                  <Text>{detail.venue}</Text>
                </View>
              </View>
            )}
            {detail.coach && (
              <View className="info-item">
                <Text className="info-label">教练信息</Text>
                <View className="info-value">
                  <User size={14} />
                  <Text>{detail.coach}</Text>
                </View>
              </View>
            )}
            {detail.duration && (
              <View className="info-item">
                <Text className="info-label">服务时长</Text>
                <View className="info-value">
                  <Clock size={14} />
                  <Text>{detail.duration}</Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* 联系信息 */}
        {(detail.contactName || detail.contactPhone) && (
          <View className="info-section">
            <View className="section-title">
              <Text className="title-text">联系信息</Text>
            </View>
            <View className="info-list">
              {detail.contactName && (
                <View className="info-item">
                  <Text className="info-label">联系人</Text>
                  <Text className="info-value">{detail.contactName}</Text>
                </View>
              )}
              {detail.contactPhone && (
                <View className="info-item">
                  <Text className="info-label">联系电话</Text>
                  <View className="info-value contact-phone">
                    <Phone size={14} />
                    <Text>{detail.contactPhone}</Text>
                    <Button 
                      type="primary" 
                      size="small"
                      onClick={handleContact}
                    >
                      拨打
                    </Button>
                  </View>
                </View>
              )}
            </View>
          </View>
        )}

        {/* 备注信息 */}
        {detail.remarks && (
          <View className="info-section">
            <View className="section-title">
              <Text className="title-text">备注信息</Text>
            </View>
            <View className="remarks-content">
              <Text className="remarks-text">{detail.remarks}</Text>
            </View>
          </View>
        )}

        {/* 退款信息 */}
        {detail.status === 'refunded' && detail.refundAmount && (
          <View className="info-section">
            <View className="section-title">
              <Text className="title-text">退款信息</Text>
            </View>
            <View className="info-list">
              <View className="info-item">
                <Text className="info-label">退款金额</Text>
                <Text className="info-value refund-amount">¥{detail.refundAmount.toFixed(2)}</Text>
              </View>
              {detail.refundTime && (
                <View className="info-item">
                  <Text className="info-label">退款时间</Text>
                  <Text className="info-value">{formatTime(detail.refundTime)}</Text>
                </View>
              )}
              {detail.refundReason && (
                <View className="info-item">
                  <Text className="info-label">退款原因</Text>
                  <Text className="info-value">{detail.refundReason}</Text>
                </View>
              )}
            </View>
          </View>
        )}
      </View>
    );
  };

  const renderActions = () => {
    if (!detail) return null;

    return (
      <View className="action-buttons">
        {detail.status === 'pending' && (
          <Button 
            type="primary" 
            block
            onClick={handleRepay}
          >
            重新支付
          </Button>
        )}
        
        {detail.status === 'completed' && (
          <View className="action-row">
            <Button 
              type="default" 
              block
              onClick={handleMessage}
            >
              <Message size={16} />
              联系客服
            </Button>
            <Button 
              type="primary" 
              block
              onClick={handleRefund}
            >
              申请退款
            </Button>
          </View>
        )}

        {detail.status === 'failed' && (
          <View className="action-row">
            <Button 
              type="default" 
              block
              onClick={handleMessage}
            >
              <Message size={16} />
              联系客服
            </Button>
            <Button 
              type="primary" 
              block
              onClick={handleRepay}
            >
              重新支付
            </Button>
          </View>
        )}
      </View>
    );
  };

  return (
    <View className="consumption-detail-container">
      {/* 头部导航 */}
      <View className="header-nav">
        <View className="nav-back" onClick={handleBack}>
          <ArrowLeft size={20} />
        </View>
        <Text className="nav-title">消费详情</Text>
        <View className="nav-actions">
          <View className="action-btn" onClick={handleMessage}>
            <Message size={20} />
          </View>
        </View>
      </View>

      {/* 内容区域 */}
      <View className="content-container">
        <ScrollView className="content-scroll" scrollY>
          {loading ? renderLoading() : renderDetail()}
        </ScrollView>
      </View>

      {/* 底部操作按钮 */}
      {!loading && detail && renderActions()}
    </View>
  );
};

export default ConsumptionDetail; 