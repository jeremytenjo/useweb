import React from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Skeleton from '@useweb/ui/Skeleton'

export type ActionBoxCtasProps = {
  title?: string | React.ReactNode
  singleCTA?: boolean
  sx?: BoxProps['sx']
  ctasSx?: BoxProps['sx']
  loading?: boolean
  ctas?: any
  forceColumnsOnMobile?: boolean
  hideIfCtasComponentDoesNotHaveChildren?: boolean
}

export default function ActionBoxCtas(defaultProps: ActionBoxCtasProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ActionBoxCtasProps>({
    defaultProps,
    componentName: 'ActionBoxCtas',
  })

  // cta cover 100% on mobile
  const mobileJustifyContent = props.singleCTA ? 'stretch' : 'center'

  return (
    <Box
      data-id='ActionBoxCtas'
      sx={{
        p: '12px 15px',
        width: '100%',
        display: 'grid',
        gap: '15px',
        justifyContent: props.forceColumnsOnMobile
          ? 'space-between'
          : props.title
          ? [mobileJustifyContent, 'space-between']
          : [mobileJustifyContent, 'end'],
        gridAutoFlow: props.forceColumnsOnMobile
          ? 'column'
          : props.title
          ? ['row', 'column']
          : 'column',
        borderTopStyle: 'solid',
        borderTopWidth: '1px',
        borderTopColor: 'gray.200',
        borderBottomLeftRadius: '6px',
        borderBottomRightRadius: '6px',
        alignItems: 'center',
        ...(themeStyleOverrides || {}),
        ...(props.sx || {}),
      }}
    >
      <Skeleton
        loading={props.loading}
        sx={{
          width: '200px',
        }}
      >
        {props.title && (
          <>
            {typeof props.title === 'string' ? (
              <Text
                text={props.title}
                sx={{
                  justifySelf: 'start',
                  textAlign: ['center', 'left'],
                  fontSize: ['12px', '13px'],
                }}
              />
            ) : (
              props.title
            )}
          </>
        )}
      </Skeleton>

      <Skeleton
        loading={props.loading}
        sx={{
          width: '50px',
        }}
      >
        {props.hideIfCtasComponentDoesNotHaveChildren && !props.ctas?.children ? null : (
          <Box
            data-id='ActionBoxCtas_Inner'
            sx={{
              display: 'grid',
              gap: '15px',
              gridAutoFlow: 'column',
              alignItems: 'center',
              justifyContent: [mobileJustifyContent, 'end'],
              ...(props.ctasSx || {}),
            }}
          >
            {props.ctas}
          </Box>
        )}
      </Skeleton>
    </Box>
  )
}
