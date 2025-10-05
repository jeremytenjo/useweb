import React, { useEffect } from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Form, { useFormContext } from '@useweb/ui/Form'
import { usePathname } from 'next/navigation'
import Select from '@useweb/ui/Select'

export type RouterLinkedSelectProps = {
  label: string
  options: { label: string; value: string }[]
  controlledValue?: string | number
  defaultValue: () => string
  onChange: (props: { value: any }) => any
  onRouteChange?: (props: { url: string }) => any
  sx?: BoxProps['sx']
}

/**
 * @example
 * <RouterLinkedSelect />
 */
export default function RouterLinkedSelect(defaultProps: RouterLinkedSelectProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<RouterLinkedSelectProps>({
    defaultProps,
    componentName: 'RouterLinkedSelect',
  })
  const pathname = usePathname()

  useEffect(() => {
    if (props.onRouteChange && pathname) {
      props.onRouteChange({ url: pathname })
    }
  }, [pathname, props.onRouteChange])

  return (
    <>
      <Box
        sx={{
          mb: '20px',
          height: '47px',
          ...themeStyleOverrides,
          ...((props.sx as any) || {}),
        }}
      />

      <Form
        onSubmit={() => {
          return null
        }}
        sx={{
          width: '100%',
          ...(props.sx || {}),
        }}
        defaultValues={{
          select: props.defaultValue(),
        }}
      >
        <Fields {...props} />
      </Form>
    </>
  )
}

const Fields = (props: RouterLinkedSelectProps) => {
  const formContext = useFormContext()
  const selectFieldName = 'select'

  useEffect(() => {
    if (props.controlledValue) {
      formContext.setValue(selectFieldName, props.controlledValue)
    }
  }, [props.controlledValue])

  return (
    <Select
      name={selectFieldName}
      onChange={props.onChange}
      placeholder={props.label}
      options={props.options}
      sx={{
        ...selectCommonStyles,
      }}
    />
  )
}

const selectCommonStyles = {
  width: ['100%', , '220px'],
  '&.MuiInputBase-root': {
    backgroundColor: 'neutral.600',
  },
}
