import React, { useEffect } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
// http://localhost:6006/?path=/story/api-tiktok-watermark-remover--test
import type { UseFormReturn } from 'react-hook-form'
import { FormProvider, useForm, useFormContext, type FieldValues } from 'react-hook-form'

export { useFormContext }

export type FormProps<FormSchema> = {
  children: any
  onSubmit: (props: { formValues: FormSchema }) => any
  defaultValues?: FormSchema
  sx?: BoxProps['sx']
  resetOnSubmission?: boolean
  onChange?: (props: { formValues: FormSchema; changedValue: keyof FormSchema }) => any
  'data-id'?: string
  className?: string
  validate?: (props: { formValues: FormSchema }) =>
    | {
        errorMessage: string
      }
    | undefined
}

/**
 * [Docs](https://react-hook-form.com/api/useform)
 * @example
 * <Form onSubmit={onSubmit}></Form>
 */
export default function Form<FormSchema>(props: FormProps<FormSchema>) {
  const methods = useForm({ defaultValues: props.defaultValues || {} })

  return (
    <FormProvider {...methods}>
      <FormElement<FormSchema>
        onSubmit={props.onSubmit}
        sx={props.sx || {}}
        resetOnSubmission={props?.resetOnSubmission}
        onChange={props?.onChange}
        validate={props?.validate}
      >
        {props.children}
      </FormElement>
    </FormProvider>
  )
}

function FormElement<FormSchema>(props: FormProps<FormSchema>) {
  const { handleSubmit, register, reset, watch, formState, setError } = useFormContext()

  const handleSumbitFn = (formValues) => {
    if (props.validate) {
      const validationRes = props.validate({ formValues })

      if (validationRes.errorMessage) {
        setError('validationError', { message: validationRes.errorMessage })
        return
      }
    }

    props.resetOnSubmission && reset()
    props.onSubmit({ formValues })
  }

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      props.onChange &&
        props.onChange({ formValues: value as any, changedValue: name as any })
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [watch, props.onChange])

  return (
    <Box
      component='form'
      data-id={props['data-id'] || 'Form'}
      onSubmit={handleSubmit(handleSumbitFn)}
      sx={props.sx}
      className={props.className}
    >
      {Array.isArray(props.children)
        ? props.children.map((child) => {
            if (child?.props?.type === 'submit') {
              return React.createElement(child.type, {
                ...{
                  ...(child?.props || {}),
                  key: 'submit-button',
                  disabled: child?.props?.disabled || !formState?.isDirty,
                },
              })
            }

            return child?.props?.name && child?.props?.type !== 'submit'
              ? React.createElement(child.type, {
                  ...{
                    ...child.props,
                    register,
                    key: child.props.name,
                  },
                })
              : child
          })
        : props.children}
    </Box>
  )
}

/**
 * Use to reset values from within a form.
 * eg set default values after a fetch completes
 */
export function ResetForm<FormProps extends FieldValues = FieldValues>(props: {
  resetIfTrue: boolean | string | number | undefined
  formValues: FormProps | undefined
}) {
  const formContext = useFormContext<FormProps>()

  useEffect(() => {
    if (props.resetIfTrue && props.formValues) {
      formContext.reset(props.formValues)
    }
  }, [props.resetIfTrue])

  return null
}

/**
 * Use to use form context in a child field
 */
export function FormContext<FormProps extends FieldValues = FieldValues>(props: {
  field: (props: { formContext: UseFormReturn<FormProps, any> }) => any
}) {
  const formContext = useFormContext<FormProps>()

  return props.field({ formContext })
}
