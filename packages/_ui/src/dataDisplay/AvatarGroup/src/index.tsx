import React from 'react'
import MuiAvatarGroup, {
  type AvatarGroupProps as MuiAvatarGroupProps,
} from '@mui/material/AvatarGroup'

export type AvatarGroupProps = MuiAvatarGroupProps

/**
 * [API](https://mui.com/material-ui/api/avatar/)
 *
 * [Demo](https://mui.com/material-ui/react-avatar/)
 *
 * @example
 * <AvatarGroup open={open} onClose={closeAvatarGroup}>Hello</AvatarGroup>
 */
export default function AvatarGroup(props: AvatarGroupProps) {
  return <MuiAvatarGroup {...props} />
}
