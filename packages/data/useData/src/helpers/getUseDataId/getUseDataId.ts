import assert from '@useweb/assert'

import type { PartialRequired } from '../..'

export type GetUseDataIdProps<DataSchema> = {
  name: string
  props: PartialRequired<DataSchema>
}

export default function getUseDataId<DataSchema>(props: GetUseDataIdProps<DataSchema>): {
  id: string | undefined
} {
  assert<GetUseDataIdProps<DataSchema>>({ props, requiredProps: ['name'] })

  // if all props are undefined, return {id : undefined}
  if (Object.values(props.props).every((prop) => prop === undefined)) {
    return { id: undefined }
  }

  const id = `${props.name}/${Object.values(props.props).join('/')}`

  return { id }
}

export type GetUseDataIdReturn = ReturnType<typeof getUseDataId>
