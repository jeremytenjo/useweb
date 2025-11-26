import React, { useEffect } from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Form, { useFormContext } from '@useweb/ui/Form'
import { usePathname, useSearchParams } from 'next/navigation'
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
  const pathname = usePathname() || ''
  const searchParams = useSearchParams()

  const queryString = searchParams?.toString() || ''

  useEffect(() => {
    if (props.onRouteChange && pathname) {
      const url = queryString ? `${pathname}?${queryString}` : pathname
      props.onRouteChange({ url })
    }
  }, [pathname, queryString, props.onRouteChange])

  return (
    <Form
      sx={{
        width: '100%',
        '--RouterLinkedSelect-backgroundColor': 'white',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
      defaultValues={{
        select: props.defaultValue(),
      }}
    >
      <Fields {...props} />
    </Form>
  )
}

const Fields = (props: RouterLinkedSelectProps) => {
  const formContext = useFormContext()
  const selectFieldName = 'select'

  useEffect(() => {
    console.log('props.controlledValue', props.controlledValue)

    if (props.controlledValue) {
      console.log('update', selectFieldName, props.controlledValue)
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
        width: ['100%', , '220px'],

        '&.MuiInputBase-root': {
          backgroundColor: 'var(--RouterLinkedSelect-backgroundColor)',
        },
      }}
    />
  )
}
