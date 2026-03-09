import { createContext, useContext, useState } from 'react'

export const ToastContext = createContext(null)

export const ToastProvider = ({ children }) => {
  const [Toast, setToast] = useState(null)

  const showToast = async ({
    message = 'message',
    style = 1,
    type = 'success',
    background = 'black',
    foreground = 'white',
    location = 'center',
  }) => {
    const mod = await import(`./styles/${style}`)
    setToast(
      mod.default({
        background,
        type,
        foreground,
        message,
        location,
      }),
    )
  }

  return (
    <ToastContext.Provider
      value={{
        showToast,
      }}
    >
      {children}
      <div style={{ zIndex: 999 }}>{Toast && Toast}</div>
    </ToastContext.Provider>
  )
}

export default () => {
  return useContext(ToastContext)
}
