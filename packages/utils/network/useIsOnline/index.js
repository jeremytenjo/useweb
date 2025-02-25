import React, { createContext, useContext, useEffect, useState } from 'react'

import { Window } from '../../browser'

export const IsOnlineContext = createContext(null)

const getOnlineStatus = () => {
  return typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
    ? navigator.onLine
    : true
}

export const IsOnlineProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(getOnlineStatus())

  const goOnline = () => {
    return setIsOnline(true)
  }
  const goOffline = () => {
    return setIsOnline(false)
  }

  useEffect(() => {
    Window().addEventListener('online', goOnline)
    Window().addEventListener('offline', goOffline)

    return () => {
      Window().removeEventListener('online', goOnline)
      Window().removeEventListener('offline', goOffline)
    }
  }, [])

  return (
    <IsOnlineContext.Provider
      value={{
        goOnline,
        goOffline,
        isOnline,
      }}
    >
      {children}
    </IsOnlineContext.Provider>
  )
}

export default () => {
  return useContext(IsOnlineContext)
}
