import Taro from '@tarojs/taro';
import { View } from '@tarojs/components';
import {
  NavBar, Tabs, Cell, Tag, Empty
} from '@nutui/nutui-react-taro';
import './notice.scss';
import {useState} from "react";

import { MessageType, mockNotifications } from '@/models/notification';

const NotificationList = () => {
  const [currentType, setCurrentType] = useState(MessageType.ALL);
  const [notifications, setNotifications] = useState(mockNotifications);

  // 处理消息类型切换
  const handleTypeChange = (index) => {
    setCurrentType(index);
  };

  // 跳转到消息详情
  const goToDetail = (id) => {
    Taro.navigateTo({
      url: `pages/notice/noticeDetail/noticeDetail?id=${id}`
    });

    // 标记为已读
    setNotifications(notifications.map(item =>
      item.id === id ? { ...item, read: true } : item
    ));
  };

  // 过滤消息
  const filteredNotifications = currentType === MessageType.ALL
    ? notifications
    : notifications.filter(item => item.type === currentType);

  // 渲染消息卡片
  const renderNotificationCard = (item) => {
    return (
      <Cell
        key={item.id}
        className={`notification-cell ${item.read ? '' : 'unread'}`}
        onClick={() => goToDetail(item.id)}
        title={
          <View className="cell-header">
            <View className="title-container">
              <View className="title">{item.title}</View>
              {!item.read && <Tag className="unread-tag" type="danger">未读</Tag>}
            </View>
            <View className="time">{item.time}</View>
          </View>
        }
        description={<View className="content">{item.content}</View>}
        align="left"
        showIcon={false}
        roundRadius="8px"
      />
    );
  };

  return (
    <View className="notification-page">
      {/* 消息类型选择器 */}
      <Tabs value={currentType} onChange={handleTypeChange} className="type-tabs">
        <Tabs.TabPane title="全部" />
        <Tabs.TabPane title="预约提醒" />
        <Tabs.TabPane title="活动通知" />
        <Tabs.TabPane title="系统消息" />
      </Tabs>

      {/* 消息列表 */}
      <View className="notification-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map(renderNotificationCard)
        ) : (
          <Empty className="empty-state" description="暂无消息" image={require('@/assets/images/empty-placeholder.svg')}>
          </Empty>
        )}
      </View>
    </View>
  );
};

export default NotificationList;
