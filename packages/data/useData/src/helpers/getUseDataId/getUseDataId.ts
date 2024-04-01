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

  // If there are optional props, we need to check if they are defined
  if (props.optionalProps) {
    for (const propKey of props.optionalProps) {
      const propValue = props.props[propKey]

      if (propValue === undefined) {
        return { id: undefined }
      }
    }
  } else {
    // If there are no optional props, we need to check if all props are defined
    if (
      Object.values(props.props).some((prop) => {
        return prop === undefined
      })
    ) {
      return { id: undefined }
    }
  }

  const propsValues = Object.values(props.props).sort()
  const id = `${props.name}/${propsValues.join('/')}`

  return { id }
}

export type GetUseDataIdReturn = ReturnType<typeof getUseDataId>
