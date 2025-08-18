import type { SupabaseClient } from '@supabase/supabase-js'

const usersCollectionName = 'users'

export type GetIsUsernameTakenProps = {
  username: string
  supabase: SupabaseClient
}

export default async function getIsUsernameTaken(props: GetIsUsernameTakenProps) {
  if (!props.username) {
    throw new Error(`username is undefined`, { cause: {} })
  }

  const { data: users, error } = await props.supabase
    .from(usersCollectionName)
    .select('id')
    .eq('username', props.username)
    .limit(1)

  if (error) {
    throw new Error(`Failed to check username availability: ${error.message}`)
  }

  const usernameTaken = users && users.length > 0

  if (usernameTaken) {
    throw new Error('Username taken, please try a different one.', {
      cause: { username: props.username },
    })
  }
}

export type GetIsUsernameTakenReturn = ReturnType<typeof getIsUsernameTaken>
