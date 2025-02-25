import React, { useRef, useEffect } from 'react'

import onSwipeFunction from '../../onSwipe/build/types'

export default function OnSwipe({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onSwipe = (data) => {
    return null
  },
  onSwipeLeft = () => {
    return null
  },
  onSwipeRight = () => {
    return null
  },
  onSwipeUp = () => {
    return null
  },
  onSwipeDown = () => {
    return null
  },
  children,
}) {
  const wrapperRef = useRef(null)

  useEffect(() => {
    const removeListeners = onSwipeFunction(wrapperRef.current, handleSwipe)
    return () => {
      return removeListeners()
    }
  }, [])

  const handleSwipe = ({ dir }) => {
    onSwipe(dir)

    switch (dir) {
      case 'right':
        onSwipeRight()
        break
      case 'left':
        onSwipeLeft()
        break
      case 'up':
        onSwipeUp()
        break
      case 'down':
        onSwipeDown()
        break
    }
  }

  return <div ref={wrapperRef}>{children}</div>
}
