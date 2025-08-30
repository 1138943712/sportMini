import React, { useState, useEffect } from 'react';
import { Popup, Card, Avatar, Button, Empty, Loading } from '@nutui/nutui-react-taro';
import { View, Text } from '@tarojs/components';
import { searchChildApi } from '@/api/child';
import { Children } from '@/types/child';
import './index.scss';

interface ChildSelectionPopupProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (child: Children) => void;
  selectedChildId?: string;
}

const ChildSelectionPopup: React.FC<ChildSelectionPopupProps> = ({
  visible,
  onClose,
  onSelect,
  selectedChildId
}) => {
  const [children, setChildren] = useState<Children[]>([]);
  const [loading, setLoading] = useState(false);

  // 获取子女列表
  const fetchChildren = async () => {
    try {
      setLoading(true);
      const response = await searchChildApi({
        pageNum: 1,
        pageSize: 100 // 获取所有子女
      });
      console.log('获取子女列表成功:', response);


      if (response) {
        setChildren(response.records || []);
      }
    } catch (error) {
      console.error('获取子女列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 当弹窗显示时获取数据
  useEffect(() => {
    if (visible) {
      fetchChildren();
    }
  }, [visible]);

  // 处理子女选择
  const handleChildSelect = (child: Children) => {
    onSelect(child);
    onClose();
  };

  // 计算年龄
  const calculateAge = (birthday: string) => {
    if (!birthday) return '';
    const birth = new Date(birthday);
    const today = new Date();
    const age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      return `${age - 1}岁`;
    }
    return `${age}岁`;
  };

  // 获取性别显示文本
  const getGenderText = (gender: number) => {
    return gender === 1 ? '男' : '女';
  };

  // 获取头像显示文本
  const getAvatarText = (name: string) => {
    return name ? name.charAt(name.length - 1) : '子';
  };

  return (
    <Popup
      visible={visible}
      position="bottom"
      round
      onClose={onClose}
      className="child-selection-popup"
    >
      <View className="popup-content">
        <View className="popup-header">
          <Text className="popup-title">选择子女</Text>
          <Button
            size="small"
            fill="none"
            onClick={onClose}
            className="close-btn"
          >
            取消
          </Button>
        </View>

        <View className="popup-body">
          {loading ? (
            <View className="loading-container">
              <Loading type="spinner" />
              <Text className="loading-text">加载中...</Text>
            </View>
          ) : children.length === 0 ? (
            <Empty
              description="暂无子女信息"
              imageSize={80}
            >
              <Button
                type="primary"
                size="small"
                onClick={() => {
                  // 这里可以跳转到添加子女页面
                  onClose();
                }}
              >
                添加子女
              </Button>
            </Empty>
          ) : (
            <View className="children-list">
              {children.map((child) => (
                <View
                  key={child.id}
                  className={`child-card ${
                    selectedChildId === child.id ? 'selected' : ''
                  }`}
                  onClick={() => handleChildSelect(child)}
                >
                  <View className="child-content">
                    <Avatar
                      size="40"
                      src={child.avatar}
                      className="child-avatar"
                    >
                      {getAvatarText(child.realName)}
                    </Avatar>

                    <View className="child-info">
                      <View className="child-basic">
                        <Text className="child-name">{child.realName}</Text>
                        <Text className="child-gender">
                          {getGenderText(child.gender)}
                        </Text>
                      </View>

                      <View className="child-details">
                        {child.birthday && (
                          <Text className="child-age">
                            {calculateAge(child.birthday)}
                          </Text>
                        )}
                        {child.grade && (
                          <Text className="child-grade">{child.grade}</Text>
                        )}
                      </View>

                      {child.schoolName && (
                        <Text className="child-school">{child.schoolName}</Text>
                      )}

                      {child.hobby && (
                        <Text className="child-hobby">爱好: {child.hobby}</Text>
                      )}
                    </View>

                    {selectedChildId === child.id && (
                      <View className="selected-indicator">
                        <Text className="selected-text">已选择</Text>
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </View>
    </Popup>
  );
};

export default ChildSelectionPopup;
