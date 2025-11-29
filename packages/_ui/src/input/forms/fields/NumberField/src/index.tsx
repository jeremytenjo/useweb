import type React from 'react'
import type { ReactElement } from 'react'
import { useRef } from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import type { CustomFieldProps } from '@useweb/ui/CustomField'
import CustomField, { useCustomField } from '@useweb/ui/CustomField'
import { DefaultTextFieldClearComponent, inputFieldSx } from '@useweb/ui/TextField'
import { useComponentUiTheme } from '@useweb/ui-theme'
import { NumericFormat } from 'react-number-format'

export type NumberFieldProps<FormSchema> = {
  name: keyof FormSchema
  placeholder?: string
  sx?: BoxProps['sx']
  isCurrency?: boolean
  inputProps?: React.HTMLProps<HTMLInputElement> & {
    'data-id'?: string
  }
  label?: ReactElement | string
  labelSx?: BoxProps['sx']
  labelRightIcon?: React.ReactNode
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  innerSx?: BoxProps['sx']
  isRequired?: boolean
  required?: string
  validate?: CustomFieldProps<FormSchema, any>['validate']
  LeftIcon?: any
  RightIcon?: any
  resetIcon?: any
  disabled?: boolean
  clearComponent?: any
  hideClearComponent?: boolean

  onChange?: (newValue: { value: string | number }) => any
  onInputClear?: () => any
}

export default function NumberField<FormSchema>(
  defaultProps: NumberFieldProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    NumberFieldProps<FormSchema>
  >({
    defaultProps,
    componentName: 'NumberField',
  })
  const inputRef = useRef<HTMLInputElement>()
  const field = useCustomField<any, any>({
    name: props.name,
  })
  const leftIcon = props.isCurrency ? '$' : props.LeftIcon || null

  const clearInput = () => {
    field.setValue({
      value: '',
    })

    if (inputRef.current) {
      inputRef.current.focus()
    }

    props?.onChange && props.onChange({ value: '' })
    props?.onInputClear && props.onInputClear()
  }

  return (
    <CustomField<any, any>
      data-id='NumberField'
      name={props.name}
      isRequired={props.isRequired}
      validate={props.validate}
      required={props.required}
      header={{
        label: props.label,
        labelSx: props.labelSx,
        labelRightIcon: props.labelRightIcon,
        hint: props.hint,
        hintSx: props.hintSx,
      }}
      registerProps={{
        pattern: { value: /^\d*[.]?\d*$/, message: 'Must be a number.' },
      }}
      sx={{
        ...themeStyleOverrides,
        ...props.sx,

        '& input': {
          ...inputFieldSx,
          ...props?.sx?.['& input'],
        },
      }}
    >
      <Box
        data-id='NumberField_Inner'
        sx={{
          display: 'grid',
          backgroundColor: 'neutral.100',
          padding: '4px',
          borderRadius: '6px',
          transition: '0.2s',
          py: 1,
          pl: leftIcon ? 0 : 1,
          pr: props.RightIcon ? 0 : 1,
          borderWidth: '1px',
          borderStyle: 'solid',
          boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
          gridAutoFlow: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gridTemplateColumns: leftIcon
            ? 'fit-content(100%) 1fr fit-content(100%)'
            : props.RightIcon
              ? '1fr fit-content(100%) fit-content(100%)'
              : '1fr fit-content(100%)',
          gap: 1,

          ...(props.innerSx || {}),
        }}
      >
        {/* Left Icon */}
        {leftIcon && (
          <Box
            data-id={`NumberField_leftIcon`}
            sx={{
              pl: '9px',
              display: 'grid',
              alignItems: 'center',
              mr: '-5px',
              transform: 'translateY(-0.6px)',

              ...(props?.isCurrency && {
                transform: 'translateY(0)',
              }),

              '& svg': {
                width: '20px',
                height: '20px',
              },
            }}
          >
            {leftIcon}
          </Box>
        )}
        {/* Input */}
        <NumericFormat
          {...(props.inputProps as any)}
          value={field.value || ''}
          placeholder={props.placeholder || props.label || props.name}
          getInputRef={(ref: any) => {
            inputRef.current = ref
          }}
          onChange={
            props.onChange
              ? (e) => {
                  const valueRaw = e.target.value
                  const valueNumber = Number(valueRaw.replace(/,/g, ''))

                  return props.onChange({ value: valueNumber })
                }
              : undefined
          }
          thousandSeparator
          onValueChange={(v) => {
            field.setValue({
              value: v.value ? Number(v.value) : '',
            })
          }}
        />
        {!props.hideClearComponent && !props.disabled ? (
          <Box
            data-id={`NumberField_ResetComponent`}
            sx={{
              display: 'grid',
              gridAutoFlow: 'column',
              gap: 1,
              alignItems: 'center',
            }}
          >
            {props.clearComponent ? (
              <Box
                onClick={clearInput}
                sx={{
                  visibility: !!field.value ? 'visible' : 'hidden',
                }}
              >
                {props.clearComponent}
              </Box>
            ) : (
              <DefaultTextFieldClearComponent
                name={props.name as any}
                onClick={clearInput}
                value={field.value}
                RightIcon={props.RightIcon}
                resetIcon={props.resetIcon}
              />
            )}
          </Box>
        ) : null}
        {/* Right Icon */}
        {props.RightIcon && (
          <Box
            data-id={`NumberField_RightIcon`}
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
    </CustomField>
  )
}
