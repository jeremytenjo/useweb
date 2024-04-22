import assert from '@useweb/assert'

import type { PartialRequired } from '../..'

export type GetUseDataIdProps<DataSchema> = {
  name: string
  props: PartialRequired<DataSchema>
  // all props are required by default unless specified in optionalProps
  optionalProps?: (keyof DataSchema)[]
}

export default function getUseDataId<DataSchema>(props: GetUseDataIdProps<DataSchema>): {
  id: string | undefined
} {
  assert<GetUseDataIdProps<DataSchema>>({ props, requiredProps: ['name'] })

  for (const [key, value] of Object.entries(props.props)) {
    const isKeyValueOptional = props.optionalProps?.includes(key as keyof DataSchema)

    if (!isKeyValueOptional && value === undefined) {
      return { id: undefined }
    }
  }

  const propsValues = Object.values(props.props).sort()
  const params = propsValues.join('/')

  const id = `${props.name}/${params}`

  return { id }
}

export type GetUseDataIdReturn = ReturnType<typeof getUseDataId>
