import React from 'react'
import type { RenderElementProps } from 'slate-react'
import { ReactEditor, useFocused, useSelected, useSlateStatic } from 'slate-react'
import type { BaseEditor } from 'slate'
import { Transforms } from 'slate'
import isUrl from 'is-url'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'
import FileInput from '@useweb/ui/FileInput'
import Image from '@useweb/ui/Image'
import IconButton from '@useweb/ui/IconButton'
import useData from '@useweb/use-data'
import FullscreenImage from '@useweb/ui/FullscreenImage'
import { ignoreFormValueName } from '@useweb/ui/Form'

import richTextEditorInsertNode from '../../../utils/richTextEditorInsertNode/richTextEditorInsertNode.js'

import { imageExtensions } from './utils/imageExtensions.js'
import {
  richTextEditorImageUploadStore,
  getRichTextEditorImageUploadStoreFileByBlobUrl,
  getRichTextEditorImageUploadStoreFileByUrl,
} from './utils/richTextEditorImageUploadStore/richTextEditorImageUploadStore.js'

type OnImageAddedDataSchema = {
  id: string
  url: string
  storageRef: any
}

export type RichTextEditorImageUploadElementCustomPublicProps = {
  onImageAdded?: (p: { file: File }) => Promise<OnImageAddedDataSchema>
  onImageAddedError?: (p: { error: any }) => any
  onImageRemoved?: (p: OnImageAddedDataSchema) => Promise<any>
  onImageRemovedError?: (p: { error: any }) => any
}

export type RichTextEditorImageUploadElementNodeProps = {
  url: string
}

export type RichTextEditorImageUploadProps = {
  renderElementProps: RenderElementProps
  publicProps: RichTextEditorImageUploadElementCustomPublicProps
}

export function RichTextEditorImageUploadElement(props: RichTextEditorImageUploadProps) {
  const [openDialog, setOpenDialog] = React.useState(false)
  const editor = useSlateStatic() as any
  const path = ReactEditor.findPath(editor, props.renderElementProps.element)
  const selected = useSelected()
  const focused = useFocused()

  const uploadedFile = useData<OnImageAddedDataSchema>({
    id: props.renderElementProps.element.url
      ? `RichTextEditorImageUploadElement/${props.renderElementProps.element.url}`
      : undefined,
    get: {
      async fetcher() {
        if (!props.renderElementProps.element.url) {
          throw new Error(`props.renderElementProps.element.url is undefined`, {
            cause: { props },
          })
        }

        const fileByBlobUrl = getRichTextEditorImageUploadStoreFileByBlobUrl({
          id: props.renderElementProps.element.url,
        }).file?.file

        const fileByUrl = getRichTextEditorImageUploadStoreFileByUrl({
          url: props.renderElementProps.element.url,
        }).file?.file

        if (fileByBlobUrl && !fileByUrl && props.publicProps.onImageAdded) {
          const res = await props.publicProps.onImageAdded({
            file: fileByBlobUrl,
          })

          // update node with uploaded url
          Transforms.setNodes(
            editor,
            {
              type: 'image',
              url: res.url,
              children: [{ text: '' }],
            },
            { at: path },
          )

          // Update Store
          richTextEditorImageUploadStore.getState().updateUploadedFilesStatus({
            value: {
              id: props.renderElementProps.element.url,
              storageRef: res.storageRef,
              url: res.url,
            },
          })
        }

        return []
      },
      onGetError(p) {
        if (props.publicProps.onImageAddedError) {
          props.publicProps.onImageAddedError({
            error: p.error,
          })
        }
      },
    },

    remove: {
      remover: async () => {
        if (!props.renderElementProps.element.url) {
          throw new Error(`props.renderElementProps.element.url is undefined`, {
            cause: { props },
          })
        }

        Transforms.removeNodes(editor, { at: path })

        const fileByUrl = getRichTextEditorImageUploadStoreFileByUrl({
          url: props.renderElementProps.element.url,
        }).file

        if (props.publicProps.onImageRemoved) {
          await props.publicProps.onImageRemoved({
            id: props.renderElementProps.element.url,
            url: props.renderElementProps.element.url,
            storageRef: fileByUrl?.storageRef,
          })
        }
      },
    },
  })

  return (
    <div {...props.renderElementProps.attributes}>
      {props.renderElementProps.children}

      <FullscreenImage
        src={props.renderElementProps.element.url}
        open={openDialog}
        onClose={() => {
          return setOpenDialog(false)
        }}
      />

      <div contentEditable={false} style={{ position: 'relative' }}>
        <Image
          src={props.renderElementProps.element.url}
          onClick={() => {
            return setOpenDialog(true)
          }}
          alt={`user uploaded image`}
          width={200}
          height={200}
          sx={{
            width: '100%',
            height: 'auto',
            boxShadow: selected && focused ? '0 0 0 3px #B4D5FF' : 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        />

        {props.publicProps.onImageRemoved && (
          <IconButton
            name='delete-image'
            onClick={() => {
              uploadedFile.remove.exec({
                id: props.renderElementProps.element.url as string,
              })
            }}
            sx={{
              position: 'absolute',
              top: '0.5em',
              right: '0.5em',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',

              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
              },
            }}
          >
            <TrashIcon />
          </IconButton>
        )}
      </div>
    </div>
  )
}

export const RichTextEditorImageUploadTriggerButton = () => {
  const editor = useSlateStatic()

  return (
    <FileInput<any>
      name={ignoreFormValueName}
      label={<ImageUploadIcon />}
      inputProps={{
        accept: 'image/*',
        multiple: false,
      }}
      onFileInput={async (files) => {
        const file = files.files?.[0]
        if (!file) throw new Error(`file is undefined`, { cause: {} })

        const blobUrl = URL.createObjectURL(file)

        richTextEditorImageUploadStore.getState().addUploadedFilesStatus({
          value: {
            id: blobUrl,
            file,
            blobUrl,
            storageRef: null,
            url: '',
          },
        })

        insertImage({
          editor,
          url: blobUrl,
        })
      }}
      sx={{
        width: '40px',
        height: '40px',

        '& label': {
          p: '0 !important',
          backgroundColor: 'transparent !important',
          minWidth: '0',
          border: 'none !important',
          borderRadius: '100px !important',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1) !important',
          },
        },
      }}
      buttonProps={{
        sx: {
          width: '40px',
          height: '40px',
        },
      }}
    />
  )
}

