import React from 'react'
import NextImage, { type ImageProps as NextImageProps } from 'next/image'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Skeleton, { type SkeletonProps } from '@useweb/ui/Skeleton'

export type ImageProps = Omit<NextImageProps, 'src'> & {
  src: string | undefined
  'data-id'?: string
  sx?: BoxProps['sx']
  wrapperSx?: BoxProps['sx']
  skeletonProps?: Partial<SkeletonProps>
}

export default function Image(props: ImageProps) {
  const {
    sx = {} as any,
    wrapperSx = {},
    skeletonProps = {},
    'data-id': dataId = 'Image',
    ...nextImageProps
  } = props

  return (
    <Skeleton
      loading={nextImageProps.src === undefined || nextImageProps.src === ''}
      width={nextImageProps.width}
      height={nextImageProps.height}
      {...skeletonProps}
      wrapperSx={{
        ...sx,
        ...skeletonProps?.wrapperSx,
      }}
      sx={{
        ...(sx?.borderRadius && {
          borderRadius: sx?.borderRadius,
        }),

        ...skeletonProps?.sx,

        '& .react-loading-skeleton': {
          ...(sx?.width && {
            width: Array.isArray(sx.width)
              ? sx?.width.map((w: string) =>
                  !w ? '' : `${w} ${!w.includes('important') ? '!important' : ''}`,
                )
              : sx.width.includes('!important')
              ? sx.width
              : `${sx.width} !important`,
          }),

          ...(sx?.height && {
            height: Array.isArray(sx.height)
              ? sx?.height.map((h: string) =>
                  !h ? '' : `${h} ${!h.includes('important') ? '!important' : ''}`,
                )
              : sx.height.includes('!important')
              ? sx.height
              : `${sx.height} !important`,
          }),
        },
      }}
    >
      <Box
        data-id={dataId}
        sx={{
          display: 'contents',
          ...wrapperSx,
          '& img': {
            ...sx,
          },
        }}
      >
        {props.src !== undefined && <NextImage {...(nextImageProps as any)} />}
      </Box>
    </Skeleton>
  )
}
