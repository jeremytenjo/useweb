import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Link from '@useweb/ui/Link'
import Skeleton, { type SkeletonProps } from '@useweb/ui/Skeleton'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type BreadcrumbsProps = {
  links: {
    label: string
    url: string
    content?: React.ReactNode
    loading?: boolean
  }[]
  sx?: BoxProps['sx']
  separatorProps?: SeparatorIconProps
  loading?: boolean
  skeletonProps?: Partial<SkeletonProps>
}

export default function Breadcrumbs(defaultProps: BreadcrumbsProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<BreadcrumbsProps>({
    defaultProps,
    componentName: 'Breadcrumbs',
  })

  return (
    <Box
      data-id='Breadcrumbs'
      sx={{
        display: 'grid',
        alignItems: 'center',
        gridAutoFlow: 'column',
        justifyContent: 'start',
        gap: 1.5,
        overflowX: 'auto',

        ...themeStyleOverrides,
        ...props.sx,
      }}
    >
      {props.links.map((link, index) => {
        const isLastItem = index === props.links.length - 1

        return (
          <React.Fragment key={index}>
            <Skeleton
              {...props.skeletonProps}
              loading={props.loading || link.loading}
              sx={{
                width: '100px',
                ...props.skeletonProps?.sx,
              }}
              wrapperSx={{
                width: '100px',
                ...props.skeletonProps?.wrapperSx,
              }}
            >
              <Link
                href={link.url}
                sx={{
                  ...(isLastItem && {
                    pointerEvents: 'none',
                  }),
                }}
              >
                {link.content || (
                  <Text
                    title={link.label}
                    sx={{
                      color: 'text',
                      textDecoration: 'none',
                      fontSize: '14px',
                      transform: 'translateY(-1px)',
                      maxWidth: '300px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',

                      ...(isLastItem && {
                        fontWeight: 'bold',
                      }),

                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                    text={link.label}
                  />
                )}
              </Link>
            </Skeleton>
            {!isLastItem && <SeparatorIcon {...props.separatorProps} />}
          </React.Fragment>
        )
      })}
    </Box>
  )
}

type SeparatorIconProps = SvgIconProps & {
  size?: string
}

function SeparatorIcon(props: SeparatorIconProps) {
  return (
    <SvgIcon
      {...(props || {})}
      sx={{
        width: props.size || '8px',
        height: 'auto',
        fill: 'none',
        ...(props?.sx || {}),
      }}
      data-id='BreadcrumbsSeparator'
      xmlns='http://www.w3.org/2000/svg'
      width='6'
      height='10'
      fill='none'
      viewBox='0 0 6 10'
    >
      <path
        stroke='#A4A7AE'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='1.333'
        d='m1 9 4-4-4-4'
      />
    </SvgIcon>
  )
}
