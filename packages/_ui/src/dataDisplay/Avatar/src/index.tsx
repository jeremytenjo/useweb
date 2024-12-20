import React from 'react'
import MuiAvatar, { type AvatarProps as MuiAvatarProps } from '@mui/material/Avatar'
import Image, { type ImageProps as NextImageProps } from 'next/image'

export type AvatarProps = {
  src: string | undefined
  alt: string | undefined
  sx?: MuiAvatarProps['sx']
  avatarProps?: Partial<MuiAvatarProps>
  imgProps?: Partial<NextImageProps>
  size?: string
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
  const [src, setSrc] = React.useState(undefined)

  React.useEffect(() => {
    if (Boolean(props.src)) {
      setSrc(props.src)
    }
  }, [props.src])

  return (
    <MuiAvatar
      sx={{
        '& img': {
          objectFit: 'cover',
        },
        ...props.sx,
        ...(props.size && { width: props.size, height: props.size }),
      }}
      {...(props.avatarProps || {})}
    >
      {src && (
        <Image
          src={src}
          alt={`${props.alt} avatar`}
          fill
          {...(props.imgProps || {})}
          onError={() => {
            setSrc(undefined)
          }}
        />
      )}
    </MuiAvatar>
  )
}
