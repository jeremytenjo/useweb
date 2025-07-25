import React, { type ReactElement } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import Pill, { PillProps } from '@useweb/ui/Pill'

export type SelectPillProps<FormSchema, OptionValueSchema = string> = {
  name: keyof FormSchema
  options: { label: string; value: OptionValueSchema; disabled?: boolean }[]
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  isRequired?: boolean
  onChange?: (newValue: { value: OptionValueSchema }) => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  labelRightIcon?: React.ReactNode
  pillSx?: PillProps['sx']
}

/**
 * @example
 * <SelectPill name='pill' options={[]} />
 */
export default function SelectPill<FormSchema, OptionValueSchema>(
  defaultProps: SelectPillProps<FormSchema, OptionValueSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    SelectPillProps<FormSchema, OptionValueSchema>
  >({
    defaultProps,
    componentName: 'SelectPill',
  })
  const name = React.useMemo(() => {
    return props.name as string
  }, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
  } = useFormContext()

  register(name, {
    required: props.isRequired ? `${props.label} is required` : props.required,
    onChange: () => {
      return props.onChange && props.onChange({ value: getValues(name) })
    },
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const value = watch(name) || props?.options?.[0]?.value
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const onSelectChange = (p: { value: OptionValueSchema }) => {
    setValue(name, p.value)

    if (props.onChange) {
      props.onChange({ value: p.value })
    }
  }

  return (
    <Box
      data-id={`SelectPill`}
      sx={{
        display: 'grid',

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

      {/* SelectPillList */}
      <Box
        id={props.id}
        data-id={`SelectPill_SelectPillList`}
        component='ul'
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))',
          gap: 1,
          listStyle: 'none',
          p: 0,
          m: 0,
          width: '100%',

          '& li': {
            width: '100%',
            p: 0,
            m: 0,
          },
        }}
      >
        {props.options?.map((option) => {
          return (
            <Box key={option.value as any} component='li'>
              <Pill
                label={option.label}
                disabled={props.disabled || option.disabled}
                selected={option.value === value}
                onClick={() => {
                  return onSelectChange({ value: option.value as OptionValueSchema })
                }}
                sx={{
                  width: '100%',
                  textAlign: 'center',
                  ...(props.pillSx || {}),
                }}
              />
            </Box>
          )
        })}
      </Box>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='SelectPill_ErrorMessage'
          data-id={`SelectPill_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
