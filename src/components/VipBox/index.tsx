import React, {useState, useEffect} from "react";
import {View,Text} from "@tarojs/components";

interface VipInfo {
  id: number;
  name: string;
  level: string;
  expirationDate: string;
  status: string;
  points: number;
  balance: number;
}

// 等级的映射
const levelMap: Record<string, string> = {
  '1': '普通会员',
  '2': '银卡会员',
  '3': '金卡会员',
  '4': '钻石会员',
};

// 等级颜色映射
const levelColorMap: Record<string, string> = {
  '1': '#d9d9d9',
  '2': '#c0c0c0',
  '3': '#ffd700',
  '4': '#b9fbc0',
};
const VipBox: React.FC<VipInfo> = (vipInfo) => {
  return (
    <View style={{padding: "20px", backgroundColor: "#f5f5f5", borderRadius: "10px"}}>
      <Text style={{color: levelColorMap[vipInfo.level]}}>
        {vipInfo.name} - {levelMap[vipInfo.level]}
      </Text>
      <Text>会员等级: {levelMap[vipInfo.level]}</Text>
      <Text>有效期至: {vipInfo.expirationDate}</Text>
      <Text>状态: {vipInfo.status === "active" ? "正常" : "已过期"}</Text>
      <Text>积分: {vipInfo.points}</Text>
      <Text>余额: ¥{vipInfo.balance}</Text>
    </View>
  );
}
export default VipBox;
