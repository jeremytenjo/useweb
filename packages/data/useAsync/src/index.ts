import { useCallback, useEffect, useState } from 'react'

type ExtendedError<CauseSchema extends object> = Error & {
  cause: CauseSchema
}

export type UseAsyncOnResultProps<ResultSchema> = {
  result: ResultSchema
}

export type UseAsyncOnErrorProps<ExecPayload> = {
  error: Error | string
  fnProps: ExecPayload
  cause: any
}

export type UseAsyncOnLoadingProps = {
  loading: boolean
}

export type UseAsyncProps<ExecPayload = any, ResultSchema = any> = {
  fn: (props: ExecPayload) => Promise<ResultSchema>
  autoExec?: boolean
  defaultData?: ResultSchema
  defaultPayload?: ExecPayload
  additionalPayload?: ExecPayload
  onResult?: (props: UseAsyncOnResultProps<ResultSchema>) => any
  onError?: (props: UseAsyncOnErrorProps<ExecPayload>) => any
  onLoading?: (props: UseAsyncOnLoadingProps) => any
}

export type UseAsyncReturn<
  ExecPayload = any,
  ResultSchema = any,
  ErrorCauseSchema extends object = any,
> = {
  loading: boolean
  error: Error | string | null
  result: ResultSchema
  exec: (payload?: ExecPayload | undefined) => Promise<{
    result: ResultSchema | undefined
    error: ExtendedError<ErrorCauseSchema> | undefined
  } | null>
  publicErrorMessage: string | null
  errorCause: ErrorCauseSchema
}

/**
 * @example
 * const promise = useAsync({
 * fn
 * })
 */
export default function useAsync<
  ExecPayload,
  ResultSchema,
  ErrorCauseSchema extends object = any,
>({
  fn,
  autoExec,
  defaultData,
  defaultPayload,
  additionalPayload,
  onResult,
  onError,
  onLoading,
}: UseAsyncProps<ExecPayload, ResultSchema>): UseAsyncReturn<
  ExecPayload,
  ResultSchema,
  ErrorCauseSchema
> {
  const [result, setResult] = useState<ResultSchema>(defaultData as ResultSchema)
  const [loading, setLoading] = useState(Boolean(autoExec))
  const [error, setError] = useState(null)
  const [errorCause, setErrorCause] = useState<ErrorCauseSchema | null>(null)
  const [publicErrorMessage, setPublicErrorMessage] = useState(null)

  const exec = useCallback(
    async (payload?: any) => {
      if (!autoExec && loading) return null
      setLoading(true)

      const payloadFull: ExecPayload =
        payload || additionalPayload
          ? { ...(payload || {}), ...(additionalPayload || {}) }
          : defaultPayload

      try {
        onLoading && onLoading({ loading: true })
        setResult(defaultData as ResultSchema)
        setError(null)
        setErrorCause(null)
        setPublicErrorMessage(null)
        const res: ResultSchema = await fn(payloadFull)
        setResult(res)
        onResult && onResult({ result: res })
        return { result: res, error: undefined }
      } catch (error) {
        setError(error)
        setErrorCause(error?.cause || null)

        if (error?.cause?.publicErrorMessage) {
          setPublicErrorMessage(error?.cause?.publicErrorMessage)
        }

        onError && onError({ error, fnProps: payloadFull, cause: error?.cause || null })
        return { error, result: undefined }
      } finally {
        setLoading(false)
        onLoading && onLoading({ loading: false })
      }
    },
    [fn],
  )

  useEffect(() => {
    if (autoExec) exec()
  }, [exec, autoExec])

  return { loading, error, result, exec, publicErrorMessage, errorCause }
}
