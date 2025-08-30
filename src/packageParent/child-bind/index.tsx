import React, { useRef, useState,useEffect } from "react";
import { View } from "@tarojs/components";
import { chooseImage, uploadFile } from "@/utils/upload";
import { addBaseUrl } from "@/utils/tools";
import Taro from "@tarojs/taro";
import { TextArea } from "@nutui/nutui-react-taro";

import {
  Form,
  Input,
  DatePicker,
  Uploader,
  Button,
  Toast,
  Cell,
  Picker,
} from "@nutui/nutui-react-taro";
import "./index.scss";
import { ArrowRight } from "@nutui/icons-react-taro";
import { addChildApi } from "@/api/child";

const ChildBindPage = () => {
  const formRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [genderSheetVisible, setGenderSheetVisible] = useState(false);
  const [relationSheetVisible, setRelationSheetVisible] = useState(false);
  const [birthdayVisible, setBirthdayVisible] = useState(false);
  const [form] = Form.useForm();
  const uploadRef = useRef<any>(null);
  const userId = Taro.getStorageSync("userInfo")?.id;
  const [tempFilePath, setTempFilePath] = useState("");

  const [formData, setFormData] = useState({
    realName: "",
    gender: ["1"], // gender 改为字符串数组
    birthday: "",
    schoolName: "",
    grade: "",
    hobby: "",
    avatar: "",
    parentId: "",
    relationType: "1", // 关系类型也用字符串
  });
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);

  const genderOptions = [
    [
      { text: "男", value: "1" },
      { text: "女", value: "2" },
    ],
  ];
  const relationOptions = [
    [
      { text: "父亲", value: "1" },
      { text: "母亲", value: "2" },
      { text: "监护人", value: "3" },
    ],
  ];
  useEffect(() => {
    if (formData.avatar) {
      console.log("formData.avatar changed:", formData.avatar);
      setUploadedFiles([
        {
          url: formData.avatar,
          name: "avatar",
          status: "success",
          message: "上传成功",
          type: "image",
          uid: "1",
        },
      ]);
    } else {
      setUploadedFiles([]);
    }
  }, [formData.avatar]);
  // 统一处理表单项变更
  const handleChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // 表单提交
  const handleSubmit = async () => {
    try {
      await formRef.current?.validateFields();
      setLoading(true);
      const submitData = {
        ...formData,
        gender: formData.gender[0], // 提交时取第一个值
        relationType: Number(formData.relationType), // 转为 number
      };
      console.log("提交表单数据:", submitData);
      const postData = {
        ...submitData,
        parentId: userId,
        avatar: formData.baseAvatar,
      };
      addChildApi(postData).then((res) => {
        console.log(res);
        Taro.showToast({ title: '绑定成功', icon: 'success' });
        Taro.navigateBack(
          {
            delta: 1,
          }
        )
      });

      // Toast.show({ type: 'success', content: '绑定成功' });
    } catch (err: any) {
      // Toast.show({ type: 'fail', content: err?.[0]?.message || '请完善表单信息' });
      return;
    } finally {
      setLoading(false);
    }
  };

  const beforeUploadUser = async (fileList: any) => {
    const files = Array.isArray(fileList) ? fileList : [fileList];
    const file = files[0];
    if (!file || !file.tempFilePath) return false;

    try {
      // 先显示本地预览
      const tempFile = {
        url: file.tempFilePath,
        name: "avatar",
        uid: 1,
        status: 'uploading',
        message: 'success',
        type: 'image',
      };
      setUploadedFiles([tempFile]);

      // 上传到服务器
      const url = await uploadFile({ filePath: file.tempFilePath });
      const fullUrl = addBaseUrl(url);

      // 更新为服务器URL
      const newFile = {
        url: fullUrl,
        name: "avatar",
        status: "success",
        message: "上传成功",
        type: 'image',
      };

      setUploadedFiles([newFile]);
      handleChange("avatar", fullUrl);
      handleChange("baseAvatar", url);
      form.setFieldValue("avatar", [newFile]);
    } catch (error) {
      console.error("上传失败:", error);
      const failedFile = {
        url: file.tempFilePath,
        name: "avatar",
        status: "error",
        message: "上传失败",
        type: file.type,
      };
      setUploadedFiles([failedFile]);
      Toast.show({ type: "fail", content: "上传失败" });
      handleChange("avatar", "");
      form.setFieldValue("avatar", "");
    }
    return false; // 阻止默认上传
  };



  return (
    <View className="child-bind-page">
      <View className="form-container">
        <Form form={form}>
          <Form.Item
            label="真实姓名"
            name="realName"
            required
            rules={[{ required: true, message: "请输入真实姓名" }]}
          >
            <Input
              placeholder="请输入孩子真实姓名"
              maxLength={20}
              value={formData.realName}
              onChange={(val) => handleChange("realName", val)}
            />
          </Form.Item>

          <Form.Item
            label="性别"
            name="gender"
            required
            rules={[{ required: true, message: "请选择性别" }]}
            trigger="onConfirm"
            getValueFromEvent={(options, value) => value}
            onClick={(event, ref: any) => {
              ref.open();
            }}
            initialValue={["1"]}
          >
            <Picker options={genderOptions}>
              {(value: any) => {
                return (
                  <Cell
                    className="nutui-cell--clickable"
                    style={{
                      padding: 0,
                    }}
                    title={
                      value &&
                      value.length &&
                      genderOptions[0].find((po) => po.value === value[0])
                        ? genderOptions[0].find((po) => po.value === value[0])
                            ?.text
                        : "请选择"
                    }
                    extra={<ArrowRight />}
                    align="center"
                  />
                );
              }}
            </Picker>
          </Form.Item>

          <Form.Item
            label="生日"
            name="birthday"
            required
            rules={[{ required: true, message: "请选择生日" }]}
            trigger="onConfirm"
            getValueFromEvent={(...args) => {
              return new Date(args[1].join("-"));
            }}
            onClick={(event, ref: any) => {
              setBirthdayVisible(true);
            }}
            initialValue={new Date()}
          >
            <Cell
              title="选择日期"
              style={{ padding: 0 }}
              extra={<ArrowRight />}
              align="center"
              onClick={() => {
                setBirthdayVisible(true);
              }}
            >
              {formData.birthday ? formData.birthday : "请选择"}
              <DatePicker
                visible={birthdayVisible}
                type="date"
                title="选择日期"
                onConfirm={(val) => {
                  console.log(val);
                  const date =
                    val[0].value + "-" + val[1].value + "-" + val[2].value;
                  console.log(date);
                  handleChange("birthday", date);
                  form.setFieldValue("birthday", new Date(date));
                  setBirthdayVisible(false);
                }}
                onCancel={() => {
                  setBirthdayVisible(false);
                }}
              ></DatePicker>
            </Cell>
          </Form.Item>

          <Form.Item label="学校名称" name="schoolName">
            <Input placeholder="请输入学校名称" maxLength={50} />
          </Form.Item>

          <Form.Item label="年级" name="grade">
            <Input placeholder="请输入年级" maxLength={20} />
          </Form.Item>

          <Form.Item label="爱好" name="hobby">
            <TextArea
              placeholder="请输入爱好"
              maxLength={200}
              autoSize={{ minRows: 3, maxRows: 5 }}
            />
          </Form.Item>

          <Form.Item label="头像" name="avatar">
            <Uploader
              ref={uploadRef}
              maxCount={1}
              uploadLabel="上传头像"
              onDelete={() => {
                handleChange("avatar", "");
                setUploadedFiles([]);
                form.setFieldValue("avatar", "");
              }}
              value={uploadedFiles}
             beforeUpload={beforeUploadUser}
            >
            </Uploader>
          </Form.Item>

          <Form.Item
            label="关系类型"
            name="relationType"
            trigger="onConfirm"
            getValueFromEvent={(options, value) => value}
            onClick={(event, ref: any) => {
              ref.open();
            }}
            initialValue={["1"]}
          >
            <Picker
              options={relationOptions}
              onConfirm={(values) => {
                handleChange("relationType", values[0]);
              }}
              onCancel={() => {}}
              value={[formData.relationType]}
            >
              {(value: any) => {
                return (
                  <Cell
                    className="nutui-cell--clickable"
                    style={{
                      padding: 0,
                    }}
                    title={
                      value &&
                      value.length &&
                      relationOptions[0].find((po) => po.value === value[0])
                        ? relationOptions[0].find((po) => po.value === value[0])
                            ?.name
                        : "请选择"
                    }
                    extra={<ArrowRight />}
                    align="center"
                  />
                );
              }}
            </Picker>
          </Form.Item>
          <View className="submit-btn-container">
            <Button
              type="primary"
              loading={loading}
              onClick={handleSubmit}
              className="submit-btn"
            >
              绑定孩子
            </Button>
          </View>
        </Form>
      </View>
    </View>
  );
};

export default ChildBindPage;
