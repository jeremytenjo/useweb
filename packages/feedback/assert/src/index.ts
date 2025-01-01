export type AssertProps<PropsSchema = object> = {
  condition?: any
  props?: PropsSchema
  requiredProps?: (keyof PropsSchema)[]
  partialRequiredProps?: (keyof PropsSchema)[]
}

/**
 * Asserts that the given props are defined.
 *
 * NOTE: This function does validate required types in the schema.
 */
export default function assert<PropsSchema = object>(props: AssertProps<PropsSchema>) {
  const missingProps: string[] = []
  const throwExtra = {
    cause: {
      props,
      missingProps,
    },
  }

  // Require at least one of the partialRequiredProps
  if (props.partialRequiredProps) {
    props.partialRequiredProps.forEach((requiredProp) => {
      const reqProp = String(requiredProp)

      if (props.props?.[reqProp] === undefined) {
        missingProps.push(reqProp)
      }
    })

    if (missingProps.length === props.partialRequiredProps.length) {
      throw new Error(
        `Missing at least one of these props ${props.partialRequiredProps.join(
          ', ',
        )} - Received ${Object.keys(props.partialRequiredProps).join(', ')}`,
        throwExtra,
      )
    }

    return
  }

  if (!props.props && !props.condition) {
    throw new Error('props are undefined', throwExtra)
  }

  if (props.props) {
    if (props.requiredProps && props.requiredProps?.length) {
      props.requiredProps.forEach((requiredProp) => {
        const reqProp = String(requiredProp)

        if (props.props?.[reqProp] === undefined) {
          throw new Error(`Missing required prop: ${reqProp}`, throwExtra)
        }
      })
    }

    if (missingProps.length) {
      throw new Error(`Missing props: ${missingProps.join(',')}`, throwExtra)
    }
  } else if (!Boolean(props.condition)) {
    throw new Error(`condition failed`, throwExtra)
  }
}

export type AssertReturn = ReturnType<typeof assert>
