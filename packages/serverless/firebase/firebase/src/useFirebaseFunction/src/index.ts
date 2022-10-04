import useAsync, { type UseAsyncProps } from '@useweb/use-async'

import useFirebase from '../../useFirebase/src'

export type UseFirebaseFunctionProps = {
  name: string
  // eslint-disable-next-line no-undef
  fetchOptions?: RequestInit
  onResult?: UseAsyncProps['onResult']
  onLoading?: UseAsyncProps['onLoading']
  onError?: UseAsyncProps['onError']
}

type FetchProps = {
  payload?: object | object[]
}

/**
 * [Docs](https://useweb.dev/?path=/docs/packages-serverless-firebase-functions-usefirebasefunction--example)
 *
 * [Firebase Functions docs](https://firebase.google.com/docs/functions/get-startedt)
 *
 * [Fetch Options](https://developer.mozilla.org/en-US/docs/Web/API/fetch#parameters)
 *
 * @example
 * const helloWorld = useFirebaseFunction({name: 'helloWorld'})
 *
 */
export default function useFirebaseFunction({
  name,
  fetchOptions = {},
  onResult = () => null,
  onError = () => null,
  onLoading = () => null,
}: UseFirebaseFunctionProps) {
  const firebase = useFirebase()

  const cloudFunction = useAsync({
    fn: googleCloudFunction,
    onResult,
    onError,
    onLoading,
  })

  const exec = (options?: FetchProps) => {
    cloudFunction.exec({ options, firebase, fetchOptions, name })
  }

  return { ...cloudFunction, fetcher: googleCloudFunction, exec }
}

export type GoogleCloudFunctionProps = {
  name: string
  options?: FetchProps
  firebase: {
    firebaseConfig: {
      projectId: string
    }
    envIsDev: boolean
    functionsOptions?: {
      port?: number
      region?: string
    }
  }
  // eslint-disable-next-line no-undef
  fetchOptions?: RequestInit
}

export const googleCloudFunction = async ({
  options,
  firebase,
  fetchOptions,
  name,
}: GoogleCloudFunctionProps) => {
  const port = firebase?.functionsOptions?.port || 5002
  const region = firebase?.functionsOptions?.region || 'us-central1'
  const url = firebase.envIsDev
    ? `http://localhost:${port}/${firebase.firebaseConfig.projectId}/${region}/${name}`
    : `https://${region}-${firebase.firebaseConfig.projectId}.cloudfunctions.net/${name}`

  let data: any = await fetch(url, {
    method: 'post',
    body: JSON.stringify(options?.payload || {}),
    ...(fetchOptions || {}),
  })

  data = await data.json()

  if (data?.error) throw new Error(data.error)

  return data
}
