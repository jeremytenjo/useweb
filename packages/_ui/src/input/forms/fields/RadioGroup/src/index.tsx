import React, { useEffect, useState } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiRadio from '@mui/material/Radio'

export type RadioGroupProps<FormSchema> = {
  name: keyof FormSchema
  options: {
    value: string
    component: any
  }[]
  onChange?: (newValue: { value: boolean }) => any
  sx?: BoxProps['sx']
  radioWrapperSx?: BoxProps['sx']
}

/**
 * @example
 * <RadioGroup name='recipeQuery' options={[]} />
 */
export default function RadioGroup<FormSchema>(
  defaultProps: RadioGroupProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<RadioGroupProps<FormSchema>>(
    {
      defaultProps,
      componentName: 'RadioGroup',
    },
  )
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined)
  const formContext = useFormContext()
  const defaultValue = formContext?.formState?.defaultValues?.[props.name as string]

  useEffect(() => {
    if (!selectedOption && !defaultValue) {
      const firstValue = props.options?.[0]?.value || ''

      setSelectedOption(firstValue)
      formContext.setValue(props.name as string, firstValue)
    }
  }, [])

  useEffect(() => {
    if (defaultValue && !selectedOption) {
      setSelectedOption(defaultValue)
    }
  }, [defaultValue])

  const handleChange = ({ value }) => {
    setSelectedOption(value)
    formContext.setValue(props.name as string, value)
    props.onChange && props.onChange({ value: value })
  }

  return (
    <Box
      data-id={`RadioGroup_${props.name as string}`}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {/* RadioGroup */}
      <Box data-id='Group'>
        {props.options.map((option) => {
          return (
            <Box
              data-id='Radio'
              key={option.value}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                ...(props.radioWrapperSx || {}),
              }}
              onClick={() =>
                handleChange({
                  value: option.value,
                })
              }
            >
              {option.component}
              <MuiRadio
                data-id={`RadioGroup_${name}_inner`}
                className='RadioGroup_inner'
                name={props.name as string}
                checked={option.value === selectedOption}
                onChange={() =>
                  handleChange({
                    value: option.value,
                  })
                }
              />
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}
