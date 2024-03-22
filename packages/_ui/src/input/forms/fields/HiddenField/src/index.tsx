import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

export type HiddenFieldProps<FormSchema> = {
  name: keyof FormSchema
  value: any
}

/**
 * @example
 * <HiddenField name='recipeQuery' placeholder='Search recipe' />
 */
export default function HiddenField<FormSchema>(props: HiddenFieldProps<FormSchema>) {
  const { setValue } = useFormContext()

  useEffect(() => {
    setValue(props.name as any, props.value, { shouldValidate: true })
  }, [props.value])

  return null
}
