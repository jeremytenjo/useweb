import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

export type InvisibleFieldProps<FormSchema> = {
  name: keyof FormSchema
  value: any
}

/**
 * @example
 * <InvisibleField name='recipeQuery' placeholder='Search recipe' />
 */
export default function InvisibleField<FormSchema>(
  props: InvisibleFieldProps<FormSchema>,
) {
  const { setValue } = useFormContext()

  useEffect(() => {
    setValue(props.name as any, props.value, { shouldValidate: true })
  }, [props.value])

  return null
}
