import React, { type ReactElement, useEffect, useMemo, useRef, useState } from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import FormFieldError from '@useweb/ui/FormFieldError'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FullscreenImage from '@useweb/ui/FullscreenImage'
import Image, { type ImageProps } from '@useweb/ui/Image'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'
import useEventListener from '@useweb/use-event-listener'
import { createSvgIcon } from '@mui/material'
import Button, { type ButtonProps } from '@mui/material/Button'
import { type RegisterOptions, useFormContext } from 'react-hook-form'

export type FileInputValueSchema = {
  id?: string
  src?: string
  type?: 'image' | 'video' | 'doc'
  // value used in forms to check for updated files in FileInput
  file?: File
}[]

type FileProps = File[] | undefined

export type FileInputProps<FormSchema> = {
  name: keyof FormSchema
  onFileInput?: ({
    files,
  }: {
    files: FileProps
    event?: React.ChangeEvent<HTMLInputElement>
  }) => any
  label?: string | ReactElement
  sx?: ButtonProps['sx']
  disabled?: boolean
  required?: string
  isRequired?: boolean
  onChange?: (newValue: { value: FileProps }) => any
  registerProps?: RegisterOptions
  validate?: (p: {
    files: FileInputValueSchema
    file: FileInputValueSchema[0] | undefined
  }) => string | void
  inputProps?: React.HTMLProps<HTMLInputElement>
  buttonProps?: ButtonProps
  error?: string | Error
  errorSx?: ButtonProps['sx']
  title?: ReactElement | string
  titleSx?: ButtonProps['sx']
  hint?: ReactElement | string
  hintSx?: ButtonProps['sx']
  hidePreviews?: boolean
  imageFilePreviewProps?: {
    imageProps?: ImageProps
    sx?: ButtonProps['sx']
    overrideOnClick?: () => any
  }
  docFilePreviewProps?: {
    sx?: ButtonProps['sx']
  }
  labelRightIcon?: React.ReactNode
  forcedErrorMessage?: string
  allowAddOnPaste?: boolean
}

/** Must be wrapped in a `@useweb/ui/Form` component
 * 
 * `defaultValues` in form example:
 * @example 
 <Form
 defaultValues={{
    productImage: [
      {
        src: 'url',
        type: 'image',
      },
    ],
  }
  */
