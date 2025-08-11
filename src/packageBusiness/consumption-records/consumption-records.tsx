import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import { Tabs, TabPane, Tag, Button, Loading } from '@nutui/nutui-react-taro';
import { ArrowLeft, Filter, Search, Clock, Wallet } from '@nutui/icons-react-taro';
import Taro from '@tarojs/taro';
import EmptyPlaceholder from '@/components/EmptyPlaceholder';
import './consumption-records.scss';

interface ConsumptionRecord {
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
}

const ConsumptionRecords: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<ConsumptionRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<ConsumptionRecord[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showFilter, setShowFilter] = useState(false);

  // 模拟数据
  const mockRecords: ConsumptionRecord[] = [
    {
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
      duration: '2小时'
    },
    {
      id: '2',
      type: 'membership_recharge',
      typeName: '会员卡充值',
      amount: 500,
      paymentMethod: 'alipay',
      paymentMethodName: '支付宝',
      consumptionTime: '2024-01-14 10:15:00',
      status: 'completed',
      statusName: '已完成',
      description: '会员卡充值500元'
    },
    {
      id: '3',
      type: 'coaching_service',
      typeName: '教练服务',
      amount: 200,
      paymentMethod: 'balance',
      paymentMethodName: '余额支付',
      consumptionTime: '2024-01-13 16:00:00',
      status: 'completed',
      statusName: '已完成',
      description: '篮球私教课程',
      coach: '张教练',
      duration: '1小时'
    },
    {
      id: '4',
      type: 'equipment_rental',
      typeName: '器材租赁',
      amount: 50,
      paymentMethod: 'card',
      paymentMethodName: '银行卡',
      consumptionTime: '2024-01-12 19:30:00',
      status: 'completed',
      statusName: '已完成',
      description: '篮球租赁'
    },
    {
      id: '5',
      type: 'basketball_reservation',
      typeName: '篮球场地预订',
      amount: 80,
      paymentMethod: 'wechat',
      paymentMethodName: '微信支付',
      consumptionTime: '2024-01-11 20:00:00',
      status: 'pending',
      statusName: '待支付',
      description: '室外篮球场，1小时',
      venue: '室外篮球场',
      duration: '1小时'
    },
    {
      id: '6',
      type: 'membership_recharge',
      typeName: '会员卡充值',
      amount: 300,
      paymentMethod: 'alipay',
      paymentMethodName: '支付宝',
      consumptionTime: '2024-01-10 09:45:00',
      status: 'failed',
      statusName: '支付失败',
      description: '会员卡充值300元'
    },
    {
      id: '7',
      type: 'coaching_service',
      typeName: '教练服务',
      amount: 150,
      paymentMethod: 'balance',
      paymentMethodName: '余额支付',
      consumptionTime: '2024-01-09 15:30:00',
      status: 'refunded',
      statusName: '已退款',
      description: '羽毛球私教课程',
      coach: '李教练',
      duration: '1小时'
    }
  ];

  useEffect(() => {
    loadRecords();
  }, []);

  useEffect(() => {
    filterRecords();
  }, [records, activeTab, searchKeyword, selectedType, selectedPaymentMethod, selectedStatus]);

  const loadRecords = async () => {
    setLoading(true);
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      setRecords(mockRecords);
    } catch (error) {
      console.error('加载消费记录失败:', error);
      Taro.showToast({
        title: '加载失败',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const filterRecords = () => {
    let filtered = [...records];

    // 按状态筛选
    if (activeTab !== 'all') {
      filtered = filtered.filter(record => record.status === activeTab);
    }

    // 按类型筛选
    if (selectedType !== 'all') {
      filtered = filtered.filter(record => record.type === selectedType);
    }

    // 按支付方式筛选
    if (selectedPaymentMethod !== 'all') {
      filtered = filtered.filter(record => record.paymentMethod === selectedPaymentMethod);
    }

    // 按状态筛选（从筛选面板）
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(record => record.status === selectedStatus);
    }

    // 按关键词搜索
    if (searchKeyword) {
      filtered = filtered.filter(record =>
        record.typeName.includes(searchKeyword) ||
        record.description.includes(searchKeyword) ||
        record.venue?.includes(searchKeyword) ||
        record.coach?.includes(searchKeyword)
      );
    }

    setFilteredRecords(filtered);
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
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `今天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays === 1) {
      return `昨天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  };

  const handleBack = () => {
    Taro.navigateBack();
  };

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
  };

  const handleFilter = () => {
    setShowFilter(!showFilter);
  };

  const handleClearFilter = () => {
    setSelectedType('all');
    setSelectedPaymentMethod('all');
    setSelectedStatus('all');
    setSearchKeyword('');
  };

  const handleRecordClick = (record: ConsumptionRecord) => {
    Taro.navigateTo({
      url: `/packageBusiness/consumption-detail/consumption-detail?id=${record.id}`
    });
  };

  const renderRecordItem = (record: ConsumptionRecord) => (
    <View 
      key={record.id} 
      className="record-item"
      onClick={() => handleRecordClick(record)}
    >
      <View className="record-header">
        <View className="record-type">
          <Text className="type-name">{record.typeName}</Text>
          <Tag type={getStatusColor(record.status)}>
            {record.statusName}
          </Tag>
        </View>
        <View className="record-amount">
          <Text className="amount-text">¥{record.amount.toFixed(2)}</Text>
        </View>
      </View>

      <View className="record-content">
        <Text className="description">{record.description}</Text>
        
        <View className="record-details">
          <View className="detail-item">
            <Clock size={14} />
            <Text className="detail-text">{formatTime(record.consumptionTime)}</Text>
          </View>
          
          <View className="detail-item">
            {getPaymentMethodIcon(record.paymentMethod)}
            <Text className="detail-text">{record.paymentMethodName}</Text>
          </View>
        </View>

        {record.venue && (
          <View className="record-venue">
            <Text className="venue-text">场地：{record.venue}</Text>
          </View>
        )}

        {record.coach && (
          <View className="record-coach">
            <Text className="coach-text">教练：{record.coach}</Text>
          </View>
        )}

        {record.duration && (
          <View className="record-duration">
            <Text className="duration-text">时长：{record.duration}</Text>
          </View>
        )}
      </View>
    </View>
  );

  const renderFilterPanel = () => (
    <View className={`filter-panel ${showFilter ? 'show' : ''}`}>
      <View className="filter-section">
        <Text className="filter-title">消费类型</Text>
        <View className="filter-options">
          {[
            { value: 'all', label: '全部' },
            { value: 'basketball_reservation', label: '篮球预订' },
            { value: 'membership_recharge', label: '会员充值' },
            { value: 'coaching_service', label: '教练服务' },
            { value: 'equipment_rental', label: '器材租赁' }
          ].map(option => (
            <Tag
              key={option.value}
              type={selectedType === option.value ? 'primary' : 'default'}
              onClick={() => setSelectedType(option.value)}
            >
              {option.label}
            </Tag>
          ))}
        </View>
      </View>

      <View className="filter-section">
        <Text className="filter-title">支付方式</Text>
        <View className="filter-options">
          {[
            { value: 'all', label: '全部' },
            { value: 'balance', label: '余额支付' },
            { value: 'wechat', label: '微信支付' },
            { value: 'alipay', label: '支付宝' },
            { value: 'card', label: '银行卡' }
          ].map(option => (
            <Tag
              key={option.value}
              type={selectedPaymentMethod === option.value ? 'primary' : 'default'}
              onClick={() => setSelectedPaymentMethod(option.value)}
            >
              {option.label}
            </Tag>
          ))}
        </View>
      </View>

      <View className="filter-section">
        <Text className="filter-title">支付状态</Text>
        <View className="filter-options">
          {[
            { value: 'all', label: '全部' },
            { value: 'completed', label: '已完成' },
            { value: 'pending', label: '待支付' },
            { value: 'failed', label: '支付失败' },
            { value: 'refunded', label: '已退款' }
          ].map(option => (
            <Tag
              key={option.value}
              type={selectedStatus === option.value ? 'primary' : 'default'}
              onClick={() => setSelectedStatus(option.value)}
            >
              {option.label}
            </Tag>
          ))}
        </View>
      </View>

      <View className="filter-actions">
        <Button 
          type="default" 
          size="small"
          onClick={handleClearFilter}
        >
          重置
        </Button>
        <Button 
          type="primary" 
          size="small"
          onClick={() => setShowFilter(false)}
        >
          确定
        </Button>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View className="empty-container">
      <EmptyPlaceholder description="暂无消费记录" />
    </View>
  );

  return (
    <View className="consumption-records-container">
      {/* 头部导航 */}
      <View className="header-nav">
        <View className="nav-back" onClick={handleBack}>
          <ArrowLeft size={20} />
        </View>
        <Text className="nav-title">消费记录</Text>
        <View className="nav-actions">
          <View className="action-btn" onClick={handleFilter}>
            <Filter size={20} />
          </View>
        </View>
      </View>

      {/* 搜索栏 */}
      <View className="search-bar">
        <View className="search-input">
          <Search size={16} />
          <input
            type="text"
            placeholder="搜索消费记录"
            value={searchKeyword}
            onInput={(e) => handleSearch(e.currentTarget.value)}
            className="search-field"
          />
        </View>
      </View>

      {/* 筛选面板 */}
      {renderFilterPanel()}

      {/* 标签页 */}
      <View className="tabs-container">
        <Tabs value={activeTab} onChange={(value) => setActiveTab(value as string)}>
          <TabPane title="全部" value="all" />
          <TabPane title="已完成" value="completed" />
          <TabPane title="待支付" value="pending" />
          <TabPane title="支付失败" value="failed" />
          <TabPane title="已退款" value="refunded" />
        </Tabs>
      </View>

      {/* 记录列表 */}
      <View className="records-container">
        <ScrollView className="records-scroll" scrollY>
          {loading ? (
            <View className="loading-container">
              <Loading type="spinner" />
              <Text className="loading-text">加载中...</Text>
            </View>
          ) : filteredRecords.length > 0 ? (
            <View className="records-list">
              {filteredRecords.map(renderRecordItem)}
            </View>
          ) : (
            renderEmpty()
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default ConsumptionRecords;