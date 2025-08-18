import type { SupabaseClient } from '@supabase/supabase-js'

const usersCollectionName = 'users'

export type GetUserFromDatabaseProps = {
  id: string
  supressError?: boolean
  errorMessage?: string
  cachedUsers?: any[] | undefined
  idIsDisplayName?: boolean
  supabase?: SupabaseClient
}

export default async function getUserFromDatabase<UserSchema>(
  props: GetUserFromDatabaseProps,
) {
  const errorMessage = props.errorMessage || `Couldn't find user with id ${props.id}`

  if (!props.id) throw new Error('Missing id')

  if (props.cachedUsers) {
    const cachedUser = props.cachedUsers.find((user: any) => {
      return user?.id === props.id
    })
    if (cachedUser) {
      return cachedUser
    }
  }

  if (!props.supabase) {
    throw new Error('Supabase client is required')
  }

  // search by username
  if (props.idIsDisplayName) {
    if (props.cachedUsers) {
      const cachedUser = props.cachedUsers.find((user: any) => {
        return user?.username === props.id
      })
      if (cachedUser) {
        return cachedUser
      }
    }

    const { data: users, error } = await props.supabase
      .from(usersCollectionName)
      .select('*')
      .eq('username', props.id)
      .limit(1)

    if (error || !users?.length) {
      if (!props.supressError) {
        throw new Error(errorMessage)
      } else {
        return false
      }
    }

    return users[0] as UserSchema
  }

  // search by uid
  if (props.cachedUsers) {
    const cachedUser = props.cachedUsers.find((user: any) => {
      return user?.id === props.id
    })
    if (cachedUser) {
      return cachedUser
    }
  }

  const { data: user, error } = await props.supabase
    .from(usersCollectionName)
    .select('*')
    .eq('id', props.id)
    .single()

  if (error || !user) {
    if (!props.supressError) {
      throw new Error(errorMessage)
    } else {
      return false
    }
  }

  return user as UserSchema
}

export type GetUserFromDatabaseReturn = ReturnType<typeof getUserFromDatabase>
