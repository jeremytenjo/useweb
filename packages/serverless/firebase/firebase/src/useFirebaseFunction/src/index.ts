import useAsync, { type UseAsyncProps } from '@useweb/use-async'

import useFirebase from '../../useFirebase/src'

export type UseFirebaseFunctionProps = {
  name: string
  // eslint-disable-next-line no-undef
  fetchOptions?: RequestInit
  onResult?: UseAsyncProps['onResult']
  onLoading?: UseAsyncProps['onLoading']
  onError?: UseAsyncProps['onError']
  prodUrl?: string
  UseAsyncProps?: Omit<UseAsyncProps, 'fn'>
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
  prodUrl: defaultProdUrl,
  UseAsyncProps,
}: UseFirebaseFunctionProps) {
  const firebase = useFirebase()

  const cloudFunction = useAsync({
    ...(UseAsyncProps || {}),
    fn: googleCloudFunction,
    onResult,
    onError,
    onLoading,
  })

  const exec = (options?: FetchProps) => {
    cloudFunction.exec({ options, firebase, fetchOptions, name, defaultProdUrl })
  }

  return { ...cloudFunction, fetcher: googleCloudFunction, exec }
}

export type GoogleCloudFunctionProps = {
  name: string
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
  options?: FetchProps
  // eslint-disable-next-line no-undef
  fetchOptions?: RequestInit
  defaultProdUrl?: string
}

export const googleCloudFunction = async ({
  options,
  firebase,
  fetchOptions,
  name,
  defaultProdUrl,
}: GoogleCloudFunctionProps) => {
  const port = firebase?.functionsOptions?.port || 5002
  const region = firebase?.functionsOptions?.region || 'us-central1'
  const devUrl = `http://localhost:${port}/${firebase.firebaseConfig.projectId}/${region}/${name}`
  const prodUrl =
    defaultProdUrl ||
    `https://${region}-${firebase.firebaseConfig.projectId}.cloudfunctions.net/${name}`
  const url = firebase.envIsDev ? devUrl : prodUrl

  let data: any = await fetch(url, {
    method: 'post',
    body: JSON.stringify(options?.payload || {}),
    ...(fetchOptions || {}),
  })

  data = await data.json()

  if (data?.error) throw new Error(data.error)

  return data
}
