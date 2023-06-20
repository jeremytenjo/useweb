import React from 'react'
import NextImage, { type ImageProps as NextImageProps } from 'next/image'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Skeleton, { type SkeletonProps } from '@useweb/ui/Skeleton'

export type ImageProps = Omit<NextImageProps, 'src'> & {
  src: string | undefined
  sx?: BoxProps['sx']
  wrapperSx?: BoxProps['sx']
  skeletonProps?: Partial<SkeletonProps>
}

export default function Image(props: ImageProps) {
  const { sx = {}, wrapperSx = {}, skeletonProps = {}, ...nextImageProps } = props

  return (
    <Skeleton
      loading={!nextImageProps.src}
      width={nextImageProps.width}
      height={nextImageProps.height}
      {...skeletonProps}
    >
      <Box
        sx={{
          ...wrapperSx,
          '& img': {
            ...sx,
          } as any,
        }}
      >
        <NextImage {...(nextImageProps as any)} />
      </Box>
    </Skeleton>
  )
}
