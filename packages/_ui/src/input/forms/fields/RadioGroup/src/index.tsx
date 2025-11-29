import React, { useEffect, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiRadio from '@mui/material/Radio'
import FormFieldHeader, { type FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'

export type RadioGroupProps<FormSchema, ValueSchema = string> = {
  name: keyof FormSchema
  options: {
    value: ValueSchema
    component: any
  }[]
  onChange?: (newValue: { value: ValueSchema }) => any
  sx?: BoxProps['sx']
  radioWrapperSx?: BoxProps['sx']
  header?: FormFieldHeaderProps
  positionRadioLeft?: boolean
  isRequired?: boolean
  errorSx?: BoxProps['sx']
  hideErrorMessage?: boolean
  forcedErrorMessage?: string
}

/**
 * @example
 * <RadioGroup name='recipeQuery' options={[]} />
 */
export default function RadioGroup<FormSchema, ValueSchema = string>(
  defaultProps: RadioGroupProps<FormSchema, ValueSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    RadioGroupProps<FormSchema, ValueSchema>
  >({
    defaultProps,
    componentName: 'RadioGroup',
  })
  const formContext = useFormContext()
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])
  const defaultValue = formContext?.formState?.defaultValues?.[name]
  const selectedOption = formContext?.watch(name)

  formContext.register(name, {
    required: props.isRequired
      ? `${props.header?.label || String(name)} is required`
      : undefined,
  })

  useEffect(() => {
    if (defaultValue && !selectedOption) {
      formContext.setValue(name as string, defaultValue)
    }
  }, [defaultValue])

  const handleChange = ({ value }) => {
    formContext.setValue(name, value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })

    props.onChange && props.onChange({ value: value })
  }

  const error = formContext?.formState?.errors?.[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
      ? String(error?.message).replace(/"/g, '')
      : JSON.stringify(error?.message).replace(/"/g, '')

  return (
    <Box
      data-id={`RadioGroup_${name}`}
      data-field-value={selectedOption}
      sx={{
        display: 'grid',
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {props.header && <FormFieldHeader {...props.header} />}
      {props.options.map((option) => {
        return (
          <Box
            data-id='Radio'
            key={option.value as any}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              cursor: 'pointer',
              ...(props.radioWrapperSx || {}),

              ...(props.positionRadioLeft && {
                flexDirection: 'row-reverse',
                width: 'fit-content',
                ml: '-11px',
              }),
            }}
            onClick={() => {
              return handleChange({
                value: option.value,
              })
            }}
          >
            {option.component}
            <MuiRadio
              data-id={`RadioGroup_${name}_inner`}
              className='RadioGroup_inner'
              data-checked={String(option.value === selectedOption)}
              name={name}
              checked={option.value === selectedOption}
              onChange={() => {
                return handleChange({
                  value: option.value,
                })
              }}
            />
          </Box>
        )
      })}

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='RadioGroup_ErrorMessage'
          data-id={`RadioGroup_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
