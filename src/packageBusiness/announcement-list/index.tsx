import React, { useState, useEffect } from 'react';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import {
  PullToRefresh,
  InfiniteLoading,
  SearchBar,
  Tag,
  Button,
  ConfigProvider,
  Toast
} from '@nutui/nutui-react-taro';
import { ArrowRight, Search } from '@nutui/icons-react-taro';
import { getAnnouncements } from '@/api/announcements';
import './index.scss';

interface Announcement {
  id: number;
  title: string;
  content: string;
  publishStatus: number;
  importance: number;
  deptId: number;
  deptName: string;
  publishTime: string;
  createTime: string;
  updateTime: string;
}

interface AnnouncementListResponse {
  records: Announcement[];
  total: number;
  pageNum: number;
  pageSize: number;
  pages: number;
}

const AnnouncementListPage = () => {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [publishStatus, setPublishStatus] = useState(2); // 默认查询已发布
  const [importance, setImportance] = useState(0); // 默认全部重要性
  const [pageNum, setPageNum] = useState(1);
  const [pageSize] = useState(10);
  const [total, setTotal] = useState(0);

  // 筛选选项
  const publishStatusOptions = [[
    { text: '全部', value: 0 },
    { text: '草稿', value: 1 },
    { text: '已发布', value: 2 }
  ]];

  const importanceOptions = [[
    { text: '全部', value: 0 },
    { text: '一般', value: 1 },
    { text: '重要', value: 2 },
    { text: '紧急', value: 3 }
  ]];

  // 获取公告列表
  const fetchAnnouncements = async (isRefresh = false, currentPageNum = pageNum) => {
    try {
      setLoading(true);
      const params = {
        pageNum: currentPageNum,
        pageSize,
        publishStatus: publishStatus === 0 ? '' : publishStatus,
        importance: importance === 0 ? '' : importance,
        searchValue: searchValue || ''
      };

      const response: AnnouncementListResponse = await getAnnouncements(params);

      if (isRefresh) {
        setAnnouncements(response.records || []);
      } else {
        setAnnouncements(prev => [...prev, ...(response.records || [])]);
      }

      setTotal(response.total || 0);
      setHasMore((response.records?.length || 0) === pageSize && currentPageNum < (response.pages || 0));
    } catch (error) {
      console.error('获取公告列表失败:', error);
      Toast.show({ content: '获取公告列表失败', type: 'fail' });
    } finally {
      setLoading(false);
    }
  };

  // 下拉刷新
  const handleRefresh = async () => {
    setRefreshing(true);
    setPageNum(1);
    await fetchAnnouncements(true, 1);
    setRefreshing(false);
  };

  // 加载更多
  const handleLoadMore = async () => {
    if (!hasMore || loading) return;
    const nextPage = pageNum + 1;
    setPageNum(nextPage);
    await fetchAnnouncements(false, nextPage);
  };

  // 搜索
  const handleSearch = async (val) => {
    setPageNum(1);
    console.log('搜索值:', val);

    await fetchAnnouncements(true, 1);
  };

  // 筛选变更
  const handleFilterChange = async () => {
    setPageNum(1);
    await fetchAnnouncements(true, 1);
  };

  // 获取重要性标签
  const getImportanceTag = (importance: number) => {
    const config = {
      1: { text: '一般', type: 'default' },
      2: { text: '重要', type: 'warning' },
      3: { text: '紧急', type: 'danger' }
    };
    return config[importance] || config[1];
  };

  // 获取发布状态标签
  const getPublishStatusTag = (status: number) => {
    const config = {
      1: { text: '草稿', type: 'default' },
      2: { text: '已发布', type: 'success' }
    };
    return config[status] || config[1];
  };

  // 格式化时间
  const formatTime = (timeStr: string) => {
    if (!timeStr) return '';
    const date = new Date(timeStr);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  // 查看详情
  const handleViewDetail = (announcement: Announcement) => {
    // TODO: 跳转到详情页面
    console.log('查看详情:', announcement);
  };

  useEffect(() => {
    fetchAnnouncements(true, 1);
  }, []);

  return (
    <ConfigProvider>
      <View className="announcement-list-page">
        {/* 搜索栏 */}
        <View className="search-section">
          <SearchBar
            value={searchValue}
            placeholder="搜索公告标题或内容"
            onSearch={handleSearch}
            onClear={() => {
              setSearchValue('');
              handleSearch('');
            }}
          />
        </View>

        {/* 筛选栏 */}
        <View className="filter-section">
          <View className="filter-group">
            <View className="filter-title">发布状态</View>
            <View className="filter-buttons">
              {publishStatusOptions[0].map((option) => (
                <Button
                  key={option.value}
                  className={`filter-btn ${publishStatus === option.value ? 'active' : ''}`}
                  size="small"
                  type={publishStatus === option.value ? 'primary' : 'default'}
                  onClick={() => {
                    setPublishStatus(option.value);
                    handleFilterChange();
                  }}
                >
                  {option.text}
                </Button>
              ))}
            </View>
          </View>

          <View className="filter-group">
            <View className="filter-title">重要性</View>
            <View className="filter-buttons">
              {importanceOptions[0].map((option) => (
                <Button
                  key={option.value}
                  className={`filter-btn ${importance === option.value ? 'active' : ''}`}
                  size="small"
                  type={importance === option.value ? 'primary' : 'default'}
                  onClick={() => {
                    setImportance(option.value);
                    handleFilterChange();
                  }}
                >
                  {option.text}
                </Button>
              ))}
            </View>
          </View>
        </View>

        {/* 公告列表 */}
        <PullToRefresh
          onRefresh={handleRefresh}
          loading={refreshing}
          pullingText="下拉刷新"
          canReleaseText="释放刷新"
          refreshingText="刷新中..."
          completeText="刷新完成"
        >
          <View className="announcement-list">
            {announcements.map((announcement) => (
              <View
                key={announcement.id}
                className="announcement-card"
                onClick={() => handleViewDetail(announcement)}
              >
                <View className="card-header">
                  <View className="title">{announcement.title}</View>
                  <View className="tags">
                    <Tag
                      type={getImportanceTag(announcement.importance).type as any}
                      size="small"
                    >
                      {getImportanceTag(announcement.importance).text}
                    </Tag>
                    <Tag
                      type={getPublishStatusTag(announcement.publishStatus).type as any}
                      size="small"
                    >
                      {getPublishStatusTag(announcement.publishStatus).text}
                    </Tag>
                  </View>
                </View>

                <View className="card-content">
                  <View className="content-text">
                    {announcement.content?.substring(0, 100)}{announcement.content?.length > 100 ? '...' : ''}
                  </View>
                </View>

                <View className="card-footer">
                  <View className="dept-info">
                    <span className="dept-name">{announcement.deptName}</span>
                  </View>
                  <View className="time-info">
                    {formatTime(announcement.publishTime || announcement.createTime)}
                  </View>
                </View>
              </View>
            ))}

            {/* 无限加载 */}
            <InfiniteLoading
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
              loadingText="加载中..."
              loadMoreText="加载更多"
              noMoreText="没有更多了"
            />
          </View>
        </PullToRefresh>

        {/* 空状态 */}
        {!loading && announcements.length === 0 && (
          <View className="empty-state">
            <View className="empty-text">暂无公告</View>
          </View>
        )}
      </View>
    </ConfigProvider>
  );
};

export default AnnouncementListPage;
