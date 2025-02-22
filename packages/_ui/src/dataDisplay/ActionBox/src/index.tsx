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
  childrenSx?: BoxProps['sx']
  loading?: boolean
  hideCTAs?: boolean
  // Action Box CTAs
  ctas?: ActionBoxCtasProps['ctas']
  title?: ActionBoxCtasProps['title']
  singleCTA?: ActionBoxCtasProps['singleCTA']
  actionBoxCtasProps?: ActionBoxCtasProps
  wrapperProps?: Partial<BoxProps>
}

export default function ActionBox(defaultProps: ActionBoxProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ActionBoxProps>({
    defaultProps,
    componentName: 'ActionBox',
  })

  const hasValidChildren = React.useMemo(() => {
    return props.children && props?.children?.type?.() !== null
  }, [props.children])

  return (
    <Box
      data-id={props['data-id'] || 'ActionBox'}
      sx={{
        borderRadius: '6px',
        border: `1px solid`,
        borderColor: 'neutral.300',
        overflow: 'hidden',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
      {...(props.wrapperProps || {})}
    >
      {props.headerProps && (
        <ActionBoxHeader
          loading={props.loading}
          {...props.headerProps}
          sx={{
            p: '15px',
            borderBottom: '1px solid',
            borderBottomColor: 'neutral.300',
            ...(props.headerProps?.sx || {}),
          }}
        />
      )}

      <Box
        data-id='ActionBoxContent'
        sx={{
          ...(hasValidChildren && {
            p: '15px',
          }),
          ...(props.childrenSx || {}),
        }}
      >
        {props.children}
      </Box>

      {props.hideCTAs ? null : props.ctas || props.title ? (
        <ActionBoxCtas
          title={props.title}
          singleCTA={props.singleCTA}
          loading={props.loading}
          ctas={props.ctas}
          {...(props.actionBoxCtasProps || {})}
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
