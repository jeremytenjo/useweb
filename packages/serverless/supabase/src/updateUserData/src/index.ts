import assert from '@useweb/assert'
import type { SupabaseClient } from '@supabase/supabase-js'
import refetchDatabaseUser from '../../refetchDatabaseUser/src/index'

const usersCollectionName = 'users'

export type UpdateUserDataProps<UserSchema> = {
  uid: string
  updatedData?: Partial<UserSchema>
  preventRefetchDatabaseUser?: boolean
  supabase: SupabaseClient
}

export default async function updateUserData<UserSchema>(
  props: UpdateUserDataProps<UserSchema>,
) {
  assert({ props, requiredProps: ['uid', 'supabase'] })

  if (!props.updatedData) {
    throw new Error('missing updatedData')
  }

  const { error } = await props.supabase
    .from(usersCollectionName)
    .update(props.updatedData as any)
    .eq('id', props.uid)

  if (error) {
    throw new Error(`Failed to update user data: ${error.message}`)
  }

  if (!props.preventRefetchDatabaseUser) {
    await refetchDatabaseUser<UserSchema>()
  }
}

export type UpdateUserDataReturn = ReturnType<typeof updateUserData>
