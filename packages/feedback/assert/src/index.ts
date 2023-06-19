export type AssertProps<PropsSchema = object> = {
  condition?: any
  props?: PropsSchema
  ignoreProps?: string[]
  requiredProps?: (keyof PropsSchema)[]
}

/**
 * Asserts that the given props are defined.
 *
 * NOTE: This function does validate required types in the schema.
 */
export default function assert<PropsSchema = object>(props: AssertProps<PropsSchema>) {
  const missingProps: string[] = []
  const { ignoreProps = [] } = props

  if (!props.props && !props.condition) {
    throw new Error('props are undefined')
  }

  if (props.props) {
    if (props.requiredProps && props.requiredProps?.length) {
      props.requiredProps.forEach((requiredProp) => {
        const reqProp = String(requiredProp)

        if (props.props?.[reqProp] === undefined) {
          throw new Error(`Missing required prop: ${reqProp}`)
        }
      })
    }

    for (const [key, value] of Object.entries(props.props)) {
      if (value === undefined && !ignoreProps.includes(key)) {
        missingProps.push(key)
      }
    }

    if (missingProps.length) {
      throw new Error(`Missing props: ${missingProps.join(',')}`)
    }
  } else if (!Boolean(props.condition)) {
    throw new Error(`condition failed`)
  }
}

export type AssertReturn = ReturnType<typeof assert>
