import { getAllFiles } from '@/db/functions'
import React from 'react'

async function Page({ params }: { params: Promise<{ title: string }> }) {

const { title } = await params

if(!title) {
  return <div>loading...</div>
}

const files = await getAllFiles()

if(!files) {  
  return <div>loading...</div>
}

if(title && files && files.length > 0) {
  const file = files.find((file: {name: string}) => file.name === title)
    console.log(file, "NAME!!!!!!")

  return (
    <div>{file?.name}</div>
  )
}
}

export default Page