import type { StorageReference } from 'firebase/storage'
import {
  deleteObject,
  getDownloadURL,
  getStorage,
  ref,
  uploadBytes,
} from 'firebase/storage'
import assert from '@useweb/assert'
import useAsync from '@useweb/use-async'

export type UploadFileProps = { file: File; storageFolder: string }

export async function uploadFile(props: UploadFileProps) {
  assert({ props })

  const storage = getStorage()
  const storageRef = ref(storage, props.storageFolder + '/' + props.file?.name)
  const uploadSnapshot = await uploadBytes(storageRef, props.file as any, {
    contentType: props.file.type,
  })
  const downloadUrl = await getDownloadURL(uploadSnapshot.ref)

  return { downloadUrl, storageRef }
}

export type UploadFileReturn = ReturnType<typeof uploadFile>

export function useUploadFile(
  props: {
    file?: UploadFileProps['file']
    onUpload?: (props: Awaited<UploadFileReturn>) => any
    onError?: (props: { error: Error | string }) => any
  } = {},
) {
  const upload = useAsync<
    {
      file: UploadFileProps['file']
      storageFolder: UploadFileProps['storageFolder']
    },
    Awaited<UploadFileReturn>
  >({
    fn: async ({ storageFolder, file = props?.file }) => {
      if (!file || !storageFolder) {
        throw new Error("Can't upload file without file or storageFolder")
      }

      const result = await uploadFile({
        file,
        storageFolder,
      })

      return result
    },
    onResult({ result }) {
      props?.onUpload && props?.onUpload(result)
    },
    onError(error) {
      props?.onError && props?.onError(error)
    },
  })

  return upload
}

export type DeleteFileProps = { storageRef: StorageReference }

export async function deleteFile(props: DeleteFileProps) {
  await deleteObject(props.storageRef)
}

export type DownloadFileProps = {
  path: string
  showDownloadPrompt?: {
    fileName: string
  }
}

export const downloadFile = async (props: DownloadFileProps) => {
  const storage = getStorage()
  const url = await getDownloadURL(ref(storage, props.path))
  let file = null

  if (props.showDownloadPrompt) {
    const response = await fetch(url)
    file = await response.blob()
    const src = window.URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = src
    a.download = props.showDownloadPrompt.fileName
    document.body.appendChild(a) // Required for Firefox
    a.click()
    a.remove()
  }

  return { file, url }
}
