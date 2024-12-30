import assert from '@useweb/assert'

import type { PartialRequired } from '../..'

export type GetUseDataIdProps<DataSchema> = {
  name: string
  props: PartialRequired<DataSchema>
  // all props are required by default unless specified in optionalProps
  optionalProps?: (keyof DataSchema)[]
  overrideParamsKey?: keyof DataSchema
  customParamsFn?: (props: { props: PartialRequired<DataSchema> }) => {
    customParams: string | number | undefined
  }
}

export default function getUseDataId<DataSchema>(props: GetUseDataIdProps<DataSchema>): {
  id: string | undefined
} {
  assert<GetUseDataIdProps<DataSchema>>({ props, requiredProps: ['name'] })

  // customParamsFn is used to generate a custom id based on the props
  if (props.customParamsFn) {
    const customParams = props.customParamsFn({ props: props.props })

    if (customParams.customParams === undefined) {
      return { id: undefined }
    }

    return { id: `${props.name}/${customParams.customParams}` }
  }

  // if overrideParamsKey is provided, only use the key provided
  let paramsRaw = props.props

  if (props.overrideParamsKey) {
    paramsRaw = props.props[props.overrideParamsKey] as PartialRequired<DataSchema>
  }

  // if optionalProps is provided, check if all optional props are defined
  for (const [key, value] of Object.entries(paramsRaw)) {
    const isKeyValueOptional = props.optionalProps?.includes(key as keyof DataSchema)

    if (!isKeyValueOptional && value === undefined) {
      return { id: undefined }
    }
  }

  const propsValues = Object.values(paramsRaw).sort()
  const params = propsValues.join('/')

  const id = `${props.name}/${params}`

  return { id }
}

export type GetUseDataIdReturn = ReturnType<typeof getUseDataId>
