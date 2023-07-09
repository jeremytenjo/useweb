import React, { forwardRef, useEffect } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
// http://localhost:6006/?path=/story/api-tiktok-watermark-remover--test
import type { UseFormReturn } from 'react-hook-form'
import { FormProvider, useForm, useFormContext, type FieldValues } from 'react-hook-form'

export { useFormContext }

export type FormProps<FormSchema> = {
  children: any
  onSubmit: (props: { values: FormSchema }) => any
  defaultValues?: FormSchema
  sx?: BoxProps['sx']
  resetOnSubmission?: boolean
  onChange?: (props: { values: FormSchema; changedValue: keyof FormSchema }) => any
  'data-id'?: string
  className?: string
}

/**
 * [Docs](https://react-hook-form.com/api/useform)
 * @example
 * <Form onSubmit={onSubmit}></Form>
 */
const Form = forwardRef(
  (
    {
      children,
      onSubmit,
      defaultValues = {},
      sx = {},
      resetOnSubmission,
      onChange,
    }: FormProps<FormSchema>,
    ref,
  ) => {
    const methods = useForm({ defaultValues })

    return (
      <FormProvider {...methods}>
        <FormElement
          onSubmit={onSubmit}
          ref={ref}
          sx={sx}
          resetOnSubmission={resetOnSubmission}
          onChange={onChange}
        >
          {children}
        </FormElement>
      </FormProvider>
    )
  },
)

const FormElement = forwardRef((props: FormProps<FormSchema>, ref) => {
  const { handleSubmit, register, reset, watch, formState } = useFormContext()

  const handleSumbitFn = (formValues) => {
    props.resetOnSubmission && reset()
    props.onSubmit(formValues)
  }

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      props.onChange && props.onChange({ values: value, changedValue: name as string })
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [watch, props.onChange])

  return (
    <Box
      component='form'
      data-id={props['data-id'] || 'Form'}
      ref={ref}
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
})

export default Form

/**
 * Use to reset values from within a form.
 * eg set default values after a fetch completes
 */
export function ResetForm<FormProps extends FieldValues = FieldValues>(props: {
  resetIfTrue: boolean
  values: FormProps | undefined
}) {
  const formContext = useFormContext<FormProps>()

  useEffect(() => {
    if (props.resetIfTrue && props.values) {
      formContext.reset(props.values)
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
