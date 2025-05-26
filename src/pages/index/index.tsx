import React from 'react'
import CustomForm from '@/components/cusForm'

function Index() {
  const formFields = [
    {
      name: 'title',
      label: '标题',
      type: 'text',
      required: true
    },
    {
      name: 'avatar',
      label: '头像',
      type: 'image',
      required: true,
      uploadUrl: 'https://api.example.com/upload',
      maxCount: 1
    },
    {
      name: 'images',
      label: '图片',
      type: 'image',
      uploadUrl: 'https://api.example.com/upload',
      maxCount: 9
    },
    {
      name: 'attachment',
      label: '附件',
      type: 'file',
      uploadUrl: 'https://api.example.com/upload',
      accept: '.pdf,.doc,.docx'
    }
  ]

  const handleSubmit = (values: Record<string, any>) => {
    console.log('表单提交:', values)
  }

  return (
    <CustomForm
      fields={formFields}
      onSubmit={handleSubmit}
    />
  )
}

export default Index
