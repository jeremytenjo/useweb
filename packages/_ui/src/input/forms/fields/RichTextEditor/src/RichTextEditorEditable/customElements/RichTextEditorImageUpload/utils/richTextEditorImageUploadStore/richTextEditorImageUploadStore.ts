import create from 'zustand'

type RichTextEditorImageUploadStoreUploadedFilesStatusSchema = {
  id: string
  file: File
  blobUrl: string
  storageRef: any
  url: string
}

type UpdateUploadedFilesStatusSchema = {
  id: string
  storageRef: RichTextEditorImageUploadStoreUploadedFilesStatusSchema['storageRef']
  url: RichTextEditorImageUploadStoreUploadedFilesStatusSchema['url']
}

export type RichTextEditorImageUploadStoreProps = {
  uploadedFilesStatus: RichTextEditorImageUploadStoreUploadedFilesStatusSchema[]
  addUploadedFilesStatus: (props: {
    value: RichTextEditorImageUploadStoreUploadedFilesStatusSchema
  }) => any
  updateUploadedFilesStatus: (props: { value: UpdateUploadedFilesStatusSchema }) => any
}

export const richTextEditorImageUploadStore = create<RichTextEditorImageUploadStoreProps>(
  (set) => {
    return {
      uploadedFilesStatus: [],
      addUploadedFilesStatus: ({ value }) => {
        return set((current) => {
          // add value to uploadedFilesStatus
          const latest = [...current.uploadedFilesStatus].slice()

          latest.push(value)

          return {
            uploadedFilesStatus: latest,
          }
        })
      },
      updateUploadedFilesStatus: (props: { value: UpdateUploadedFilesStatusSchema }) => {
        return set((current) => {
          // update uploadedFilesStatus
          const latest = [...current.uploadedFilesStatus].slice()

          const updatedFilesStatus = latest.map((f) => {
            if (f.id === props.value.id) {
              return {
                ...f,
                storageRef: props.value.storageRef,
                url: props.value.url,
              }
            }

            return f
          })

          return {
            uploadedFilesStatus: updatedFilesStatus,
          }
        })
      },
    }
  },
)

// Get by blob url
export const getRichTextEditorImageUploadStoreFileByBlobUrl = (props: { id: string }) => {
  const uploadedFilesStatus =
    richTextEditorImageUploadStore.getState().uploadedFilesStatus

  const file = uploadedFilesStatus.find((f) => {
    return f.id === props.id
  })

  return {
    file,
  }
}

// Get by uploaded url
export const getRichTextEditorImageUploadStoreFileByUrl = (props: { url: string }) => {
  const uploadedFilesStatus =
    richTextEditorImageUploadStore.getState().uploadedFilesStatus

  const file = uploadedFilesStatus.find((f) => {
    return f.url === props.url
  })

  return {
    file,
  }
}
