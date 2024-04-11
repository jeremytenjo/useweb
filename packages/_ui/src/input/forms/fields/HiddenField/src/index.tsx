import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

export type HiddenFieldProps<FormSchema, Name extends keyof FormSchema> = {
  name: Name
  value: Name extends any ? any : FormSchema[Name] | undefined
}

/**
 * @example
 * <HiddenField name='recipeQuery' placeholder='Search recipe' />
 */
export default function HiddenField<FormSchema, Name extends keyof FormSchema>(
  props: HiddenFieldProps<FormSchema, Name>,
) {
  const { setValue } = useFormContext()

  useEffect(() => {
    setValue(props.name as any, props.value, { shouldValidate: true })
  }, [props.value])

  return null
}
