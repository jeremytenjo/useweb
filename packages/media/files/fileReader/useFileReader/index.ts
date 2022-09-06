import { useEffect, useState } from 'react'

import fileReader, { type FileReaderProps } from '..'

export default function useFileReader(props?: FileReaderProps) {
  const [progress, setprogress] = useState(0)
  const [fileData, setFileData] = useState<any>(null)

  useEffect(() => {
    if (props?.file) {
      readFile({ file: props.file })
    }
  }, [])

  const readFile = async (props: FileReaderProps) => {
    const getProgress = (percent) => {
      setprogress(percent)
    }

    const _fileData = await fileReader({ ...props, getProgress })

    setFileData(_fileData)

    return _fileData
  }

  return { readFile, progress, fileData }
}
