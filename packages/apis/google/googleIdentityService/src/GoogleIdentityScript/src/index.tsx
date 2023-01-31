import React from 'react'
import Script from 'next/script'

export const googleIdentityScriptRaw = 'https://accounts.google.com/gsi/client'

export default function GoogleIdentityScript() {
  return (
    <>
      <Script src={googleIdentityScriptRaw} async defer />
    </>
  )
}
