import React, { useMemo } from 'react'
import MuiSwitch, { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch'
import { useFormContext } from 'react-hook-form'
import { type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import FormFieldError from '@useweb/ui/FormFieldError'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'

export type SwitchProps<FormSchema> = {
  name: keyof FormSchema
  label?: string
  sx?: MuiSwitchProps['sx']
  onChange?: (newValue: { value: boolean }) => any
  muiSwitchProps?: MuiSwitchProps
  disabled?: boolean
  errorSx?: BoxProps['sx']
  validate?: RegisterOptions['validate']
  forcedErrorMessage?: string
  required?: string
  isRequired?: boolean
  registerProps?: RegisterOptions
  labelRightIcon?: React.ReactNode
  labelWrapperSx?: BoxProps['sx']
  hint?: string
  hintSx?: BoxProps['sx']
  labelComponent?: React.ReactNode
  spinnerColor?: string
  loading?: boolean
}

export default function Switch<FormSchema>(defaultProps: SwitchProps<FormSchema>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<SwitchProps<FormSchema>>({
    defaultProps,
    componentName: 'Switch',
  })
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()
  const { ref, ...restRegister } = register(name, {
    required: props.isRequired ? `${props.label} is required` : props.required,
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const value = watch(name)
  const checked = Boolean(value)
  const error = errors[name]
  const showError = (error && Boolean(error?.message)) || props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const handleChange = (p: { newValue: boolean }) => {
    setValue(name, Boolean(p.newValue))
  }

  return (
    <Box
      data-id='Switch'
      data-on={String(Boolean(value))}
      sx={{
        width: '100%',
        ...themeStyleOverrides,
        ...props.sx,
      }}
    >
      <Box
        data-id='Switch_Body'
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          gap: 2,
        }}
      >
        {/* Label */}
        {props.labelComponent || (
          <FormFieldHeader
            label={props.label}
            labelRightIcon={props.labelRightIcon}
            labelSx={props.labelWrapperSx}
            hint={props.hint}
            hintSx={props.hintSx}
          />
        )}

        {/* Loading */}
        {props.loading ? (
          <SwitchSpinner color={props.spinnerColor} />
        ) : (
          // Switch
          <MuiSwitch
            name={name}
            ref={ref}
            id={name}
            checked={checked}
            onChange={(_, newValue) => {
              handleChange({ newValue: Boolean(newValue) })
            }}
            onClick={() => {
              const newValue = !checked
              props.onChange && props.onChange({ value: newValue })
            }}
            disabled={props.disabled}
            {...restRegister}
            {...props.muiSwitchProps}
            inputProps={{
              'aria-label': 'controlled',
              ...(props?.muiSwitchProps?.inputProps || {}),
            }}
          />
        )}
      </Box>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          data-id={`Switch_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}

// https://stephanwagner.me/only-css-loading-spinner
export const SwitchSpinner = (props: { color: string; sx?: BoxProps['sx'] }) => {
  return (
    <Box
      data-id='SwitchSpinner'
      sx={{
        position: 'relative',
        width: '15px',
        height: '15px',
        ...props.sx,
      }}
    >
      <Box
        data-id='SwitchSpinnerSpinner'
        sx={{
          '@keyframes spinner': {
            to: { transform: 'rotate(360deg)' },
          },
          '&:before': {
            content: "''",
            boxSizing: 'border-box',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '15px',
            height: '15px',
            m: 'auto',
            borderRadius: '50%',
            borderTop: `2.5px solid ${props.color || 'black'}`,
            borderRight: '2.5px solid transparent',
            animation: 'spinner .6s linear infinite',
          },
        }}
      />
    </Box>
  )
}
