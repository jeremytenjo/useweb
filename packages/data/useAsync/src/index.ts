import { useState, useCallback, useEffect } from 'react'

export type UseAsyncProps<ExecPayload = any, ResultSchema = any> = {
  fn: (props: ExecPayload) => Promise<ResultSchema>
  autoExec?: boolean
  // use when calling awaiting exec() to throw error on fail
  throwErrorOnExecFail?: boolean
  defaultData?: ResultSchema
  defaultPayload?: ExecPayload
  additionalPayload?: ExecPayload
  onResult?: (props: { result: ResultSchema }) => any
  onError?: (props: { error: Error | string; fnProps: ExecPayload }) => any
  onLoading?: (props: { loading: boolean }) => any
}

export type UseAsyncReturn<ExecPayload = any, ResultSchema = any> = {
  loading: boolean
  error: Error | string | null
  result: ResultSchema
  exec: (
    payload?: ExecPayload | undefined,
  ) => Promise<{ result: ResultSchema | undefined; error: Error | undefined } | null>
  publicErrorMessage: string | null
}

/**
 * @example
 * const promise = useAsync({
 * fn
 * })
 */
export default function useAsync<ExecPayload, ResultSchema>({
  fn,
  autoExec,
  throwErrorOnExecFail,
  defaultData,
  defaultPayload,
  additionalPayload,
  onResult,
  onError,
  onLoading,
}: UseAsyncProps<ExecPayload, ResultSchema>): UseAsyncReturn<ExecPayload, ResultSchema> {
  const [result, setResult] = useState<ResultSchema>(defaultData as ResultSchema)
  const [loading, setLoading] = useState(Boolean(autoExec))
  const [error, setError] = useState(null)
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
        setPublicErrorMessage(null)
        const res: ResultSchema = await fn(payloadFull)
        setResult(res)
        onResult && onResult({ result: res })
        return { result: res, error: undefined }
      } catch (error) {
        if (throwErrorOnExecFail) {
          throw error
        }

        setError(error)

        if (error?.cause?.publicErrorMessage) {
          setPublicErrorMessage(error?.cause?.publicErrorMessage)
        }

        onError && onError({ error, fnProps: payloadFull })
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

  return { loading, error, result, exec, publicErrorMessage }
}
