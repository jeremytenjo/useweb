import { useEffect, useRef } from 'react'

export default ({
  seconds,
  callback = () => {
    return null
  },
  reseter,
}) => {
  const timeoutRef = useRef(null)

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      callback()
    }, seconds)

    return () => {
      return clear()
    }
  }, [reseter])

  const clear = () => {
    return clearTimeout(timeoutRef.current)
  }

  return { clear }
}
