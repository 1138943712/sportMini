import React from 'react';
import { View, Text } from '@tarojs/components';
import { Button, Badge, Progress } from '@nutui/nutui-react-taro';
import { User, Clock, Location, Star } from '@nutui/icons-react-taro';
import './index.scss';

export interface Course {
  id: string;
  name: string;
  coach: string;
  time: string;
  location: string;
  price: number;
  originalPrice?: number;
  level: string;
  capacity: number;
  enrolled: number;
  rating: number;
  description?: string;
  tags?: string[];
  status: 'available' | 'full' | 'upcoming' | 'ended';
}

interface CourseCardProps {
  course: Course;
  onViewDetails: (course: Course) => void;
  onEnroll?: (course: Course) => void;
  showEnrollButton?: boolean;
  className?: string;
}

const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onViewDetails,
  onEnroll,
  showEnrollButton = true,
  className = ''
}) => {
  const enrollmentRate = (course.enrolled / course.capacity) * 100;
  
  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return '可报名';
      case 'full':
        return '已满员';
      case 'upcoming':
        return '即将开始';
      case 'ended':
        return '已结束';
      default:
        return '';
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'success';
      case 'full':
        return 'danger';
      case 'upcoming':
        return 'warning';
      case 'ended':
        return 'default';
      default:
        return 'default';
    }
  };
  
  const handleEnroll = (e: any) => {
    e.stopPropagation();
    if (onEnroll && course.status === 'available') {
      onEnroll(course);
    }
  };
  
  const handleViewDetails = () => {
    onViewDetails(course);
  };

  return (
    <View className={`course-card ${className}`} onClick={handleViewDetails}>
      <View className="course-header">
        <View className="course-title">
          <Text className="course-name">{course.name}</Text>
          <Badge
            value={course.level}
            className="level-badge"
          />
        </View>
        <Badge
          value={getStatusText(course.status)}
          type={getStatusColor(course.status) as any}
          className="status-badge"
        />
      </View>
      
      <View className="course-info">
        <View className="info-item">
          <User className="info-icon" />
          <Text className="info-text">{course.coach}</Text>
        </View>
        <View className="info-item">
          <Clock className="info-icon" />
          <Text className="info-text">{course.time}</Text>
        </View>
        <View className="info-item">
          <Location className="info-icon" />
          <Text className="info-text">{course.location}</Text>
        </View>
        {course.rating > 0 && (
          <View className="info-item">
            <Star className="info-icon" />
            <Text className="info-text">{course.rating.toFixed(1)}分</Text>
          </View>
        )}
      </View>
      
      {course.description && (
        <View className="course-description">
          <Text className="description-text">{course.description}</Text>
        </View>
      )}
      
      {course.tags && course.tags.length > 0 && (
        <View className="course-tags">
          {course.tags.map((tag, index) => (
            <Badge
              key={index}
              value={tag}
              className="tag-badge"
            />
          ))}
        </View>
      )}
      
      <View className="course-enrollment">
        <View className="enrollment-info">
          <Text className="enrollment-text">
            已报名 {course.enrolled}/{course.capacity} 人
          </Text>
          <Progress
            percentage={enrollmentRate}
            strokeWidth={4}
            showText={false}
            className="enrollment-progress"
          />
        </View>
      </View>
      
      <View className="course-footer">
        <View className="price-info">
          <Text className="current-price">¥{course.price}</Text>
          {course.originalPrice && course.originalPrice > course.price && (
            <Text className="original-price">¥{course.originalPrice}</Text>
          )}
        </View>
        
        {showEnrollButton && (
          <View className="course-actions">
            <Button
              size="small"
              fill="outline"
              onClick={handleViewDetails}
            >
              查看详情
            </Button>
            {course.status === 'available' && onEnroll && (
              <Button
                size="small"
                type="primary"
                onClick={handleEnroll}
              >
                立即报名
              </Button>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default CourseCard;