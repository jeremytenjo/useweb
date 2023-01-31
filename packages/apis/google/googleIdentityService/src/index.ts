import useAsync, { type UseAsyncProps } from '@useweb/use-async'

export type GoogleIdentityServiceProps = { name: string }

export default function googleIdentityService(props: GoogleIdentityServiceProps) {
  const data = 'hi'

  return { data }
}

// Hook
export type GoogleIdentityServiceReturn = ReturnType<typeof googleIdentityService>

type UseGoogleIdentityServiceProps = Omit<UseAsyncProps, 'fn'>

export function useGoogleIdentityService(props: UseGoogleIdentityServiceProps) {
  const data = useAsync<GoogleIdentityServiceProps, GoogleIdentityServiceReturn>({
    ...(props || {}),
    fn: googleIdentityService,
  })

  return data
}
