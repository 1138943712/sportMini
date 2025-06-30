import React from "react";
import { View, Text } from "@tarojs/components";
import "./index.scss";

const BoxContainer = ({
                        title,
                        children,
                        onMoreClick,
                        className = "",
                        contentStyle,
                        showDivider = true
                      }) => {
  return (
    <View className={`box-container ${className}`}>
      {/* 头部区域 */}
      <View className="box-header">
        <View className="title-container">
          <View className="title-decorator" />
          <Text className="box-title">{title}</Text>
        </View>

        {onMoreClick && (
          <View
            className="more-button"
            hoverClass="more-button--hover"
            hoverStayTime={100}
            onClick={onMoreClick}
          >
            <Text className="more-text">更多</Text>
            <Text className="more-icon">›</Text>
          </View>
        )}
      </View>

      {/* 分割线 */}
      {showDivider && <View className="box-divider" />}

      {/* 内容区域 */}
      <View
        className="box-content"
        style={contentStyle}
      >
        {children}
      </View>
    </View>
  );
};

export default BoxContainer;
