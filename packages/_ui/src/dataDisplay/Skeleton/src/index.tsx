import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'

import {
  Skeleton as SkeletonRaw,
  type SkeletonProps as SkeletonRawProps,
} from './components/Skeleton'

export type SkeletonProps = {
  loading: boolean | undefined
  children: any
  skeleton?: SkeletonRawProps & { sx?: BoxProps['sx'] }
  'data-id'?: string
  hideWhenLoading?: boolean
  sx?: BoxProps['sx']
}

export default function Skeleton(props: SkeletonProps) {
  if (props.loading && props.hideWhenLoading) {
    return null
  }

  if (props.loading) {
    return (
      <Box
        data-id={props['data-id'] || 'Skeleton'}
        sx={{
          ...(!props?.skeleton?.circle ? { width: '100%' } : {}),
          ...(props.sx || {}),
          '& span': {
            ...(props?.skeleton?.sx || ({} as any)),
          },
        }}
      >
        <SkeletonRaw {...(props.skeleton || {})} />
      </Box>
    )
  }

  return props.children
}
