import { useState, useCallback, useEffect } from 'react'

export type UseAsyncProps = {
  fn: (result: any) => any | ((result: any) => Promise<any>)
  autoExec?: boolean
  defaultData?: object
  defaultPayload?: object
  additionalPayload?: object
  onResult?: (result: any) => void
  onError?: (error: any) => void
  onLoading?: (loading: boolean) => void
}

export type UseAsyncReturn = {
  loading: boolean
  error: any
  result: any
  exec: (payload?: any) => void
}

/**
 * @example
 * const promise = useAsync({
 * fn
 * })
 */
export default function useAsync({
  fn,
  autoExec,
  defaultData,
  defaultPayload,
  additionalPayload,
  onResult,
  onError,
  onLoading,
}: UseAsyncProps): UseAsyncReturn {
  const [result, setResult] = useState(defaultData)
  const [loading, setLoading] = useState(Boolean(autoExec))
  const [error, setError] = useState(null)

  const exec = useCallback(
    async (payload?: any) => {
      if (!autoExec && loading) return null
      setLoading(true)

      const payloadFull =
        payload || additionalPayload
          ? { ...(payload || {}), ...(additionalPayload || {}) }
          : defaultPayload

      try {
        onLoading && onLoading(true)
        setResult(defaultData)
        setError(null)
        const res = await fn(payloadFull)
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
