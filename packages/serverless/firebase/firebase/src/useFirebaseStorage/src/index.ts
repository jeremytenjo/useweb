import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage'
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

  return { downloadUrl }
}

export type UploadFileReturn = ReturnType<typeof uploadFile>

export function useUploadFile(props: { file: UploadFileProps['file'] }) {
  const upload = useAsync<
    {
      storageFolder: UploadFileProps['storageFolder']
    },
    Awaited<UploadFileReturn>
  >({
    fn: async ({ storageFolder }) => {
      if (!props.file || !storageFolder) {
        throw new Error("Can't upload file without file or storageFolder")
      }

      const res = await uploadFile({
        file: props.file,
        storageFolder,
      })

      return res
    },
  })

  return upload
}
