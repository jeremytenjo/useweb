import React from 'react'
import Box from '@mui/material/Box'
import { useCustomField } from '@useweb/ui/CustomField'

export type CheckboxGroupProps<FormSchema, DataSchema> = {
  name: keyof FormSchema
  options: {
    label: string
    value: DataSchema
  }[]
}

export default function CheckboxGroup<FormSchema, DataSchema extends string[]>(
  props: CheckboxGroupProps<FormSchema, DataSchema>,
) {
  const field = useCustomField<any, any>({
    name: props.name,
  })

  return <Box data-id='CheckboxGroup'>asdf</Box>
}
