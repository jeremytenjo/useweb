import React from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Skeleton from '@useweb/ui/Skeleton'
import SectionHeader, { type SectionHeaderProps } from '@useweb/ui/SectionHeader'

export type ActionBoxProps = {
  children: any
  headerProps?: SectionHeaderProps
  ['data-id']?: string
  sx?: BoxProps['sx']
  sectionSx?: BoxProps['sx']
  childrenSx?: BoxProps['sx']
  loading?: boolean
  hideCTAs?: boolean
  ctas?: ActionBoxBottomProps['ctas']
  ctasSx?: ActionBoxBottomProps['ctasSx']
  title?: ActionBoxBottomProps['title']
  singleCTA?: ActionBoxBottomProps['singleCTA']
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
        '& [data-id="ActionBoxBottom"]': {
          backgroundColor: 'gray.25',
        },
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    >
      {props.headerProps && (
        <ActionBoxHeader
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
          mb: '15px',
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
        <ActionBoxBottom
          title={props.title}
          singleCTA={props.singleCTA}
          sx={props.sectionSx}
          ctasSx={props.ctasSx}
          loading={props.loading}
          ctas={props.ctas}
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

export type ActionBoxBottomProps = {
  title?: string | React.ReactNode
  singleCTA?: boolean
  sx?: BoxProps['sx']
  ctasSx?: BoxProps['sx']
  loading?: boolean
  ctas?: React.ReactNode
}

export const ActionBoxBottom = (props: ActionBoxBottomProps) => {
  // cta cover 100% on mobile
  const mobileJustifyContent = props.singleCTA ? 'stretch' : 'center'

  return (
    <Box
      data-id='ActionBoxBottom'
      sx={{
        p: '12px 15px',
        width: '100%',
        display: 'grid',
        gap: '15px',
        justifyContent: props.title
          ? [mobileJustifyContent, 'space-between']
          : [mobileJustifyContent, 'end'],
        gridAutoFlow: props.title ? ['row', 'column'] : 'column',
        borderTopStyle: 'solid',
        borderTopWidth: '1px',
        borderTopColor: 'gray.200',
        borderBottomLeftRadius: '6px',
        borderBottomRightRadius: '6px',
        alignItems: 'center',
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
                }}
              />
            ) : (
              props.title
            )}
          </>
        )}
      </Skeleton>

      <Box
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
    </Box>
  )
}
