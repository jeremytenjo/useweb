export type NextjsRouteHandlerProps = {
  req: Request
  func: (props: { req: Request }) => Promise<any>
}

/**
 * Handles Next.js API route requests and provides standardized error handling
 *
 * @returns Response object with either successful result or error details
 *
 */
export default async function nextjsRouteHandler(props: NextjsRouteHandlerProps) {
  try {
    const res = await props.func({ req: props.req })

    return Response.json(res)
  } catch (error: any) {
    return Response.json({
      error: {
        ...error.cause,
        ...error?.error,
      },
    })
  }
}

export type NextjsRouteHandlerReturn = ReturnType<typeof nextjsRouteHandler>
