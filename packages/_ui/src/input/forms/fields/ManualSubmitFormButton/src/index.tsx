import type React from 'react'
import { useFormContext } from '@useweb/ui/Form'
import type { ButtonProps } from '@useweb/ui/Button'
import Button from '@useweb/ui/Button'

export type ManualSubmitFormButtonProps<FormSchema> = {
  label: string
  onSubmit: (props: {
    formValues: FormSchema
    formContext: ReturnType<typeof useFormContext<FormSchema>>
  }) => any
  buttonProps?: Partial<ButtonProps>
  children?: React.ReactNode
}

export default function ManualSubmitFormButton<FormSchema>(
  props: ManualSubmitFormButtonProps<FormSchema>,
) {
  const formContext = useFormContext<FormSchema>()

  return (
    <Button
      name={props.label}
      onClick={() => {
        formContext.handleSubmit((formValues) => {
          props.onSubmit({ formValues, formContext })
        })()
      }}
      {...props.buttonProps}
    >
      {props.children || props.label}
    </Button>
  )
}
