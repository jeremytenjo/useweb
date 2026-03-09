import type React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import type { SkeletonProps } from '@useweb/ui/Skeleton'
import Skeleton from '@useweb/ui/Skeleton'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type TwoColumnLabelProps = {
  title: string | number | undefined | React.ReactNode
  value: string | number | undefined | React.ReactNode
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
        {typeof props.title === 'string' || typeof props.title === 'number' ? (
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
        ) : (
          props.title
        )}

        {typeof props.value === 'string' || typeof props.value === 'number' ? (
          <Text
            data-id='TwoColumnLabelValue'
            text={props.value}
            tag='p'
            sx={{
              fontWeight: '500',

              ...(props.textSx as any),
              ...(props.valueSx || {}),
            }}
          />
        ) : (
          props.value
        )}
      </Box>
    </Skeleton>
  )
}
