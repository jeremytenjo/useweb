import { preload } from 'swr'

import formatKey from '../../useData/src/utils/formatKey'

type PrefetchProps = { id: string; fn: any }

/**
 * [Docs](https://swr.vercel.app/docs/prefetching#programmatically-prefetch)
 */
export default function prefetch({ id, fn }: PrefetchProps) {
  preload(formatKey(id), fn)
}
