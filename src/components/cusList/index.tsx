import React, { useState, useCallback, useEffect,CSSProperties} from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';

import { PullToRefresh, InfiniteLoading } from '@nutui/nutui-react-taro';
import './index.scss';

interface NutListProps<T> {
  fetchData: (page: number) => Promise<T[]>; // 数据请求方法
  renderItem: (item: T, index: number) => React.ReactNode; // 自定义列表项渲染
  pageSize?: number; // 每页数量
  className?: string; // 容器样式类名
  loadingText?: string; // 加载中文本
  noMoreText?: string; // 没有更多数据文本
}

const NutList = <T extends { id: number }>({
                                             fetchData,
                                             renderItem,
                                             pageSize = 10,
                                             className = '',
                                             loadingText = '加载中...',
                                             noMoreText = '没有更多数据了~',
                                           }: NutListProps<T>) => {
  const [list, setList] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // 加载数据
  const loadData = useCallback(
    async (currentPage: number) => {
      try {
        const data = await fetchData(currentPage);
        return data;
      } catch (error) {
        console.error('加载失败:', error);
        return [];
      }
    },
    [fetchData]
  );

  // 初始化或刷新数据
  const initData = useCallback(async () => {
    setRefreshing(true);
    const data = await loadData(1);
    setList(data);
    setPage(1);
    setHasMore(data.length >= pageSize);
    setRefreshing(false);
  }, [loadData, pageSize]);

  useEffect(() => {
    initData();
  }, [initData]);

  // 上拉加载
  const loadMore = useCallback(async () => {
    console.log(`当前页: ${page}, 是否有更多数据: ${hasMore}, 正在加载: ${loading}`);
    if (!hasMore || loading) return;

    setLoading(true);
    const nextPage = page + 1;
    const data = await loadData(nextPage);
    console.log(`加载第 ${nextPage} 页数据`, data);
    if (data.length > 0) {
      setList((prev) => [...prev, ...data]);
      setPage(nextPage);
      setHasMore(data.length >= pageSize);
    } else {
      setHasMore(false);
    }
    setLoading(false);
  }, [hasMore, loading, loadData, page, pageSize]);

  return (
    <PullToRefresh
      onRefresh={initData}
      pullingText="下拉刷新"
      loosingText="释放刷新"
      loadingText={
        <View className="refresh-loading">
          <Text style={{ marginLeft: 5 }}>{loadingText}</Text>
        </View>
      }
      className={`nut-list-container ${className}`}
    >
      {/* 列表内容 */}
      {list.map((item, index) => renderItem(item, index))}

      {/* 无限滚动加载 */}
      <InfiniteLoading hasMore={hasMore} loadMore={loadMore} threshold={0}>
        {loading && (
          <div className="loading-more">
            <Text style={{ marginLeft: 5 }}>{loadingText}</Text>
          </div>
        )}
        {!hasMore && <div className="no-more-data">{noMoreText}</div>}
      </InfiniteLoading>
    </PullToRefresh>
  );
};

export default NutList;
