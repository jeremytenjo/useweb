import React from 'react'
import Button, { type ButtonProps } from '@mui/material/Button'
import { useComponentUiTheme } from '@useweb/ui-theme'

type FileProps = File | File[] | undefined

export type FileInputProps = {
  onFileInput: ({ file }: { file: FileProps }) => any
  label?: string
  sx?: ButtonProps['sx']
  inputProps?: React.HTMLProps<HTMLInputElement>
  buttonProps?: ButtonProps
}

export default function FileInput(defaultProps: FileInputProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<FileInputProps>({
    defaultProps,
    componentName: 'FileInput',
  })

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: FileProps = props?.inputProps?.multiple
      ? e?.target?.files || ([] as any)
      : e?.target?.files?.[0]

    if (file) {
      props.onFileInput({ file })
    }
  }

  return (
    <Button
      data-id='FileInput'
      component='label'
      variant='contained'
      sx={{
        width: 'fit-content',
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
  )
}
