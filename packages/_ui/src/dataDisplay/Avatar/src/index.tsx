import React from 'react'
import MuiAvatar, { type AvatarProps as MuiAvatarProps } from '@mui/material/Avatar'
import Image, { type ImageProps as NextImageProps } from 'next/image'

export type AvatarProps = {
  src: string | undefined
  alt: string | undefined
  sx?: MuiAvatarProps['sx']
  avatarProps?: Partial<MuiAvatarProps>
  imgProps?: Partial<NextImageProps>
}

/**
 * [API](https://mui.com/material-ui/api/avatar/)
 *
 * [Demo](https://mui.com/material-ui/react-avatar/)
 *
 * @example
 * <Avatar />
 */
export default function Avatar(props: AvatarProps) {
  return (
    <MuiAvatar
      sx={{
        posiiton: 'relative',
        '& img': {
          objectFit: 'cover',
        },
        ...props.sx,
      }}
      {...(props.avatarProps || {})}
    >
      {props.src && (
        <Image
          src={props.src}
          alt={`${props.alt} avatar`}
          fill
          {...(props.imgProps || {})}
        />
      )}
    </MuiAvatar>
  )
}
