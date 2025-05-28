import React from "react";
import NutList from "@/components/cusList";
import { View } from "@tarojs/components";

function MyPage() {
  const fetchData = async (page: number) => {
    // 模拟数据获取
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = Array.from({ length: 20 }, (_, index) => ({
          id: (page - 1) * 10 + index + 1,
          name: `项目 ${(page - 1) * 10 + index + 1}`,
          description: `这是项目 ${(page - 1) * 10 + index + 1} 的描述`,
        }));
        resolve(data);
      }, 1000);
    });
  };
  return (
    <View>
      <NutList fetchData={fetchData} renderItem={item => {
        return (
          <View>
            <View>{item.name}</View>
            <View>{item.description}</View>
          </View>
        );
      }}/>
    </View>
  );
};

export default MyPage;
