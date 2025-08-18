import type { SupabaseClient } from '@supabase/supabase-js'

const usersCollectionName = 'users'

export type AddUserToDatabaseProps<UserSchema> = {
  userData: UserSchema
  supabase: SupabaseClient
}

export default async function addUserToDatabase<UserSchema>(
  props: AddUserToDatabaseProps<UserSchema>,
) {
  const { id } = props.userData as any

  if (!id) {
    throw new Error('addUserToDatabase missing id')
  }

  const { error } = await props.supabase
    .from(usersCollectionName)
    .insert(props.userData as any)

  if (error) {
    throw new Error(`Failed to add user to database: ${error.message}`)
  }
}

export type AddUserToDatabaseReturn = ReturnType<typeof addUserToDatabase>
