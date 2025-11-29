/// <reference types="google.accounts" />
import assert from '@useweb/assert'

export type RequestGoogleAccountAccessTokenProps = {
  clientId: string
  scopes: string[]
}

type TokenResponseProps = {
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
  scope?: string
}

export type RequestGoogleAccountAccessTokenReturn = {
  tokenResponse: TokenResponseProps | undefined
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
 * 2. add NEXT_PUBLIC_GOOGLE_CLIENT_ID to .env.local
 * 3. import <GoogleIdentityScript /> at root level
 * 
 * in order to prevent google is not defined *
 */
export default async function requestGoogleAccountAccessToken(
  props: RequestGoogleAccountAccessTokenProps,
): Promise<RequestGoogleAccountAccessTokenReturn> {
  checkIfScriptLoaded()
  assert({ props })

  return new Promise((resolve, reject) => {
    // biome-ignore lint/correctness/noUndeclaredVariables: <needed for google identity>
    const client = google.accounts.oauth2.initTokenClient({
      client_id: props.clientId,
      scope: props.scopes.join(' '),
      callback: (tokenResponse) => {
        if (tokenResponse.error) {
          reject(tokenResponse.error)
        } else resolve({ tokenResponse, client })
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
      // biome-ignore lint/correctness/noUndeclaredVariables: <needed for google identity>
      google.accounts.oauth2.revoke(props.accessToken, () => {
        resolve(true)
      })
    } catch (error) {
      console.log({ error })
      resolve(error)
    }
  })
}

type GetHasGrantedAllScopesProps = {
  tokenResponse: TokenResponseProps
  scopes: string[]
}

export const getHasGrantedAllScopes = (props: GetHasGrantedAllScopesProps) => {
  checkIfScriptLoaded()
  assert({ props })

  const [firstScope] = props.scopes
  props.scopes.shift()

  // biome-ignore lint/correctness/noUndeclaredVariables: <needed for google identity>
  const hasGrantedAllScopes = google.accounts.oauth2.hasGrantedAllScopes(
    props.tokenResponse,
    firstScope,
    ...props.scopes,
  )

  return { hasGrantedAllScopes }
}

const checkIfScriptLoaded = () => {
  // biome-ignore lint/correctness/noUndeclaredVariables: <needed for google identity>
  if (!google) {
    throw new Error(
      `Missing google identity script tag in <head> 'https://accounts.google.com/gsi/client'`,
    )
  }
}
