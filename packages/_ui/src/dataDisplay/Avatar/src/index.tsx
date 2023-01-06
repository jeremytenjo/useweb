'use client'
import React from 'react'
import MuiAvatar, { type AvatarProps as MuiAvatarProps } from '@mui/material/Avatar'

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
