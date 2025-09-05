import { unstable_cache } from 'next/cache'
import assert from '@useweb/assert'

export type RunNextjsCachedFunctionProps<T> = {
  NODE_ENV: 'production' | 'development' | 'test'
  fetcher: () => Promise<T>
  onError: (props: { error: unknown }) => T
  tags: string[]
  revalidate: number
}

export default async function runNextjsCachedFunction<T>(
  props: RunNextjsCachedFunctionProps<T>,
) {
  assert<RunNextjsCachedFunctionProps<T>>({
    props,
    requiredProps: ['fetcher', 'onError', 'tags', 'revalidate'],
  })

  if (props.revalidate === 0) {
    console.log('Warning: revalidate is set to 0, which breaks the loading page.')
  }

  // In development, skip caching and call fetcher directly
  if (props.NODE_ENV !== 'production') {
    try {
      const result = await props.fetcher()
      return result
    } catch (error) {
      return props.onError({ error })
    }
  }

  const cachedFetcher = unstable_cache(
    async () => {
      try {
        const result = await props.fetcher()
        return result
      } catch (error) {
        return props.onError({ error })
      }
    },
    props.tags,
    {
      tags: props.tags,
      revalidate: props.revalidate,
    },
  )

  const result = await cachedFetcher()

  return result
}

export type RunNextjsCachedFunctionReturn<T> = ReturnType<
  typeof runNextjsCachedFunction<T>
>
