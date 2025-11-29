import React, { type ReactElement, useRef, useState, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'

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
  isRequired?: boolean
  onChange?: (newValue: {
    value: string | number
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  }) => any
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
  labelRightIcon?: React.ReactNode
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  multiline?: boolean
  hideClearComponent?: boolean
  forcedErrorMessage?: string
  rows?: number
  maxLength?: number
  maxLengthLabel?: (props: {
    maxLength: number
    valueLength: number
  }) => ReactElement | string
  noPaddingLeftIcon?: boolean
  noPaddingRightIcon?: boolean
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

  const name = useMemo(() => {
    return props.name as string
  }, [props.name])
  const inputType =
    props.type !== 'password' ? props.type : showToggle ? 'text' : 'password'

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
  } = useFormContext()
  const { ref, ...restRegister } = register(name, {
    required: props.isRequired
      ? `${props.label || String(props.name)} is required`
      : props.required,
    maxLength: props?.maxLength,
    onChange: (e) => {
      return props.onChange && props.onChange({ value: getValues(name), event: e })
    },
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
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
    props?.onChange &&
      props.onChange({
        value: '',
        event: {
          target: { value: '' },
          currentTarget: { value: '' },
        } as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      })
    props?.onInputClear && props.onInputClear()
  }

  return (
    <Box
      data-id={`TextField`}
      data-field-name={`textfield_${name}`}
      sx={{
        display: 'grid',
        width: '100%',
        borderRadius: '6px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <FormFieldHeader
        label={props.label}
        labelRightIcon={props.labelRightIcon}
        labelSx={props.labelWrapperSx}
        hint={props.hint}
        hintSx={props.hintSx}
      />
      <Box
        id={props.id}
        data-id={`textfield_inner`}
        data-field-name={`textfield_${name}_inner`}
        sx={{
          display: 'grid',
          backgroundColor: 'neutral.100',
          padding: '4px',
          borderRadius: '6px',
          transition: '0.2s',
          py: 1,
          pl: props.LeftIcon ? 0 : 1,
          pr: props.RightIcon ? 0 : 1,
          borderWidth: '1px',
          borderStyle: 'solid',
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
              pl: props.noPaddingLeftIcon ? '0px' : '9px',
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
          maxLength={props.maxLength}
          placeholder={props.placeholder || props.label || props.name}
          autoCapitalize='off'
          autoComplete='off'
          {...restRegister}
          ref={(e) => {
            ref(e)
            inputRef.current = e
          }}
          type={inputType}
          sx={{
            ...inputFieldSx,
          }}
          disabled={props.disabled}
          {...(((props.inputProps as any) || {}) as any)}
          rows={props.rows}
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
              <DefaultTextFieldClearComponent
                name={name}
                onClick={clearInput}
                value={value}
                RightIcon={props.RightIcon}
                resetIcon={props.resetIcon}
              />
            )}
          </Box>
        ) : null}

        {inputType === 'password' && Boolean(value) && (
          <Text
            onClick={() => {
              setShowToggle((s) => {
                return !s
              })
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
              pr: props.noPaddingRightIcon ? '0px' : '9px',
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

      {props.maxLength && (
        <Box
          data-id='Textfield_MaxWords'
          sx={{
            width: '100%',
            display: 'grid',
            justifyContent: 'end',
            mt: '5px',
            mb: '-20px',
          }}
        >
          <Text
            text={
              props.maxLengthLabel
                ? props.maxLengthLabel({
                    valueLength: value?.length || 0,
                    maxLength: props.maxLength,
                  })
                : `${
                    value?.length?.toLocaleString() || 0
                  }/${props.maxLength?.toLocaleString()}`
            }
            tag='p'
            sx={{
              fontWeight: '500',
              fontSize: '12px',
            }}
          />
        </Box>
      )}

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          data-id={`textfield_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}

export const inputFieldSx: BoxProps['sx'] = {
  outline: 'none',
  border: 'none',
  fontSize: '14px',
  minWidth: 'fill-available',
  backgroundColor: 'transparent',
  '&::placeholder': {
    textTransform: 'capitalize',
  },
}

export const DefaultTextFieldClearComponent = (props: {
  onClick: () => any
  value: any
  name?: string
  RightIcon?: TextFieldProps<any>['RightIcon']
  resetIcon?: TextFieldProps<any>['resetIcon']
  sx?: BoxProps['sx']
}) => {
  return (
    <IconButton
      data-id='DefaultTextFieldClearComponent'
      name={`${props.name} reset`}
      aria-label={`${props.name} reset`}
      onClick={props.onClick}
      sx={{
        visibility: !!props.value ? 'visible' : 'hidden',
        width: '24px',
        height: '24px',
        border: 'none',
        display: 'grid',
        alignItems: 'center',
        p: '0px',
        alignSelf: 'start',
        transform: props.RightIcon ? 'translateY(3px)' : 'none',
        ...(props.sx || {}),

        '& path': {
          fill: 'var(--form_field_clear_icon_path_fill, #515C6D) !important',
          ...props?.sx?.['& path'],
        },
      }}
    >
      {props.resetIcon || (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='16'
          height='16'
          fill='none'
          viewBox='0 0 16 16'
        >
          <path
            fill='#515C6D'
            fillRule='evenodd'
            d='M.5 8a7.5 7.5 0 1 1 15 0 7.5 7.5 0 0 1-15 0Zm5.78-2.78a.75.75 0 0 0-1.06 1.06L6.94 8 5.22 9.72a.75.75 0 1 0 1.06 1.06L8 9.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L9.06 8l1.72-1.72a.75.75 0 1 0-1.06-1.06L8 6.94 6.28 5.22Z'
            clipRule='evenodd'
          />
        </svg>
      )}
    </IconButton>
  )
}
