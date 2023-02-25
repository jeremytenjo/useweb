import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

import { Skeleton, type SkeletonProps } from './components/Skeleton'

export type BoxWithSkeletonProps = {
  loading: boolean | undefined
  children: any
  skeleton?: SkeletonProps & { sx?: BoxProps['sx'] }
  'data-id'?: string
  hideWhenLoading?: boolean
  sx?: BoxProps['sx']
}

export default function BoxWithSkeleton(props: BoxWithSkeletonProps) {
  if (props.loading && props.hideWhenLoading) {
    return null
  }

  if (props.loading) {
    return (
      <Box
        data-id={props['data-id'] || 'BoxWithSkeleton'}
        sx={{
          ...(!props?.skeleton?.circle ? { width: '100%' } : {}),
          ...(props.sx || {}),
          '& span': {
            ...(props?.skeleton?.sx || ({} as any)),
          },
        }}
      >
        <Skeleton {...(props.skeleton || {})} />
      </Box>
    )
  }

  return props.children
}
