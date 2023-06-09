import React, { useMemo, type ReactElement } from 'react'
import { Controller, useFormContext, type ControllerProps } from 'react-hook-form'
import Button, { type ButtonProps } from '@mui/material/Button'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Box from '@useweb/ui/Box'
import Image, { type ImageProps } from '@useweb/ui/Image'
import Text from '@useweb/ui/Text'

type FileProps = File | File[] | undefined

export type FileInputProps = {
  onFileInput?: ({
    file,
  }: {
    file: FileProps
    event?: React.ChangeEvent<HTMLInputElement>
  }) => any
  label?: string
  sx?: ButtonProps['sx']
  required?: string
  rules?: ControllerProps['rules']
  name?: string
  inputProps?: React.HTMLProps<HTMLInputElement>
  buttonProps?: ButtonProps
  isDoc?: boolean
  error?: string | Error
  errorSx?: ButtonProps['sx']
  title?: ReactElement | string
  titleSx?: ButtonProps['sx']
  hint?: ReactElement | string
  hintSx?: ButtonProps['sx']
  formDefaultFile?: any
  previewImageProps?: {
    showImagePreview?: boolean
    wrapperSx?: ButtonProps['sx']
    defaultImagePreview?: string | undefined
    imageProps?: ImageProps
    sx?: ButtonProps['sx']
  }
}

/** Must be wrapped in a `@useweb/ui/Form` component  */
export default function FileInput(props: FileInputProps) {
  if (!props.name) {
    console.error("FileInput: 'name' prop is missing.")
  }

  const formContext = useFormContext()

  const defaultFile = props?.name
    ? formContext?.control?._defaultValues?.[props?.name] ||
      props?.previewImageProps?.defaultImagePreview
    : undefined

  const formDefaultFile = formContext?.control?._defaultValues?.[props.name as string]

  return (
    <Controller
      name={props.name as string}
      control={formContext?.control}
      defaultValue={defaultFile}
      rules={{
        required: props.required,
        ...(props.rules || {}),
      }}
      render={({
        field: { onChange },
        formState: {
          errors: { [props.name as string]: error },
        },
      }) => {
        const errorMessage = error
          ? (error.message as string)
          : !props.error
          ? undefined
          : props.error instanceof Error
          ? String(props.error).replace(/"/g, '')
          : JSON.stringify(props.error).replace(/"/g, '')

        return (
          <FileInputRaw
            {...props}
            onFileInput={(input) => {
              onChange(input.file)
              props.onFileInput && props.onFileInput(input)
            }}
            error={errorMessage}
            formDefaultFile={formDefaultFile}
          />
        )
      }}
    />
  )
}

/**
 *  Does not require to be wrapped in a form
 */
export function FileInputRaw(defaultProps: FileInputProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<FileInputProps>({
    defaultProps,
    componentName: 'FileInput',
  })
  const defaultFile = props?.name
    ? props?.formDefaultFile || props?.previewImageProps?.defaultImagePreview
    : undefined

  const [imagePreview, setImagePreview] = React.useState<string | undefined>(defaultFile)

  const showFilePreview = useMemo(() => {
    return defaultFile || props.name || props?.previewImageProps?.showImagePreview
  }, [props?.previewImageProps?.showImagePreview, defaultFile, props.name])

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: FileProps = props?.inputProps?.multiple
      ? e?.target?.files || ([] as any)
      : e?.target?.files?.[0]

    if (file) {
      props.onFileInput && props.onFileInput({ file, event: e })

      if (showFilePreview) {
        setImagePreview(URL.createObjectURL(file as any))
      }
    }
  }

  const errorMessage = !props.error
    ? undefined
    : props.error instanceof Error
    ? String(props.error).replace(/"/g, '')
    : JSON.stringify(props.error).replace(/"/g, '')

  return (
    <Box
      sx={{
        ...(props.previewImageProps?.wrapperSx || {}),
      }}
    >
      {props.title && (
        <Box
          data-id='fileInput_title'
          className='fileInput_title'
          sx={{
            mb: props.hint ? '4px' : '10px',
            fontWeight: 500,
            color: 'gray.700',
            ...(props.titleSx || {}),
          }}
        >
          {props.title}
        </Box>
      )}

      {props.hint && (
        <Text
          text={props.hint}
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',
            ...(props.hintSx || {}),
          }}
        />
      )}

      <Button
        data-id='FileInput'
        component='label'
        variant='white'
        sx={{
          width: 'fit-content',
          whiteSpace: 'nowrap',
          ...themeStyleOverrides,
          ...(props.sx || {}),
        }}
        {...((props.buttonProps as any) || {})}
        name='FileInput'
      >
        {props.label || 'Input File'}
        <input
          hidden
          type='file'
          onChange={onFileInput}
          onClick={(e: any) => {
            e.target.value = null
          }}
          {...(props.inputProps || {})}
        />
      </Button>

      {showFilePreview && (
        <Box
          data-id='ProductImagePreview'
          sx={{
            position: 'relative',
            width: 'fit-content',
            '& img': {
              mt: '15px',
              width: '200px',
              height: '200px',
              objectFit: 'cover',
              ...((props.previewImageProps?.sx || {}) as any),
            },
            '& svg': {
              mt: '15px',
              width: '200px',
              height: '200px',
              ...((props.previewImageProps?.sx || {}) as any),
            },
            '& .inputFileClearButton': {
              position: 'absolute',
              top: '5px',
              right: '5px',
              cursor: 'pointer',
              width: '20px',
              height: '20px',
            },
          }}
        >
          {!props.isDoc && (
            <ImagePreview
              src={imagePreview}
              imageProps={props.previewImageProps?.imageProps}
              onReset={() => {
                setImagePreview(undefined)
                props.onFileInput && props.onFileInput({ file: undefined })
              }}
            />
          )}
        </Box>
      )}

      {/* Error Message */}
      {errorMessage && (
        <Text
          text={errorMessage}
          data-id={`textfield_ErrorMessage`}
          sx={{
            color: 'error.main',
            mt: 1,
            fontSize: '14px',
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}

type ImagePreviewProps = {
  src: string | undefined
  imageProps?: ImageProps
  onReset?: () => any
}

function ImagePreview(props: ImagePreviewProps) {
  return props.src ? (
    <>
      <Image
        width={100}
        height={100}
        {...(props?.imageProps || {})}
        src={props.src}
        alt={`preview image`}
      />

      {/* Reset Icon */}
      <svg
        width='20'
        height='20'
        viewBox='0 0 20 20'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        className='inputFileClearButton'
        role='button'
        onClick={props.onReset}
      >
        <rect width='20' height='20' rx='10' fill='#111214' />
        <path
          d='M9.99984 9.21441L12.7494 6.46484L13.5348 7.25028L10.7853 9.99984L13.5348 12.7494L12.7494 13.5348L9.99984 10.7853L7.25028 13.5348L6.46484 12.7494L9.21441 9.99984L6.46484 7.25028L7.25028 6.46484L9.99984 9.21441Z'
          fill='white'
        />
      </svg>
    </>
  ) : (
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
    </svg>
  )
}
