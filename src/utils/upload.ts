import Taro from '@tarojs/taro'
import { config } from '@/services/config'

interface UploadOptions {
  url: string
  filePath: string
  name: string
  header?: Record<string, string>
  formData?: Record<string, any>
}

export const uploadFile = async (filePath): Promise<string> => {

  const url = `${config.baseURL}/api/files/avatar/upload`
  console.log('上传文件到:', filePath);

  try {
    const result = await Taro.uploadFile({
      url,
      filePath: filePath.filePath,
      name:'file',
      header: {
        'Authorization': Taro.getStorageSync('token') ? `${Taro.getStorageSync('token')}` : '',
      },
    })

    const data = JSON.parse(result.data)
    console.log(data);

    // 兼容 code 为 0 或 200
    if (data.code === 0 || data.code === 200) {
      // 兼容不同后端返回结构
      return data.data?.url || data.data?.fileName || data.data
    } else {
      throw new Error(data.message || data.msg || '上传失败')
    }
  } catch (error) {
    console.error('上传失败:', error)
    throw error
  }
}

export const chooseImage = async (count = 1): Promise<string[]> => {
  console.log('上传图片');
  try {
    const res = await Taro.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera']
    })
    if (res.tempFilePaths.length > 0) {
      // 使用 Taro.uploadFile 上传图片
      const uploadResult = await Taro.uploadFile({
        url: `${config.baseURL}/api/files/avatar/upload`, // 上传接口地址
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
          'Authorization': Taro.getStorageSync('token') ? `${Taro.getStorageSync('token')}` : ''
        }
      })

      const data = JSON.parse(uploadResult.data)
       if (data.code === 200) {
         return [data.data.fileName || data.data]
       } else {
         throw new Error(data.msg || '上传失败')
       }
    }
    return []
  } catch (error) {
    console.error('选择图片失败:', error)
    throw error
  }
}

export const chooseFile = async (): Promise<string> => {
  try {
    const res = await Taro.chooseMessageFile({
      count: 1,
      type: 'file'
    })
    return res.tempFiles[0].path
  } catch (error) {
    console.error('选择文件失败:', error)
    throw error
  }
}
