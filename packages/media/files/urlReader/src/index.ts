import useAsync, { type UseAsyncReturn } from '@useweb/use-async'
import type { Object as TSObject } from 'ts-toolbelt'

export type UrlReaderProps = { url: string }

export type UrlReaderReturn = {
  src: string | undefined
}

export default async function urlReader(props: UrlReaderProps): Promise<UrlReaderReturn> {
  if (!Boolean(props.url)) return { src: '' }

  const file = await fetch(props?.url)
  const fileBlob = await file.blob()
  const fileSrc = URL.createObjectURL(fileBlob)

  return { src: fileSrc }
}

type UseUrlReaderReturn1 = TSObject.P.Update<UseAsyncReturn, ['result'], UrlReaderReturn>

export type UseUrlReaderReturn = TSObject.P.Update<
  UseUrlReaderReturn1,
  ['exec'],
  (props: UrlReaderProps) => any
>

export const useUrlReader = (props?: UrlReaderProps): UseUrlReaderReturn => {
  const file = useAsync<any, any>({
    fn: urlReader,
    additionalPayload: props,
    autoExec: true,
  })

  return file
}
