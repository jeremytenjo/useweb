export type FileReaderProps = {
  file: any
  method?: string
  fullCompress?: boolean
  getProgress?: (progress: any) => any
}

export default function fileReader({
  file,
  method = 'readAsDataURL',
  fullCompress,
  getProgress,
}: FileReaderProps) {
  return new Promise(async (resolve, reject) => {
    const fileToConvert = fullCompress ? await handleFullCompress(file) : file

    const fileReader = new FileReader()

    fileReader[method](fileToConvert)

    fileReader.onload = async (e) => {
      const base64 = e?.target?.result
      resolve(base64)
    }

    fileReader.addEventListener('progress', (event) => {
      if (event.loaded && event.total) {
        const percent = (event.loaded / event.total) * 100
        const progress = Math.round(percent)
        getProgress && getProgress(progress)
      }
    })

    fileReader.onerror = (error) => {
      fileReader.abort()
      reject(error)
    }
  })
}

const handleFullCompress = (file) => {
  return new Promise(async (resolve) => {
    const fileResized = file
    const fileCompressed = fileResized
    const blobToFile = new File([fileCompressed], fileCompressed.name, {
      type: fileCompressed.type,
      lastModified: Date.now(),
    })

    resolve(blobToFile)
  })
}
