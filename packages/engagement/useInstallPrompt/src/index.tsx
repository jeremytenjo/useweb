import React, { createContext, useContext, useRef, useState } from 'react'
import useEventListener from '@useweb/use-event-listener'

export const UseInstallPromptContext = createContext(null)

type Props = {
  // eslint-disable-next-line no-undef
  children: JSX.Element
}

export const UseInstallPromptProvider = ({ children = null }: Props) => {
  const [isNotInstalledRef, setIsNotInstalled] = useState(null)
  const deferredPromptRef = useRef(null)
  const isNotInstalled = isNotInstalledRef === null ? false : isNotInstalledRef

  const prompt = () => {
    if (deferredPromptRef.current) {
      deferredPromptRef.current.prompt()

      deferredPromptRef.current.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          setIsNotInstalled(false)
        }
      })
    }
  }

  const setPromptFunction = (e) => {
    // Prevent Chrome 67 and earlier from automatically showing the prompt
    e.preventDefault()
    // Stash the event so it can be triggered later.
    deferredPromptRef.current = e

    if (window.matchMedia) {
      const appIsInstalled = window.matchMedia('(display-mode: standalone)').matches
      setIsNotInstalled(!appIsInstalled)
    }
  }

  useEventListener('beforeinstallprompt', setPromptFunction)

  return (
    <UseInstallPromptContext.Provider
      value={{
        prompt,
        isNotInstalled,
      }}
    >
      {children}
    </UseInstallPromptContext.Provider>
  )
}

type Return = {
  prompt: () => void
  isNotInstalled: boolean
}

/**
 * @example
 * const installPrompt = useInstallPrompt()
 * ...
 * installPrompt.prompt()
 */
const useInstallPrompt = () => {
  return useContext<Return>(UseInstallPromptContext)
}

export default useInstallPrompt
