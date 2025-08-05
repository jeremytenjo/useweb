import React, { useEffect } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiRadio from '@mui/material/Radio'
import FormFieldHeader, { type FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'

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
  const defaultValue = formContext?.formState?.defaultValues?.[props.name as string]
  const selectedOption = formContext?.watch(props.name as string)

  useEffect(() => {
    if (defaultValue && !selectedOption) {
      formContext.setValue(props.name as string, defaultValue)
    }
  }, [defaultValue])

  const handleChange = ({ value }) => {
    formContext.setValue(props.name as string, value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })

    props.onChange && props.onChange({ value: value })
  }

  return (
    <Box
      data-id={`RadioGroup_${props.name as string}`}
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
              data-id={`RadioGroup_${props.name as string}_inner`}
              className='RadioGroup_inner'
              data-checked={String(option.value === selectedOption)}
              name={props.name as string}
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
    </Box>
  )
}
