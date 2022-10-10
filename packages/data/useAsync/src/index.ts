import { useState, useCallback, useEffect } from 'react'

export type UseAsyncProps<ResultSchema = any, ExecPayload = any> = {
  fn: (
    props: ExecPayload | undefined,
  ) => any | ((props: ExecPayload | undefined) => Promise<any>)
  autoExec?: boolean
  defaultData?: ResultSchema
  defaultPayload?: ExecPayload
  additionalPayload?: ExecPayload
  onResult?: (result: ResultSchema) => any
  onError?: (error: any) => any
  onLoading?: (loading: boolean) => any
}

export type UseAsyncReturn<ResultSchema = any, ExecPayload = any> = {
  loading: boolean
  error: any
  result: ResultSchema
  exec: (payload?: ExecPayload | undefined) => void
}

/**
 * @example
 * const promise = useAsync({
 * fn
 * })
 */
export default function useAsync<ResultSchema, ExecPayload>({
  fn,
  autoExec,
  defaultData,
  defaultPayload,
  additionalPayload,
  onResult,
  onError,
  onLoading,
}: UseAsyncProps<ResultSchema, ExecPayload>): UseAsyncReturn<ResultSchema, ExecPayload> {
  const [result, setResult] = useState<ResultSchema>(defaultData as ResultSchema)
  const [loading, setLoading] = useState(Boolean(autoExec))
  const [error, setError] = useState(null)

  const exec = useCallback(
    async (payload?: any) => {
      if (!autoExec && loading) return null
      setLoading(true)

      const payloadFull: ExecPayload =
        payload || additionalPayload
          ? { ...(payload || {}), ...(additionalPayload || {}) }
          : defaultPayload

      try {
        onLoading && onLoading(true)
        setResult(defaultData as ResultSchema)
        setError(null)
        const res: ResultSchema = await fn(payloadFull)
        setResult(res)
        onResult && onResult(res)
        return res
      } catch (error) {
        setError(error)
        onError && onError(error)
      } finally {
        setLoading(false)
        onLoading && onLoading(false)
      }
    },
    [fn],
  )

  useEffect(() => {
    if (autoExec) exec()
  }, [exec, autoExec])

  return { loading, error, result, exec }
}
