import React from 'react'
import Box from '@mui/material/Box'
import { useCustomField } from '@useweb/ui/CustomField'
import { BoxProps } from '@useweb/ui/Box'
import Checkbox from '@useweb/ui/Checkbox'

export type CheckboxGroupProps<FormSchema, DataSchema> = {
  name: keyof FormSchema
  options: {
    label: string
    value: DataSchema
  }[]
  sx?: BoxProps['sx']
}

export default function CheckboxGroup<FormSchema, DataSchema extends string[]>(
  props: CheckboxGroupProps<FormSchema, DataSchema>,
) {
  const field = useCustomField<any, any>({
    name: props.name,
  })

  return (
    <Box
      data-id='CheckboxGroup'
      sx={{
        ...props.sx,
      }}
    >
      {props.options.map((option) => {
        console.log('option', option)

        return (
          <Checkbox
            key={option.value.toString()}
            name={`${String(props.name)}_${option.value}`}
            label={option.label}
            onChange={(e) => {
              // value is an array of selected values
              const currentValues = field.value || []

              console.log(currentValues)

              field.setValue(currentValues)
            }}
          />
        )
      })}
    </Box>
  )
}
