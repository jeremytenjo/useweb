import React, { forwardRef, useEffect, ForwardedRef } from 'react'
import Box from '@mui/material/Box'
// http://localhost:6006/?path=/story/api-tiktok-watermark-remover--test
import { FormProvider, useForm, useFormContext } from 'react-hook-form'

export type FormProps<FormValues = any> = {
  children: any
  onSubmit: (data: FormValues) => any
  defaultValues?: object
  sx?: object
  resetOnSubmission?: boolean
  onChange?: (props: { values: any; changedValue: string }) => any
  'data-id'?: string
}

/**
 * [Docs](https://react-hook-form.com/api/useform)
 * @example
 * <Form onSubmit={onSubmit}></Form>
 */
function Form<FormValues>(props: FormProps<FormValues>, ref: ForwardedRef<HTMLElement>) {
  const methods = useForm({ defaultValues: props.defaultValues || {} })

  return (
    <FormProvider {...methods}>
      <FormElement
        ref={ref}
        onSubmit={props.onSubmit}
        sx={props.sx || {}}
        resetOnSubmission={props.resetOnSubmission}
        onChange={props.onChange && props.onChange}
      >
        {props.children}
      </FormElement>
    </FormProvider>
  )
}

const FormElement = forwardRef((props: FormProps, ref) => {
  const { handleSubmit, register, reset, watch } = useFormContext()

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
    >
      {Array.isArray(props.children)
        ? props.children.map((child) => {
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

export default forwardRef(Form)
