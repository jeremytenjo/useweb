import React from 'react'
import MuiAvatar, { type AvatarProps as MuiAvatarProps } from '@mui/material/Avatar'
import AvatarGroup, { type AvatarGroupProps } from '@mui/material/AvatarGroup'

export type AvatarProps = MuiAvatarProps

/**
 * [API](https://mui.com/material-ui/api/avatar/)
 *
 * [Demo](https://mui.com/material-ui/react-avatar/)
 *
 * @example
 * <Avatar />
 */
export default function Avatar(props: AvatarProps) {
  return <MuiAvatar {...props} />
}

/**
 * [API](https://mui.com/material-ui/api/avatar-group/)
 *
 * [Demo](https://mui.com/material-ui/react-avatar-group/)
 *
 * @example
 * <AvatarList max={2}>
 *  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
 *  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
 * </AvatarList>
 */
export function AvatarList(props: AvatarGroupProps) {
  return <AvatarGroup {...props} />
}
