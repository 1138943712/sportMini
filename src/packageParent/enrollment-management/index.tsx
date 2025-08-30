import React, { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import {
  SearchBar,
  Tabs,
  TabPane,
  Cell,
  CellGroup,
  Button,
  Loading,
  Empty,
  Tag
} from '@nutui/nutui-react-taro';
import { ArrowRight } from '@nutui/icons-react-taro';
import './index.scss';

// 报名记录接口
interface EnrollmentRecord {
  id: string;
  courseName: string;
  courseType: string;
  enrollmentNo: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  enrollmentTime: string;
  startTime: string;
  endTime: string;
  coach: string;
  venue: string;
  amount: number;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  paymentTime?: string;
  refundTime?: string;
  childName: string;
  childAge: number;
}

const EnrollmentManagement: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [filteredEnrollments, setFilteredEnrollments] = useState<EnrollmentRecord[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // 模拟API调用
  const fetchEnrollments = async (pageNum: number = 1, reset: boolean = false) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      // 模拟API延迟
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 模拟数据
      const mockData: EnrollmentRecord[] = [
        {
          id: '1',
          courseName: '少儿篮球基础班',
          courseType: '篮球',
          enrollmentNo: 'ENR202401001',
          status: 'confirmed',
          enrollmentTime: '2024-01-15 10:30:00',
          startTime: '2024-02-01 16:00:00',
          endTime: '2024-02-28 17:30:00',
          coach: '张教练',
          venue: '体育馆A区',
          amount: 1200,
          paymentStatus: 'paid',
          paymentTime: '2024-01-15 10:35:00',
          childName: '小明',
          childAge: 8
        },
        {
          id: '2',
          courseName: '青少年游泳提高班',
          courseType: '游泳',
          enrollmentNo: 'ENR202401002',
          status: 'pending',
          enrollmentTime: '2024-01-16 14:20:00',
          startTime: '2024-02-05 18:00:00',
          endTime: '2024-03-05 19:30:00',
          coach: '李教练',
          venue: '游泳馆',
          amount: 1500,
          paymentStatus: 'unpaid',
          childName: '小红',
          childAge: 10
        },
        {
          id: '3',
          courseName: '儿童足球启蒙班',
          courseType: '足球',
          enrollmentNo: 'ENR202401003',
          status: 'completed',
          enrollmentTime: '2024-01-10 09:15:00',
          startTime: '2024-01-15 15:00:00',
          endTime: '2024-01-31 16:30:00',
          coach: '王教练',
          venue: '足球场',
          amount: 800,
          paymentStatus: 'paid',
          paymentTime: '2024-01-10 09:20:00',
          childName: '小刚',
          childAge: 6
        }
      ];

      if (reset || pageNum === 1) {
        setEnrollments(mockData);
      } else {
        setEnrollments(prev => [...prev, ...mockData]);
      }

      // 模拟分页逻辑
      if (pageNum >= 3) {
        setHasMore(false);
      }

    } catch (error) {
      console.error('获取报名记录失败:', error);
      Taro.showToast({
        title: '获取报名记录失败',
        icon: 'error'
      });
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // 筛选报名记录
  const filterEnrollments = () => {
    let filtered = enrollments;

    // 按状态筛选
    if (activeTab !== 'all') {
      filtered = filtered.filter(enrollment => enrollment.status === activeTab);
    }

    // 按搜索关键词筛选
    if (searchValue.trim()) {
      const keyword = searchValue.trim().toLowerCase();
      filtered = filtered.filter(enrollment => 
        enrollment.courseName.toLowerCase().includes(keyword) ||
        enrollment.enrollmentNo.toLowerCase().includes(keyword) ||
        enrollment.coach.toLowerCase().includes(keyword) ||
        enrollment.childName.toLowerCase().includes(keyword)
      );
    }

    setFilteredEnrollments(filtered);
  };

  // 处理搜索
  const handleSearch = (value: string) => {
    setSearchValue(value);
  };

  // 处理标签页切换
  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  // 处理报名记录点击
  const handleEnrollmentClick = (enrollment: EnrollmentRecord) => {
    Taro.navigateTo({
      url: `/packageParent/enrollment-detail/index?id=${enrollment.id}`
    });
  };

  // 加载更多
  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchEnrollments(nextPage);
    }
  };

  // 获取状态标签样式
  const getStatusTagProps = (status: string) => {
    switch (status) {
      case 'pending':
        return { type: 'warning', text: '待确认' };
      case 'confirmed':
        return { type: 'primary', text: '已确认' };
      case 'cancelled':
        return { type: 'danger', text: '已取消' };
      case 'completed':
        return { type: 'success', text: '已完成' };
      default:
        return { type: 'default', text: '未知' };
    }
  };

  // 获取支付状态标签样式
  const getPaymentStatusTagProps = (status: string) => {
    switch (status) {
      case 'unpaid':
        return { type: 'danger', text: '未支付' };
      case 'paid':
        return { type: 'success', text: '已支付' };
      case 'refunded':
        return { type: 'warning', text: '已退款' };
      default:
        return { type: 'default', text: '未知' };
    }
  };

  // 格式化时间
  const formatTime = (timeStr: string) => {
    return timeStr.replace(/:\d{2}$/, ''); // 移除秒数
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  useEffect(() => {
    filterEnrollments();
  }, [enrollments, activeTab, searchValue]);

  if (loading) {
    return (
      <View className="enrollment-management-page">
        <View className="loading-container">
          <Loading type="spinner" size="24" />
          <Text>加载中...</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="enrollment-management-page">
      {/* 页面头部 */}
      <View className="page-header">
        <Text className="page-title">我的报名</Text>
        <Text className="page-subtitle">管理孩子的课程报名记录</Text>
      </View>

      {/* 搜索栏 */}
      <View className="search-section">
        <SearchBar
          value={searchValue}
          placeholder="搜索课程名称、报名号、教练或孩子姓名"
          onSearch={handleSearch}
          onChange={handleSearch}
        />
      </View>

      {/* 标签页 */}
      <View className="tabs-section">
        <Tabs value={activeTab} onChange={handleTabChange}>
          <TabPane title="全部" value="all" />
          <TabPane title="待确认" value="pending" />
          <TabPane title="已确认" value="confirmed" />
          <TabPane title="已完成" value="completed" />
          <TabPane title="已取消" value="cancelled" />
        </Tabs>
      </View>

      {/* 报名记录列表 */}
      <View className="enrollments-section">
        {filteredEnrollments.length > 0 ? (
          <>
            <CellGroup>
              {filteredEnrollments.map((enrollment) => {
                const statusTag = getStatusTagProps(enrollment.status);
                const paymentTag = getPaymentStatusTagProps(enrollment.paymentStatus);
                
                return (
                  <Cell
                    key={enrollment.id}
                    className="enrollment-cell"
                    onClick={() => handleEnrollmentClick(enrollment)}
                  >
                    <View className="enrollment-content">
                      <View className="enrollment-header">
                        <Text className="course-name">{enrollment.courseName}</Text>
                        <Tag type={statusTag.type as any} className="status-tag">
                          {statusTag.text}
                        </Tag>
                      </View>
                      
                      <View className="enrollment-info">
                        <Text className="enrollment-no">报名号：{enrollment.enrollmentNo}</Text>
                        <Text className="child-info">学员：{enrollment.childName}（{enrollment.childAge}岁）</Text>
                        <Text className="course-type">课程类型：{enrollment.courseType}</Text>
                        <Text className="coach-venue">教练：{enrollment.coach} | 场地：{enrollment.venue}</Text>
                      </View>
                      
                      <View className="enrollment-time">
                        <Text className="time-info">课程时间：{formatTime(enrollment.startTime)} - {formatTime(enrollment.endTime)}</Text>
                        <Text className="enrollment-time-info">报名时间：{formatTime(enrollment.enrollmentTime)}</Text>
                      </View>
                      
                      <View className="enrollment-footer">
                        <View className="payment-info">
                          <Tag type={paymentTag.type as any} className="payment-tag">
                            {paymentTag.text}
                          </Tag>
                          {enrollment.paymentTime && (
                            <Text className="payment-time">支付时间：{formatTime(enrollment.paymentTime)}</Text>
                          )}
                          {enrollment.refundTime && (
                            <Text className="refund-time">退款时间：{formatTime(enrollment.refundTime)}</Text>
                          )}
                        </View>
                        <View className="enrollment-amount">
                          <Text className="amount-text">¥{enrollment.amount}</Text>
                        </View>
                      </View>
                    </View>
                    <ArrowRight className="arrow-icon" size="16" />
                  </Cell>
                );
              })}
            </CellGroup>
            
            {/* 加载更多 */}
            {hasMore ? (
              <View className="load-more-section">
                <Button
                  type="default"
                  size="small"
                  loading={loadingMore}
                  onClick={handleLoadMore}
                >
                  {loadingMore ? '加载中...' : '加载更多'}
                </Button>
              </View>
            ) : (
              <View className="no-more-tip">
                <Text>没有更多数据了</Text>
              </View>
            )}
          </>
        ) : (
          <View className="empty-container">
            <Empty
              description="暂无报名记录"
              imageSize={120}
            >
              <Button
                type="primary"
                size="small"
                onClick={() => {
                  Taro.navigateTo({
                    url: '/packageParent/course-list/index'
                  });
                }}
              >
                去报名课程
              </Button>
            </Empty>
          </View>
        )}
      </View>
    </View>
  );
};

export default EnrollmentManagement;