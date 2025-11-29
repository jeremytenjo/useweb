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
  circle?: boolean
}

export default function Image(props: ImageProps) {
  const {
    sx = {} as any,
    wrapperSx = {},
    skeletonProps = {},
    'data-id': dataId = 'Image',
    circle: _circle,
    ...nextImageProps
  } = props

  const circle = _circle || props?.skeletonProps?.circle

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
      circle={circle}
      sx={{
        ...sx,
        m: 0,
        p: 0,

        ...skeletonProps?.sx,

        ...(circle && {
          borderRadius: '50% !important',
        }),

        '& .react-loading-skeleton': {
          ...(sx?.width && {
            width: Array.isArray(sx.width)
              ? sx?.width.map((w: string) => {
                  return !w
                    ? ''
                    : `${w} ${
                        typeof w === 'string' && !w.includes('important')
                          ? '!important'
                          : ''
                      }`
                })
              : typeof sx.width === 'number'
                ? `${sx.width}px !important`
                : sx.width?.includes('!important')
                  ? sx.width
                  : `${sx.width} !important`,
          }),

          ...(sx?.height && {
            height: Array.isArray(sx.height)
              ? sx?.height.map((h: string) => {
                  return !h
                    ? ''
                    : `${h} ${
                        typeof h === 'string' && !h.includes('important')
                          ? '!important'
                          : ''
                      }`
                })
              : typeof sx.height === 'number'
                ? `${sx.height}px !important`
                : sx.height?.includes('!important')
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
            ...(circle && {
              borderRadius: '50% !important',
            }),
            ...sx,
          },
        }}
      >
        {props.src !== undefined && <NextImage {...(nextImageProps as any)} />}
      </Box>
    </Skeleton>
  )
}
