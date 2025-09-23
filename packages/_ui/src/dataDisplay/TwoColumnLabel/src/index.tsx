import React from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import type { SkeletonProps } from '@useweb/ui/Skeleton'
import Skeleton from '@useweb/ui/Skeleton'

export type TwoColumnLabelProps = {
  title: string | number | undefined
  value: string | number | undefined
  titleSx?: BoxProps['sx']
  valueSx?: BoxProps['sx']
  sx?: BoxProps['sx']
  textSx?: BoxProps['sx']
  loading?: boolean
  skeletonProps?: Partial<SkeletonProps>
}

export default function TwoColumnLabel(defaultProps: TwoColumnLabelProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<TwoColumnLabelProps>({
    defaultProps,
    componentName: 'TwoColumnLabel',
  })

  return (
    <Skeleton loading={props.loading} {...props.skeletonProps}>
      <Box
        data-id='TwoColumnLabel'
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 2,

          ...(themeStyleOverrides || {}),
          ...props.sx,
        }}
      >
        <Text
          data-id='TwoColumnLabelTitle'
          text={props.title}
          tag='p'
          sx={{
            color: 'neutral.150',
            fontWeight: '500',

            ...(props.textSx as any),
            ...(props.titleSx || {}),
          }}
        />
        <Text
          data-id='TwoColumnLabelTitleValue'
          text={props.value}
          tag='p'
          sx={{
            fontWeight: '500',

            ...(props.textSx as any),
            ...(props.valueSx || {}),
          }}
        />
      </Box>
    </Skeleton>
  )
}
