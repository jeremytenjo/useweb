export type NextjsRouteHandlerProps = {
  req: Request
  func: (props: { req: Request }) => Promise<any>
  debug?: boolean
}

/**
 * Handles Next.js API route requests and provides standardized error handling
 *
 * @returns Response object with either successful result or error details
 *
 */
export default async function nextjsRouteHandler(props: NextjsRouteHandlerProps) {
  if (props.debug) {
    console.log('NextjsRouteHandler received request:', props.req)
  }

  try {
    const res = await props.func({ req: props.req })

    if (props.debug) {
      console.log('NextjsRouteHandler response:', res)
    }

    return Response.json(res)
  } catch (error: any) {
    if (props.debug) {
      console.error('NextjsRouteHandler error:', error)
    }

    const isErrorInstance = error instanceof Error

    return Response.json({
      error: {
        ...error.cause,
        ...(isErrorInstance ? { message: error?.message } : error?.error),
      },
    })
  }
}

export type NextjsRouteHandlerReturn = ReturnType<typeof nextjsRouteHandler>
