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

export function useUploadFile(props: {
  file: UploadFileProps['file']
  onUpload?: (props: Awaited<UploadFileReturn>) => any
  onError?: (props: { error: Error }) => any
}) {
  const upload = useAsync<
    {
      storageFolder: UploadFileProps['storageFolder']
    },
    {
      result: Awaited<UploadFileReturn>
    }
  >({
    fn: async ({ storageFolder }) => {
      if (!props.file || !storageFolder) {
        throw new Error("Can't upload file without file or storageFolder")
      }

      const result = await uploadFile({
        file: props.file,
        storageFolder,
      })

      return { result }
    },
    onResult({ result }) {
      props.onUpload && props.onUpload(result)
    },
    onError(error) {
      props.onError && props.onError({ error })
    },
  })

  return upload
}
