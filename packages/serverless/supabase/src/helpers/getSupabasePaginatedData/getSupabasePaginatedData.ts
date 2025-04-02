import assert from '@useweb/assert'
import type { PostgrestFilterBuilder } from '@supabase/postgrest-js'

export type GetSupabasePaginatedDataProps = {
  query: PostgrestFilterBuilder<any, any, any>
  itemsPerPage: number
  latestCursor: number
}

export default async function getSupabasePaginatedData<DataSchema>(
  props: GetSupabasePaginatedDataProps,
) {
  assert<GetSupabasePaginatedDataProps>({
    props,
    requiredProps: ['query', 'latestCursor', 'itemsPerPage'],
  })

  const itemsPerPage = props.itemsPerPage
  const page = props.latestCursor || 0
  let from = page * itemsPerPage
  const to = from + itemsPerPage

  if (page > 0) {
    from += 1
  }

  const nextCursor = page + 1

  const query = props.query.range(from, to)
  const res = await query

  if (res.error) {
    throw new Error(res?.error?.message, {
      cause: { error: res.error },
    })
  }

  const data = res.data || []

  return { data: data as DataSchema[], nextCursor, res }
}

export type GetSupabasePaginatedDataReturn = ReturnType<typeof getSupabasePaginatedData>
