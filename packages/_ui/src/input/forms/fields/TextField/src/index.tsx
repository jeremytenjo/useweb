import React, { type ReactElement, useRef, useState } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'

import Text from '../../../../../dataDisplay/Text/src'

export type TextFieldProps = {
  name: string
  placeholder?: string
  sx?: BoxProps['sx']
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  inputProps?: React.HTMLProps<HTMLInputElement> | React.HTMLProps<HTMLTextAreaElement>
  required?: string
  onChange?: (newValue: { value: string | number }) => any
  onInputClear?: () => any
  LeftIcon?: any
  resetIcon?: any
  clearComponent?: any
  type?: string
  registerProps?: RegisterOptions
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  multine?: boolean
  forcedErrorMessage?: string
  hideClearComponent?: boolean
}

/**
 * @example
 * <TextField name='recipeQuery' placeholder='Search recipe' />
 */
export default function TextField(defaultProps: TextFieldProps) {
  const inputRef = useRef<any>(null)
  const [showToggle, setShowToggle] = useState(false)

  const { props, themeStyleOverrides } = useComponentUiTheme<TextFieldProps>({
    defaultProps,
    componentName: 'TextField',
  })

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
  } = useFormContext()
  const { ref, ...restRegister } = register(props.name, {
    required: props.required,
    onChange: () => props.onChange && props.onChange({ value: getValues(props.name) }),
    ...(props.registerProps || {}),
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
          ...(props.type === 'number'
            ? {
                value: /^\d*[.]?\d*$/,
                message: 'Must be a number.',
              }
            : {}),
        }
      : {}),
  })
  const value = watch(props.name)
  const error = errors[props.name]
  const showError = (error && Boolean(error?.message)) || props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const clearInput = () => {
    setValue(props.name, '', { shouldValidate: true })
    inputRef.current && inputRef.current.focus()
    props?.onChange && props.onChange({ value: '' })
    props?.onInputClear && props.onInputClear()
  }

  return (
    <Box
      data-id={`textfield_${props.name}`}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '9px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {props.label && (
        <Box
          data-id='useweb_TextField_label'
          className='useweb_TextField_label'
          sx={{ mb: '10px', ...(props.labelWrapperSx || {}) }}
        >
          {props.label}
        </Box>
      )}
      <Box
        id={props.id}
        sx={{
          display: 'grid',
          backgroundColor: 'white.main',
          padding: '4px',
          borderRadius: '9px',
          transition: '0.2s',
          py: 1,
          borderWidth: '2px',
          borderStyle: 'solid',
          borderColor: 'gray.light',
          gridAutoFlow: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gridTemplateColumns: props.LeftIcon
            ? 'fit-content(100%) 1fr fit-content(100%)'
            : '1fr fit-content(100%)',
          gap: 1,
          '&:focus': {
            borderColor: 'primary.main',
          },
          ...(props.innerSx || {}),
        }}
      >
        {props.LeftIcon && (
          <Box
            sx={{
              pl: '9px',
              display: 'grid',
              alignItems: 'center',
              '& svg': {
                width: '20px',
                height: '20px',
              },
            }}
          >
            {props.LeftIcon}
          </Box>
        )}

        <Box
          component={props.multine ? 'textarea' : 'input'}
          placeholder={props.placeholder || props.name}
          {...restRegister}
          ref={(e) => {
            ref(e)
            inputRef.current = e
          }}
          type={props.type !== 'password' ? props.type : showToggle ? 'text' : 'password'}
          sx={{
            outline: 'none',
            border: 'none',
            fontSize: '14px',
            minWidth: 'fill-available',
            backgroundColor: 'transparent',
          }}
          {...(((props.inputProps as any) || {}) as any)}
        />

        {!props.hideClearComponent ? (
          <>
            <Box
              onClick={clearInput}
              sx={{
                visibility: !!value ? 'visible' : 'hidden',
              }}
            >
              {props.clearComponent}
            </Box>

            <IconButton
              name={`${props.name} reset`}
              aria-label={`${props.name} reset`}
              onClick={clearInput}
              sx={{
                visibility: !!value ? 'visible' : 'hidden',
                width: '24px',
                height: '24px',
                border: 'none',
                display: 'grid',
                alignItems: 'center',
                p: '0px',
                alignSelf: 'start',
              }}
            >
              {props.resetIcon || (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                >
                  <path d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'></path>
                  <path d='M0 0h24v24H0z' fill='none'></path>
                </svg>
              )}
            </IconButton>
          </>
        ) : null}

        {props.type === 'password' && Boolean(value) && (
          <Text
            onClick={() => {
              setShowToggle((s) => !s)
            }}
            text={showToggle ? 'Hide' : 'Show'}
            className='textfield_toggle_button'
            sx={{
              fontWeight: '500',
              cursor: 'pointer',
              userSelect: 'none',
              width: '41px',
            }}
          />
        )}
      </Box>

      {showError && (
        <Text
          text={errorMessage}
          sx={{
            color: 'error.main',
            mt: 2,
            fontSize: '14px',
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
