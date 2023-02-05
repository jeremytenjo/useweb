import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage'
import assert from '@useweb/assert'

export type UploadFileProps = { file: File; storageFolder: string }

export async function uploadFile(props: UploadFileProps) {
  assert({ props })

  const storage = getStorage()
  const storageRef = ref(storage, props.storageFolder + '/' + props.file?.name)
  const uploadSnapshot = await uploadBytes(storageRef, props.file as any, {
    contentType: props.file.type,
  })
  const downloadUrl = await getDownloadURL(uploadSnapshot.ref)

  return { downloadUrl }
}

export type UploadFileReturn = ReturnType<typeof uploadFile>
