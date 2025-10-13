export type NextjsRouteHandlerProps = {
  req: Request
  func: (props: { req: Request }) => Promise<any>
  onError?: (p: { error: any }) => any
  debug?: boolean
  customResponse?: (p: { funcResult: any; funcProps: { req: Request } }) => Response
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

    if (props.customResponse) {
      const funcProps = await props.req.json()
      return props.customResponse({ funcResult: res, funcProps })
    }

    return Response.json({
      data: res,
      error: null,
    } satisfies NextjsRouteHandlerReturn)
  } catch (error: any) {
    console.log(error)

    if (props?.onError) {
      try {
        await props.onError({ error })
      } catch (error) {
        console.log('Error in onError handler:', error)
      }
    }

    const isErrorInstance = error instanceof Error
    return Response.json({
      data: null,
      error: {
        ...error.cause,
        ...(isErrorInstance ? { message: error?.message } : error?.error),
      },
    } satisfies NextjsRouteHandlerReturn)
  }
}

export type NextjsRouteHandlerReturn = {
  data: any
  error: any
}
