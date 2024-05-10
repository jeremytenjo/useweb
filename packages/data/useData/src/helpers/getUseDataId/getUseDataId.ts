import assert from '@useweb/assert'

import type { PartialRequired } from '../..'

export type GetUseDataIdProps<DataSchema> = {
  name: string
  props: PartialRequired<DataSchema>
  // all props are required by default unless specified in optionalProps
  optionalProps?: (keyof DataSchema)[]
  overrideParamsKey?: keyof DataSchema
}

export default function getUseDataId<DataSchema>(props: GetUseDataIdProps<DataSchema>): {
  id: string | undefined
} {
  assert<GetUseDataIdProps<DataSchema>>({ props, requiredProps: ['name'] })
  let paramsRaw = props.props

  if (props.overrideParamsKey) {
    paramsRaw = props.props[props.overrideParamsKey] as PartialRequired<DataSchema>
  }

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
