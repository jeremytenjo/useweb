import React from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import SectionHeader, { type SectionHeaderProps } from '@useweb/ui/SectionHeader'
import ActionBoxCtas, { type ActionBoxCtasProps } from '@useweb/ui/ActionBoxCtas'

export type ActionBoxProps = {
  children: any
  headerProps?: SectionHeaderProps
  ['data-id']?: string
  sx?: BoxProps['sx']
  sectionSx?: BoxProps['sx']
  childrenSx?: BoxProps['sx']
  loading?: boolean
  hideCTAs?: boolean
  ctas?: ActionBoxCtasProps['ctas']
  ctasSx?: ActionBoxCtasProps['ctasSx']
  title?: ActionBoxCtasProps['title']
  singleCTA?: ActionBoxCtasProps['singleCTA']
  forceColumnsOnMobile?: ActionBoxCtasProps['forceColumnsOnMobile']
}

export default function ActionBox(defaultProps: ActionBoxProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ActionBoxProps>({
    defaultProps,
    componentName: 'ActionBox',
  })

  return (
    <Box
      data-id={props['data-id'] || 'ActionBox'}
      sx={{
        backgroundColor: 'neutral.100',
        borderRadius: '6px',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    >
      {props.headerProps && (
        <ActionBoxHeader
          loading={props.loading}
          {...props.headerProps}
          sx={{
            p: '15px',
            pb: 1,
            ...(props.headerProps?.sx || {}),
          }}
        />
      )}

      <Box
        data-id='ActionBoxContent'
        sx={{
          px: '15px',
          mb: !props.hideCTAs ? '15px' : '0',
          ...(props.headerProps
            ? {}
            : {
                pt: '15px',
              }),
          ...(props.childrenSx || {}),
        }}
      >
        {props.children}
      </Box>

      {props.hideCTAs ? null : props.ctas ? (
        <ActionBoxCtas
          title={props.title}
          singleCTA={props.singleCTA}
          sx={props.sectionSx}
          ctasSx={props.ctasSx}
          loading={props.loading}
          ctas={props.ctas}
          forceColumnsOnMobile={props.forceColumnsOnMobile}
        />
      ) : null}
    </Box>
  )
}

export type ActionBoxHeaderProps = SectionHeaderProps

export const ActionBoxHeader = (props: ActionBoxHeaderProps) => {
  return (
    <SectionHeader
      data-id='ActionBoxHeader'
      {...props}
      sx={{
        pb: '15px',
        ...(props?.sx || {}),
      }}
    />
  )
}
