'use client'
import React from 'react'
import Button, { type ButtonProps } from '@mui/material/Button'
import { useComponentUiTheme } from '@useweb/ui-theme'

type FileProps = File | File[] | undefined

export type InputFileProps = {
  onFileInput: ({ file }: { file: FileProps }) => any
  label?: string
  sx?: ButtonProps['sx']
  inputProps?: React.HTMLProps<HTMLInputElement>
  buttonProps?: ButtonProps
}

export default function InputFile(defaultProps: InputFileProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<InputFileProps>({
    defaultProps,
    componentName: 'InputFile',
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
      data-id='InputFile'
      component='label'
      variant='contained'
      sx={{
        width: 'fit-content',
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
      {...((props.buttonProps as any) || {})}
      name='InputFile'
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
