import Taro from '@tarojs/taro'

interface UploadOptions {
  url: string
  filePath: string
  name: string
  header?: Record<string, string>
  formData?: Record<string, any>
}

export const uploadFile = async (options: UploadOptions): Promise<string> => {
  const { url, filePath, name, header = {}, formData = {} } = options

  try {
    const token = Taro.getStorageSync('token')
    const result = await Taro.uploadFile({
      url,
      filePath,
      name,
      header: {
        'Authorization': token ? `Bearer ${token}` : '',
        ...header
      },
      formData
    })

    const data = JSON.parse(result.data)
    if (data.code === 0) {
      return data.data.url
    } else {
      throw new Error(data.message || '上传失败')
    }
  } catch (error) {
    console.error('上传失败:', error)
    throw error
  }
}

export const chooseImage = async (count = 1): Promise<string[]> => {
  try {
    const res = await Taro.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera']
    })
    return res.tempFilePaths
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
