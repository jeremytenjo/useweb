import React from 'react'
import MuiAvatar, { type AvatarProps as MuiAvatarProps } from '@mui/material/Avatar'
import Image, { type ImageProps as NextImageProps } from 'next/image'
import type { SkeletonProps } from '@useweb/ui/Skeleton'
import Skeleton from '@useweb/ui/Skeleton'

export type AvatarProps = {
  src: string | undefined
  alt: string | undefined
  'data-id'?: string
  sx?: MuiAvatarProps['sx']
  avatarProps?: Partial<MuiAvatarProps>
  imgProps?: Partial<NextImageProps>
  size?: string
  loading?: boolean
  skeletonProps?: Partial<SkeletonProps>
  previewComponent?: any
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

  if (props.loading) {
    return (
      <Skeleton
        loading
        {...(props.skeletonProps || {})}
        sx={{
          width: props.size,
          height: props.size,
          display: 'block',
          borderRadius: '100px',
          ...((props.skeletonProps?.sx || {}) as any),
          ...props.sx,
        }}
        wrapperSx={{
          width: props.size,
          height: props.size,
          display: 'block',
          borderRadius: '100px',
          ...((props.skeletonProps?.wrapperSx || {}) as any),
          ...props.sx,
        }}
      >
        Skeleton
      </Skeleton>
    )
  }

  return (
    <MuiAvatar
      data-id={props['data-id'] || 'Avatar'}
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

      {!src && (props.previewComponent || null)}
    </MuiAvatar>
  )
}
