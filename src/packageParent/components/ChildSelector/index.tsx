import React from 'react';
import { View, Text } from '@tarojs/components';
import { Avatar, Badge } from '@nutui/nutui-react-taro';
import { Check } from '@nutui/icons-react-taro';
import './index.scss';

export interface Child {
  id: string;
  name: string;
  age: number;
  grade: string;
  avatar?: string;
  enrolledCourses: number;
}

interface ChildSelectorProps {
  children: Child[];
  selectedChildId?: string;
  onChildSelect: (child: Child) => void;
  showEnrolledCourses?: boolean;
  className?: string;
}

const ChildSelector: React.FC<ChildSelectorProps> = ({
  children,
  selectedChildId,
  onChildSelect,
  showEnrolledCourses = true,
  className = ''
}) => {
  const handleChildClick = (child: Child) => {
    onChildSelect(child);
  };

  return (
    <View className={`child-selector ${className}`}>
      {children.map((child) => {
        const isSelected = selectedChildId === child.id;
        
        return (
          <View
            key={child.id}
            className={`child-item ${isSelected ? 'selected' : ''}`}
            onClick={() => handleChildClick(child)}
          >
            <View className="child-content">
              <Avatar
                size="large"
                src={child.avatar}
                className="child-avatar"
              >
                {child.name.charAt(0)}
              </Avatar>
              
              <View className="child-info">
                <Text className="child-name">{child.name}</Text>
                <Text className="child-details">
                  {child.age}岁 · {child.grade}
                </Text>
                {showEnrolledCourses && (
                  <Badge
                    value={`已报名 ${child.enrolledCourses} 门课程`}
                    className="course-badge"
                  />
                )}
              </View>
              
              {isSelected && (
                <View className="selected-indicator">
                  <Check className="check-icon" />
                </View>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default ChildSelector;