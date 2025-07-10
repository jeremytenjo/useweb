import React from 'react'
import Box, { BoxProps } from '@useweb/ui/Box'
import Checkbox from '@useweb/ui/Checkbox'
import CustomField, { CustomFieldProps } from '@useweb/ui/CustomField'
import { useCustomField } from '@useweb/ui/CustomField'

export type CheckboxGroupProps<FormSchema, DataSchema extends string[]> = {
  name: keyof FormSchema
  options: {
    label: string
    value: DataSchema[0]
  }[]
  onChange?: (props: { value: DataSchema }) => void
  header?: CustomFieldProps<FormSchema, any>['header']
  sx?: BoxProps['sx']
  innerSx?: BoxProps['sx']
}

export default function CheckboxGroup<FormSchema, DataSchema extends string[]>(
  props: CheckboxGroupProps<FormSchema, DataSchema>,
) {
  const field = useCustomField<any, any>({
    name: props.name,
  })

  console.log('field', field)

  return (
    <CustomField<FormSchema, any>
      data-id='CheckboxGroup'
      name={props.name}
      header={props.header}
      sx={{
        ...props.sx,
      }}
    >
      <Box
        data-id='CheckboxGroupCheckboxes'
        sx={{
          ...props.innerSx,
        }}
      >
        {props.options.map((option) => {
          const fieldName = `${String(props.name)}_${option.value}`
          const isChecked = field?.value?.includes(option.value)

          console.log(`CheckboxGroup: fieldName: ${fieldName}, isChecked: ${isChecked}`)

          return (
            <Checkbox
              key={option.value.toString()}
              name={fieldName}
              label={option.label}
              controlledValue={isChecked}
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
    </CustomField>
  )
}
