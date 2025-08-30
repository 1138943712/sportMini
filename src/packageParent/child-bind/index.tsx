import React, { useState } from 'react';
import { View, Text, Input, Form, Picker, DatePicker, Upload, Button, Toast } from '@tarojs/components';
import { AtForm, AtInput, AtSelect, AtDatePicker, AtUpload, AtButton, AtToast } from 'taro-ui';
import './index.scss';

const ChildBindPage: React.FC = () => {
const [formData, setFormData] = useState({
realName: '',
gender: 1,
birthday: '',
schoolName: '',
grade: '',
hobby: '',
avatar: '',
parentId: '',
relationType: 1
});
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

const handleInputChange = (key: string, value: any) => {
setFormData(prev => ({ ...prev, [key]: value }));
};

const validateForm = () => {
if (!formData.realName.trim()) return '请输入真实姓名';
if (!formData.gender) return '请选择性别';
if (!formData.birthday) return '请选择生日';
return null;
};

const handleSubmit = async () => {
const validationError = validateForm();
if (validationError) {
setError(validationError);
return;
}

setLoading(true);
try {
// TODO: 替换为实际API调用
console.log('提交表单数据:', formData);
Toast({ title: '绑定成功', icon: 'success' });
// 提交成功后可以跳转到列表页或关闭当前页面
} catch (err) {
Toast({ title: '提交失败，请重试', icon: 'error' });
} finally {
setLoading(false);
}
};

return (
<View className="child-bind-page">
<View className="page-header">
<Text className="page-title">绑定孩子信息</Text>
</View>

<View className="form-container">
<AtForm>
<View className="form-item">
<Text className="form-label required">真实姓名</Text>
<AtInput
placeholder="请输入孩子真实姓名"
value={formData.realName}
onChange={(value) => handleInputChange('realName', value)}
maxLength={20}
/>
</View>

<View className="form-item">
<Text className="form-label required">性别</Text>
<AtSelect
value={formData.gender.toString()}
onChange={(value) => handleInputChange('gender', parseInt(value))}
>
<AtSelect.Option value="1" label="男" />
<AtSelect.Option value="2" label="女" />
<AtSelect.Option value="3" label="其他" />
</AtSelect>
</View>

<View className="form-item">
<Text className="form-label required">生日</Text>
<AtDatePicker
mode="date"
value={formData.birthday}
onChange={(value) => handleInputChange('birthday', value)}
placeholder="请选择生日"
/>
</View>

<View className="form-item">
<Text className="form-label">学校名称</Text>
<AtInput
placeholder="请输入学校名称"
value={formData.schoolName}
onChange={(value) => handleInputChange('schoolName', value)}
maxLength={50}
/>
</View>

<View className="form-item">
<Text className="form-label">年级</Text>
<AtInput
placeholder="请输入年级"
value={formData.grade}
onChange={(value) => handleInputChange('grade', value)}
maxLength={20}
/>
</View>

<View className="form-item">
<Text className="form-label">爱好</Text>
<AtInput
placeholder="请输入爱好，多个爱好用逗号分隔"
value={formData.hobby}
onChange={(value) => handleInputChange('hobby', value)}
maxLength={100}
/>
</View>

<View className="form-item">
<Text className="form-label">头像</Text>
<AtUpload
name="avatar"
action="#"
fileList={formData.avatar ? [{ url: formData.avatar }] : []}
onChange={(files) => handleInputChange('avatar', files[0]?.url)}
maxCount={1}
>
<View className="upload-btn">上传头像</View>
</AtUpload>
</View>

<View className="form-item">
<Text className="form-label">关系类型</Text>
<AtSelect
value={formData.relationType.toString()}
onChange={(value) => handleInputChange('relationType', parseInt(value))}
>
<AtSelect.Option value="1" label="父亲" />
<AtSelect.Option value="2" label="母亲" />
<AtSelect.Option value="3" label="监护人" />
</AtSelect>
</View>

{error && <Text className="error-message">{error}</Text>}

<View className="submit-btn-container">
<AtButton
type="primary"
loading={loading}
onClick={handleSubmit}
className="submit-btn"
>
绑定孩子
</AtButton>
</View>
</AtForm>
</View>
</View>
);
};

export default ChildBindPage;
