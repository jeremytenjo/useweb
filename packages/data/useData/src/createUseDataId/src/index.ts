import assert from '@useweb/assert'

type PartialRequired<T> = { [P in keyof T]: T[P] | undefined }

export type CreateUseDataIdProps<DataSchema> = {
  name: string
  props: PartialRequired<DataSchema>
  // all props are required by default unless specified in optionalProps
  optionalProps?: (keyof DataSchema)[]
  overrideParamsKey?: keyof DataSchema
  customIdFn?: (props: { props: PartialRequired<DataSchema> }) => {
    customId: string | number | undefined
  }
  useFirstDefinedPropertyAsId?: boolean
}

export default function createUseDataId<DataSchema>(
  props: CreateUseDataIdProps<DataSchema>,
): {
  id: string | undefined
} {
  assert<CreateUseDataIdProps<DataSchema>>({ props, requiredProps: ['name'] })

  // if useFirstDefinedPropertyAsId is provided, only one prop is required to generate the id
  if (props.useFirstDefinedPropertyAsId) {
    for (const [key, value] of Object.entries(props.props)) {
      if (value !== undefined) {
        return { id: `${props.name}/${key}/${value}` }
      }
    }

    return { id: undefined }
  }

  // customIdFn is used to generate a custom id based on the props
  if (props.customIdFn) {
    const customId = props.customIdFn({ props: props.props })

    if (customId.customId === undefined) {
      return { id: undefined }
    }

    return { id: `${props.name}/${customId.customId}` }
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

export type CreateUseDataIdReturn = ReturnType<typeof createUseDataId>
