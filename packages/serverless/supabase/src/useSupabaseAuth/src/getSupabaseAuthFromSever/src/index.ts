import type { SupabaseClient } from '@supabase/supabase-js'
import assert from '@useweb/assert'

export type GetSupabaseAuthFromSeverProps = { supabaseServerClient: SupabaseClient }

export default async function getSupabaseAuthFromServer(
  props: GetSupabaseAuthFromSeverProps,
) {
  assert<GetSupabaseAuthFromSeverProps>({
    props,
    requiredProps: ['supabaseServerClient'],
  })

  const { data, error } = await props.supabaseServerClient.auth.getClaims()

  if (error) {
    throw error
  }

  return { auth: !data ? undefined : data }
}

export type GetSupabaseAuthFromSeverReturn = ReturnType<typeof getSupabaseAuthFromServer>
