import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

import {
  Skeleton as SkeletonRaw,
  type SkeletonProps as SkeletonRawProps,
} from './components/Skeleton'

export type SkeletonProps = {
  loading: boolean | undefined
  children: any
  'data-id'?: string
  hideWhenLoading?: boolean
  wrapperSx?: BoxProps['sx']
  sx?: BoxProps['sx']
} & SkeletonRawProps

export default function Skeleton(defaultProps: SkeletonProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<SkeletonProps>({
    defaultProps,
    componentName: 'Skeleton',
  })

  if (props.loading && props.hideWhenLoading) {
    return null
  }

  if (props.loading) {
    return (
      <Box
        data-id={props['data-id'] || 'Skeleton'}
        data-circle={String(Boolean(props?.circle))}
        sx={{
          ...(!props?.circle ? { width: '100%' } : {}),
          ...(props.wrapperSx || {}),
          ...(themeStyleOverrides ?? {}),

          '& span': {
            ...(props?.sx || ({} as any)),
            ...(themeStyleOverrides?.['& span'] ?? {}),
          },
        }}
      >
        <SkeletonRaw {...(props || {})} />
      </Box>
    )
  }

  return props.children
}