export function ImageUploadIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      {...(props || {})}
      sx={{
        width: ['15px', '17px'],
        height: 'auto',
        ...(props?.sx || {}),
      }}
      data-id='ImageUploadIcon'
      xmlns='http://www.w3.org/2000/svg'
      width='16'
      height='16'
      fill='none'
      viewBox='0 0 16 16'
    >
      <path
        fill='#ffffff'
        strokeWidth='.094'
        d='M13.984 2.063v-.047H2.016v12.013l.08-.08 8.27-8.27a1.515 1.515 0 0 1 2.143 0l1.395 1.395.08.08V2.062ZM4.66 13.903l-.08.08h9.405V9.672l-.013-.013-2.5-2.5-.034-.033-.033.033-6.745 6.745ZM1.75.234h12.5a1.515 1.515 0 0 1 1.516 1.516v12.5a1.516 1.516 0 0 1-1.516 1.516H1.75A1.516 1.516 0 0 1 .234 14.25V1.75A1.516 1.516 0 0 1 1.75.234ZM3.984 5.5a1.516 1.516 0 1 1 3.032 0 1.516 1.516 0 0 1-3.032 0Z'
      />
    </SvgIcon>
  )
}

export const withImages = (editor) => {
  const { insertData, isVoid } = editor

  editor.isVoid = (element) => {
    return element.type === 'image' ? true : isVoid(element)
  }

  editor.insertData = (data) => {
    const text = data.getData('text/plain')
    const { files } = data

    if (files && files.length > 0) {
      for (const file of files) {
        const reader = new FileReader()
        const [mime] = file.type.split('/')

        if (mime === 'image') {
          reader.addEventListener('load', () => {
            const url = reader.result
            insertImage({
              editor,
              url,
            })
          })

          reader.readAsDataURL(file)
        }
      }
    } else if (isImageUrl(text)) {
      insertImage({
        editor,
        url: text,
      })
    } else {
      insertData(data)
    }
  }

  return editor
}

const insertImage = (p: { editor: BaseEditor; url: any }) => {
  richTextEditorInsertNode({
    editor: p.editor,
    node: { type: 'image', url: p.url, children: [{ text: '' }] },
  })

  richTextEditorInsertNode({
    editor: p.editor,
    node: {
      type: 'paragraph',
      children: [{ text: '' }],
    },
  })
}

const isImageUrl = (url) => {
  if (!url) return false
  if (!isUrl(url)) return false

  const ext = new URL(url).pathname.split('.').pop() as any

  return imageExtensions.includes(ext)
}

function TrashIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      {...(props || {})}
      sx={{
        width: '15px',
        height: 'auto',
        ...(props?.sx || {}),
      }}
      data-id='TrashIcon'
      xmlns='http://www.w3.org/2000/svg'
      width='16'
      height='20'
      fill='none'
      viewBox='0 0 16 20'
    >
      <path
        fill={'#fff'}
        fillRule='evenodd'
        d='M1 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8Zm4 3a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0v-4Zm4 0a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0v-4Z'
        clipRule='evenodd'
      />
      <path
        fill={'#fff'}
        d='M6 0a2 2 0 0 0-2 2H1a1 1 0 0 0 0 2h14a1 1 0 1 0 0-2h-3a2 2 0 0 0-2-2H6Z'
      />
    </SvgIcon>
  )
}
