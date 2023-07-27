import React from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Skeleton from '@useweb/ui/Skeleton'

export type ActionBoxProps = {
  children: any
  headerProps?: SectionHeaderProps
  ctas?: any
  ctasSx?: BoxProps['sx']
  ['data-id']?: string
  sx?: BoxProps['sx']
  sectionSx?: BoxProps['sx']
  childrenSx?: BoxProps['sx']
  title?: string | React.ReactNode
  loading?: boolean
  hideCTAs?: boolean
  singleCTA?: boolean
}

export default function ActionBox(defaultProps: ActionBoxProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ActionBoxProps>({
    defaultProps,
    componentName: 'ActionBox',
  })

  // cta cover 100% on mobile
  const mobileJustifyContent = props.singleCTA ? 'stretch' : 'center'

  return (
    <Box
      data-id={props['data-id'] || 'ActionBox'}
      className='mainBackground'
      sx={{
        backgroundColor: 'white.main',
        borderRadius: '6px',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    >
      {props.headerProps && <SectionHeader {...props.headerProps} />}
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

      {props.hideCTAs
        ? null
        : props.ctas && (
            <Box
              data-id='SectionCTAs'
              sx={{
                backgroundColor: 'gray.25',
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
                ...(props.sectionSx || {}),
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
          )}
    </Box>
  )
}

export type SectionHeaderProps = { title: string; subTitle?: string }

function SectionHeader(props: SectionHeaderProps) {
  return (
    <Wrapper>
      <Text
        text={props.title}
        tag='h2'
        sx={{
          fontWeight: '600',
          fontSize: '20px',
          color: 'gray.900',
        }}
      />

      {props.subTitle && (
        <Text
          text={props.subTitle}
          tag='p'
          sx={{
            fontSize: '14px',
            color: 'gray.600',
          }}
        />
      )}
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SectionHeader'
      sx={{
        p: '15px',
      }}
    >
      {children}
    </Box>
  )
}