export default function FileInput<FormSchema>(defaultProps: FileInputProps<FormSchema>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<FileInputProps<FormSchema>>({
    defaultProps,
    componentName: 'FileInput',
  })
  const inputRef = useRef<HTMLInputElement>(null)
  const formContext = useFormContext()
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])
  formContext.register(name, {
    required: props.isRequired
      ? `${props.title || String(props.name)} is required`
      : props.required,
    onChange: () => {
      return props.onChange && props.onChange({ value: formContext.getValues(name) })
    },
    ...(props.registerProps || {}),
    validate: props.validate
      ? (v) => {
          return props.validate({ files: v, file: v?.[0] }) as any
        }
      : undefined,
  })
  const addedFiles = formContext.watch(name) || []
  const formDefaultValues = formContext.control?._defaultValues?.[props.name as string]
  const error = formContext?.formState?.errors?.[name]
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
      ? String(error?.message).replace(/"/g, '')
      : JSON.stringify(error?.message).replace(/"/g, '')

  const showError = (error && Boolean(error?.message)) || props.forcedErrorMessage

  const setAddedFiles = (files: AddedFilesProps[]) => {
    formContext.setValue(name, files, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  // Handle Default Values
  useEffect(() => {
    if (formDefaultValues) {
      if (Array.isArray(formDefaultValues)) {
        const dFiles = formDefaultValues.map((defaultFile, index) => {
          if (!defaultFile.type) {
            throw new Error(
              `Form 'defaultValues' ${
                props.name as string
              } property is missing a 'type' key (image | doc | video) 
              example:
              
              defaultValues: {
                fileInput: [
                  {
                    src: 'path/to/file',
                    type: 'image',
                  },
                ],
              }, `,
            )
          }
          const newFile: AddedFilesProps = {
            id: String(defaultFile?.src + index),
            type: defaultFile?.type,
            src: defaultFile?.src,
          }

          return newFile
        })

        setAddedFiles(dFiles)
      } else {
        const newFile: AddedFilesProps = {
          id: String(formDefaultValues?.src),
          type: formDefaultValues?.type,
          src: formDefaultValues?.src,
        }

        setAddedFiles([newFile])
      }
    }
  }, [formDefaultValues])

  const onFileInput = (onFileInputProps: {
    event?: React.ChangeEvent<HTMLInputElement>
    filesList?: File[]
  }) => {
    const rawFiles = inputRef?.current?.files || []
    const files: FileProps = Array.from(rawFiles)

    if (onFileInputProps?.filesList) {
      // push files to files
      if (props?.inputProps?.multiple) {
        files.push(...onFileInputProps?.filesList)
      } else {
        files.push(onFileInputProps?.filesList[0])
      }
    }

    let updatedAddedFiles = files.map((file, index) => {
      return {
        id: String(file.name + index),
        file,
      }
    })

    if (props?.inputProps?.multiple) {
      updatedAddedFiles = [...addedFiles, ...updatedAddedFiles]
    } else {
      const newestFile = updatedAddedFiles[updatedAddedFiles.length - 1]
      updatedAddedFiles = [newestFile]
    }

    setAddedFiles(updatedAddedFiles)

    props.onFileInput && props.onFileInput({ files, event: onFileInputProps.event })
  }

  useEventListener('paste', (e: ClipboardEvent) => {
    if (props.allowAddOnPaste) {
      const files = e.clipboardData?.files

      const filterOutNotAcceptedFiles = Array.from(files).filter((file) => {
        if (props.inputProps?.accept) {
          const type = file.type.split('/')?.[0] || file.type
          return props.inputProps.accept.includes(type)
        } else {
          return true
        }
      })

      if (filterOutNotAcceptedFiles && filterOutNotAcceptedFiles.length > 0) {
        onFileInput({ filesList: filterOutNotAcceptedFiles })
      }
    }
  })

  return (
    <Box
      data-id='FileInput'
      sx={{
        overflow: 'hidden',
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {/* Form Field Header */}
      <FormFieldHeader
        label={props.title}
        labelSx={props.titleSx}
        labelRightIcon={props.labelRightIcon}
        hint={props.hint}
        hintSx={props.hintSx}
      />
      {/* Input */}
      <Button
        data-id='FileInput_Button'
        data-field-name={name}
        component='label'
        variant='white'
        disabled={props.disabled}
        {...((props.buttonProps as any) || {})}
        sx={{
          width: 'fit-content',
          whiteSpace: 'nowrap',
          ...(props?.label && typeof props.label !== 'string'
            ? {
                p: 0,
              }
            : {}),

          ...props.buttonProps?.sx,
        }}
        name='FileInput'
      >
        {props.label || 'Upload File'}
        <input
          ref={inputRef}
          hidden
          type='file'
          onChange={(event) => {
            onFileInput({ event })
          }}
          onClick={(e: any) => {
            e.target.value = null
          }}
          {...(props.inputProps || {})}
        />
      </Button>
      {/* Added Files */}
      {Boolean(addedFiles.length) && !props.hidePreviews && (
        <FilesPreviewList
          files={addedFiles}
          disabled={props.disabled}
          onRemove={({ updatedAddedFiles }) => {
            setAddedFiles(updatedAddedFiles)
          }}
          imageFilePreviewProps={props.imageFilePreviewProps || {}}
          docFilePreviewProps={props.docFilePreviewProps || {}}
        />
      )}
      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          data-id={`FileInput_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}

// Files Preview
export type FilesPreviewListProps = {
  files: AddedFilesProps[]
  onRemove?: FileWrapperProps['onRemove']
  disabled?: boolean
  imageFilePreviewProps?: Partial<ImageFileProps<any>>
  docFilePreviewProps?: Partial<DocFileProps>
}

export function FilesPreviewList(props: FilesPreviewListProps) {
  // Object URLs are created and revoked by the same effect run. Creating them in a
  // useMemo broke previews under React Strict Mode: the dev-only effect re-run revoked
  // the URLs while the memo kept returning them (net::ERR_FILE_NOT_FOUND).
  const [fileUrls, setFileUrls] = useState<Map<string, string>>(() => {
    return new Map()
  })

  useEffect(() => {
    const urlMap = new Map<string, string>()
    props.files.forEach((file) => {
      if (file.file && !file.src) {
        urlMap.set(file.id, URL.createObjectURL(file.file))
      }
    })
    setFileUrls(urlMap)

    return () => {
      urlMap.forEach((url) => {
        URL.revokeObjectURL(url)
      })
    }
  }, [props.files])

  return (
    <Box
      data-id='FilesPreviewList'
      sx={{
        mt: 2,
        display: 'grid',
        gridAutoFlow: 'column',
        gap: 1,
        justifyContent: 'start',
        overflowY: 'hidden',
        overflowX: 'auto',
      }}
    >
      {props.files.map((file) => {
        const isImage = file?.file?.type?.includes('image/')

        if (!file?.id) {
          return null
        }

        if (isImage || file.type === 'image') {
          const imageSrc = file.src || fileUrls.get(file.id)

          return (
            <FileWrapper
              key={file.id}
              id={file.id}
              addedFiles={props.files}
              disabled={props.disabled}
              onRemove={props.onRemove}
            >
              <ImageFile src={imageSrc} {...props.imageFilePreviewProps} />
            </FileWrapper>
          )
        } else {
          return (
            <FileWrapper
              key={file.id}
              disabled={props.disabled}
              id={file.id}
              addedFiles={props.files}
              onRemove={props.onRemove}
            >
              <DocFile
                fileName={file?.file?.name || ''}
                fileType={file?.file?.type || ''}
                sx={{
                  ...(props.docFilePreviewProps?.sx || {}),
                }}
              />
            </FileWrapper>
          )
        }
      })}
    </Box>
  )
}

// Image Preview
export type ImageFileProps<FormSchema> = {
  src: string | undefined
} & FileInputProps<FormSchema>['imageFilePreviewProps']

export const ImageFile = React.memo(
  function ImageFile<FormSchema>(props: ImageFileProps<FormSchema>) {
    const [openDialog, setOpenDialog] = React.useState(false)

    return props.src ? (
      <>
        <FullscreenImage
          src={props.src}
          open={openDialog}
          onClose={() => {
            return setOpenDialog(false)
          }}
          imageProps={props?.imageProps || {}}
        />

        <Box
          data-id='ImageFile'
          onClick={() => {
            if (props.overrideOnClick) {
              return props.overrideOnClick()
            } else {
              setOpenDialog(true)
            }
          }}
          sx={{
            position: 'relative',
            width: 'fit-content',
            cursor: 'pointer',
            '& img': {
              width: '200px',
              height: '200px',
              objectFit: 'cover',
            },
          }}
        >
          <Image
            width={100}
            height={100}
            {...(props?.imageProps || {})}
            src={props.src}
            alt={`preview image`}
          />
        </Box>
      </>
    ) : (
      <PreviewIcon
        sx={{
          mt: '15px',
          width: '200px',
          height: '200px',
        }}
      />
    )
  },
  (prevProps, nextProps) => {
    return prevProps.src === nextProps.src
  },
)

// File Attachment
export type DocFileProps = {
  fileType: File['type']
  fileName: string
  sx?: BoxProps['sx']
}

export function DocFile(props: DocFileProps) {
  const ext = props.fileType.split('/').pop()

  return (
    <Box
      data-id='DocFile'
      sx={{
        width: 100,
        height: 100,
        position: 'relative',
        borderRadius: '6px',
        userSelect: 'none',
        backgroundColor: 'primary.light',
        display: 'grid',
        alignItems: 'center',
        justifyContent: 'center',
        justifyItems: 'center',
        ...(props.sx || {}),
      }}
    >
      <Box
        sx={{
          width: 50,
          height: 50,
          backgroundColor: 'primary.light',
          color: 'primary.dark',
          borderWidth: '2px',
          borderStyle: 'solid',
          fontSize: '12px',
          borderColor: 'primary.dark',
          borderRadius: '100px',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyItems: 'center',
          justifyContent: 'center',
          fontWeight: 600,
        }}
      >
        {ext}
      </Box>

      <Box
        sx={{
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <Text
          text={props.fileName}
          sx={{
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            px: 1,
            color: 'neutral.600',
            fontSize: '13px',
            textAlign: 'center',
          }}
        />
      </Box>
    </Box>
  )
}

// Common
type AddedFilesProps = {
  id: string
  file?: File
  type?: 'image' | 'doc' | 'video'
  src?: string
  name?: string
}

type FileWrapperProps = {
  id: string
  children: any
  onRemove?: (props: { updatedAddedFiles: AddedFilesProps[] }) => any
  addedFiles: AddedFilesProps[]
  disabled?: boolean
}

const FileWrapper = (props: FileWrapperProps) => {
  const handleRemove = () => {
    if (props.onRemove) {
      const updatedAddedFiles: AddedFilesProps[] = props.addedFiles.filter((file) => {
        return file.id !== props.id
      })

      props.onRemove({
        updatedAddedFiles,
      })
    }
  }

  return (
    <Box
      sx={{
        position: 'relative',
        width: 'fit-content',
      }}
    >
      {props.children}

      {!props.disabled && props.onRemove && (
        <RemoveIcon
          onClick={handleRemove}
          sx={{
            position: 'absolute',
            top: '5px',
            right: '5px',
            cursor: 'pointer',
            width: '20px',
            height: '20px',
          }}
        />
      )}
    </Box>
  )
}

const RemoveIcon = createSvgIcon(
  <svg
    data-id='InputFileClearButton'
    width='20'
    height='20'
    viewBox='0 0 20 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    role='button'
  >
    <rect width='20' height='20' rx='10' fill='#111214' />
    <path
      d='M9.99984 9.21441L12.7494 6.46484L13.5348 7.25028L10.7853 9.99984L13.5348 12.7494L12.7494 13.5348L9.99984 10.7853L7.25028 13.5348L6.46484 12.7494L9.21441 9.99984L6.46484 7.25028L7.25028 6.46484L9.99984 9.21441Z'
      fill='white'
    />
  </svg>,
  'RemoveIcon',
)

const PreviewIcon = createSvgIcon(
  <svg
    width='500'
    height='500'
    viewBox='0 0 500 500'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width='500' height='500' fill='#F4F4F4' />
    <path
      fillRule='evenodd'
      clipRule='evenodd'
      d='M173.54 186.679C171.171 187.582 168.579 190.186 167.682 192.567C167 194.374 167 194.374 167 249.994C167 305.613 167 305.613 167.682 307.42C168.603 309.863 171.17 312.41 173.633 313.324C175.454 314 175.454 314 250 314C324.546 314 324.546 314 326.421 313.304C328.893 312.386 331.384 309.899 332.323 307.409C333 305.613 333 305.613 333 249.994C333 194.374 333 194.374 332.323 192.578C331.384 190.089 328.893 187.601 326.421 186.683C324.546 185.987 324.546 185.987 249.907 186.004C175.502 186.021 175.262 186.023 173.54 186.679ZM322.301 234.402V272.202L311.63 262.568C305.761 257.27 300.493 252.695 299.922 252.402C298.285 251.562 295.749 251.434 293.733 252.088C292.118 252.612 291.151 253.478 280.878 263.616C269.77 274.577 269.77 274.577 269.01 273.784C268.592 273.348 259.346 262.425 248.464 249.511C237.582 236.597 228.26 225.613 227.749 225.101C226.326 223.678 224.514 222.991 222.161 222.983C218.907 222.972 217.784 223.762 212.654 229.674C210.248 232.447 201.399 242.648 192.989 252.344L177.699 269.972V233.287V196.602H250H322.301V234.402ZM287.563 210.212C279.12 213.067 275.251 222.345 279.192 230.287C281.924 235.792 288.352 239.115 294.337 238.115C302.893 236.687 308.387 228.428 306.235 220.229C305.616 217.87 304.482 215.909 302.557 213.867C298.81 209.892 292.823 208.433 287.563 210.212Z'
      fill='#B8B8B8'
    />
  </svg>,
  'PreviewIcon',
)
