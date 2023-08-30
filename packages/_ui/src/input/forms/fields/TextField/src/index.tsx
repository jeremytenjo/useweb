import React, { type ReactElement, useRef, useState, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'

export type TextFieldProps<FormSchema> = {
  name: keyof FormSchema
  placeholder?: string
  sx?: BoxProps['sx']
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  inputProps?:
    | React.HTMLProps<HTMLInputElement>
    | (React.HTMLProps<HTMLTextAreaElement> & {
        'data-id'?: string
      })
  required?: string
  onChange?: (newValue: { value: string | number }) => any
  onInputClear?: () => any
  LeftIcon?: any
  RightIcon?: any
  resetIcon?: any
  clearComponent?: any
  type?: string
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  multiline?: boolean
  forcedErrorMessage?: string
  hideClearComponent?: boolean
  labelRightIcon?: React.ReactNode
}

/**
 * @example
 * <TextField name='recipeQuery' placeholder='Search recipe' />
 */
export default function TextField<FormSchema>(defaultProps: TextFieldProps<FormSchema>) {
  const inputRef = useRef<any>(null)
  const [showToggle, setShowToggle] = useState(false)

  const { props, themeStyleOverrides } = useComponentUiTheme<TextFieldProps<FormSchema>>({
    defaultProps,
    componentName: 'TextField',
  })

  const name = useMemo(() => props.name as string, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
  } = useFormContext()
  const { ref, ...restRegister } = register(name, {
    required: props.required,
    onChange: () => props.onChange && props.onChange({ value: getValues(name) }),
    ...(props.registerProps || {}),
    validate: props.validate,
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
  const value = watch(name)
  const error = errors[name]
  const showError = (error && Boolean(error?.message)) || props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const clearInput = () => {
    setValue(name, '', { shouldValidate: true })
    inputRef.current && inputRef.current.focus()
    props?.onChange && props.onChange({ value: '' })
    props?.onInputClear && props.onInputClear()
  }

  return (
    <Box
      data-id={`textfield_${name}`}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {props.label && (
        <Box
          data-id='TextField_label'
          className='TextField_label'
          sx={{
            mb: props.hint ? '4px' : '10px',
            fontWeight: 500,
            color: 'gray.700',
            display: 'flex',
            gap: '5px',
            ...(props.labelWrapperSx || {}),
          }}
        >
          {props.label}
          {props.labelRightIcon || null}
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

      <Box
        id={props.id}
        data-id={`textfield_${name}_inner`}
        sx={{
          display: 'grid',
          backgroundColor: 'white.main',
          padding: '4px',
          borderRadius: '6px',
          transition: '0.2s',
          py: 1,
          pl: props.LeftIcon ? 0 : 1,
          pr: props.RightIcon ? 0 : 1,
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'gray.300',
          boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
          gridAutoFlow: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gridTemplateColumns: props.LeftIcon
            ? 'fit-content(100%) 1fr fit-content(100%)'
            : props.RightIcon
            ? '1fr fit-content(100%) fit-content(100%)'
            : '1fr fit-content(100%)',
          gap: 1,

          ...(props.innerSx || {}),
        }}
      >
        {/* Left Icon */}
        {props.LeftIcon && (
          <Box
            data-id={`textfield_leftIcon`}
            sx={{
              pl: '9px',
              display: 'grid',
              alignItems: 'center',
              mr: '-5px',
              transform: 'translateY(-0.6px)',

              '& svg': {
                width: '20px',
                height: '20px',
              },
            }}
          >
            {props.LeftIcon}
          </Box>
        )}

        {/* Input */}
        <Box
          data-id={`textfield_Input`}
          component={props.multiline ? 'textarea' : 'input'}
          placeholder={props.placeholder || props.name}
          autoComplete='off'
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
            '&::placeholder': {
              textTransform: 'capitalize',
            },
          }}
          disabled={props.disabled}
          {...(((props.inputProps as any) || {}) as any)}
        />

        {!props.hideClearComponent && !props.disabled ? (
          <Box
            data-id={`textfield_ResetComponent`}
            sx={{
              display: 'grid',
              gridAutoFlow: 'column',
              gap: 1,
              alignItems: 'center',
              alignSelf: props.multiline ? 'start' : 'normal',
            }}
          >
            {props.clearComponent ? (
              <Box
                onClick={clearInput}
                sx={{
                  visibility: !!value ? 'visible' : 'hidden',
                }}
              >
                {props.clearComponent}
              </Box>
            ) : (
              <IconButton
                name={`${name} reset`}
                aria-label={`${name} reset`}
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
                  transform: props.RightIcon ? 'translateY(3px)' : 'none',
                }}
              >
                {props.resetIcon || (
                  <svg
                    width='10'
                    height='10'
                    viewBox='0 0 10 10'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M9.5 0.956786L8.54321 0L4.75 3.79321L0.956786 0L0 0.956786L3.79321 4.75L0 8.54321L0.956786 9.5L4.75 5.70679L8.54321 9.5L9.5 8.54321L5.70679 4.75L9.5 0.956786Z'
                      fill='#667085'
                    />
                  </svg>
                )}
              </IconButton>
            )}
          </Box>
        ) : null}

        {props.type === 'password' && Boolean(value) && (
          <Text
            onClick={() => {
              setShowToggle((s) => !s)
            }}
            data-id={`textfield_showPasswordToggle`}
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

        {/* Right Icon */}
        {props.RightIcon && (
          <Box
            data-id={`textfield_RightIcon`}
            sx={{
              pr: '9px',
              display: 'grid',
              alignItems: 'center',

              '& svg': {
                width: '20px',
                height: '20px',
              },
            }}
          >
            {props.RightIcon}
          </Box>
        )}
      </Box>

      {/* Error Message */}
      {showError && (
        <Text
          text={errorMessage}
          data-id={`textfield_ErrorMessage`}
          sx={{
            color: 'error.main',
            mt: 2,
            fontSize: '13px',
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
