import React from 'react'
import Box from '@useweb/ui/Box'
import { useCustomField } from '@useweb/ui/CustomField'
import { BoxProps } from '@useweb/ui/Box'
import Checkbox from '@useweb/ui/Checkbox'

export type CheckboxGroupProps<FormSchema, DataSchema extends string[]> = {
  name: keyof FormSchema
  options: {
    label: string
    value: DataSchema[0]
  }[]
  onChange?: (props: { value: DataSchema }) => void
  sx?: BoxProps['sx']
}

export default function CheckboxGroup<FormSchema, DataSchema extends string[]>(
  props: CheckboxGroupProps<FormSchema, DataSchema>,
) {
  const field = useCustomField<any, any>({
    name: props.name,
  })

  console.log('field', field)

  return (
    <Box
      data-id='CheckboxGroup'
      sx={{
        ...props.sx,
      }}
    >
      {props.options.map((option) => {
        const isChecked = field.value?.includes?.(option.value)
        const fieldName = `${String(props.name)}_${option.value}`

        console.log(`${fieldName} isChecked`, isChecked)

        return (
          <Checkbox
            key={option.value.toString()}
            name={fieldName}
            controlledValue={isChecked}
            label={option.label}
            onChange={(e) => {
              const currentValues = Array.isArray(field.value) ? field.value : []
              let newValues = currentValues

              if (e.value) {
                newValues = [...currentValues, option.value]
              } else {
                newValues = currentValues.filter((value) => value !== option.value)
              }

              field.setValue({
                value: newValues,
              })

              props?.onChange?.({
                value: newValues as DataSchema,
              })
            }}
          />
        )
      })}
    </Box>
  )
}
