/// <reference types="google.accounts" />
import assert from '@useweb/assert'

export type RequestGoogleAccountAccessTokenProps = {
  clientId: string
  scopes: string[]
}

export type RequestGoogleAccountAccessTokenReturn = {
  response:
    | {
        access_token: string
        expires_in: string
        hd: string
        prompt: string
        token_type: string
        scopes: string
        state: string
        error: string
        error_description: string
        error_uri: string
      }
    | undefined
  // eslint-disable-next-line no-undef
  client: ReturnType<typeof google.accounts.oauth2.initTokenClient> | undefined
}

/**
 * [API](https://developers.google.com/identity/oauth2/web/reference/js-reference#google.accounts.oauth2.initTokenClient)
 *
 * [Scopes](https://developers.google.com/identity/protocols/oauth2/scopes)
 *
 * [Demo](https://developers.google.com/identity/oauth2/web/guides/migration-to-gis#gis-only)
 * 
 * @example
 * const res = await requestGoogleAccountAccessToken({
      clientId: prodClientId,
      scopes: [
        'https://www.googleapis.com/auth/yt-analytics.readonly',
        'https://www.googleapis.com/auth/youtube.readonly',
      ],
    })
 *
 * Dev setup steps
 * 1. npm i @types/google.accounts
 * 2. add GOOGLE_CLIENT_ID to .env.local
 * 3. import <GoogleIdentityScript /> at page level
 */
export default async function requestGoogleAccountAccessToken(
  props: RequestGoogleAccountAccessTokenProps,
): Promise<RequestGoogleAccountAccessTokenReturn> {
  checkIfScriptLoaded()
  assert({ props })

  return new Promise((resolve, reject) => {
    // eslint-disable-next-line no-undef
    const client = google.accounts.oauth2.initTokenClient({
      client_id: props.clientId,
      scope: props.scopes.join(' '),
      callback: (response) => {
        if (response.error) {
          reject(response.error)
        } else resolve({ response, client })
      },
      error_callback(error) {
        reject(error.message)
      },
    })

    client.requestAccessToken()
  })
}

type RevokeGoogleAccountAccessProps = {
  accessToken: string
}

export function revokeGoogleAccountAccess(props: RevokeGoogleAccountAccessProps) {
  checkIfScriptLoaded()
  assert({ props })

  return new Promise((resolve) => {
    try {
      // eslint-disable-next-line no-undef
      google.accounts.oauth2.revoke(props.accessToken, () => {
        resolve(true)
      })
    } catch (error) {
      console.log({ error })
      resolve(error)
    }
  })
}

const checkIfScriptLoaded = () => {
  // eslint-disable-next-line no-undef
  if (!google) {
    throw new Error(
      `Missing google identity script tag in <head> 'https://accounts.google.com/gsi/client'`,
    )
  }
}
