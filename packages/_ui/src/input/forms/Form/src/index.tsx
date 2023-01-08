import React, { forwardRef, useEffect } from 'react'
import Box from '@mui/material/Box'
// http://localhost:6006/?path=/story/api-tiktok-watermark-remover--test
import { FormProvider, useForm, useFormContext } from 'react-hook-form'

export type FormProps = {
  children: any
  onSubmit: (data: any) => any
  defaultValues?: object
  sx?: object
  resetOnSubmission?: boolean
  onChange?: (props: { values: any; changedValue: string }) => any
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
    }: FormProps,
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

const FormElement = forwardRef(
  ({ children, onSubmit, sx, resetOnSubmission, onChange }: FormProps, ref) => {
    const { handleSubmit, register, reset, watch } = useFormContext()

    const handleSumbit = (props) => {
      resetOnSubmission && reset()
      onSubmit(props)
    }

    useEffect(() => {
      const subscription = watch((value, { name }) => {
        onChange && onChange({ values: value, changedValue: name as string })
      })

      return () => {
        subscription.unsubscribe()
      }
    }, [watch, onChange])

    return (
      <Box component='form' ref={ref} onSubmit={handleSubmit(handleSumbit)} sx={sx}>
        {Array.isArray(children)
          ? children.map((child) => {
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
          : children}
      </Box>
    )
  },
)

export default Form
