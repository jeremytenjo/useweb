import React from 'react'
import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button'
import Box from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { BoxProps } from '@useweb/ui/Box'

export type ButtonProps = MuiButtonProps & {
  name: string
  component?: any
  loading?: boolean
  spinnerColor?: string
}

/**
 * [API](https://mui.com/material-ui/api/button/)
 *
 * [Demo](https://mui.com/material-ui/react-button/)
 *
 * @example
 * <Button>Hello</Button>
 */
export default function Button(defaultProps: ButtonProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ButtonProps>({
    defaultProps,
    componentName: 'Button',
  })
  const { loading, sx, spinnerColor = 'white', ...rest } = props

  return (
    <MuiButton
      data-variant={props.variant}
      data-size={props.size}
      data-disabled={String(!!props.disabled)}
      {...rest}
      data-id={props?.['data-id'] || props?.name}
      sx={{
        fontSize: '12px',
        ...(themeStyleOverrides || {}),
        ...sx,
        ...(loading && {
          pointerEvents: 'none',
          '& .MuiButton-startIcon': {
            m: 0,
          },
        }),
      }}
      startIcon={
        rest.startIcon || loading ? (
          <ButtonSpinner color={spinnerColor} variant={props.variant} />
        ) : undefined
      }
    >
      {loading ? (
        <Box
          data-id='Loading'
          sx={{
            visibility: 'hidden',
            display: 'contents',
          }}
        >
          {rest.children}
        </Box>
      ) : (
        rest.children
      )}
    </MuiButton>
  )
}

// https://stephanwagner.me/only-css-loading-spinner
export const ButtonSpinner = (props: {
  color: string
  variant: any
  sx?: BoxProps['sx']
}) => {
  return (
    <Box
      data-id='ButtonSpinner'
      sx={{
        margin: '0 auto',
        ...props.sx,
      }}
    >
      <Box
        data-id='ButtonSpinnerInner'
        sx={{
          '@keyframes spinner': {
            to: { transform: 'rotate(360deg)' },
          },
          '&:before': {
            content: "''",
            boxSizing: 'border-box',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '15px',
            height: '15px',
            m: 'auto',
            borderRadius: '50%',
            borderTop: `2.5px solid var(--button-spinner-color, ${
              props?.variant?.includes('white') ? 'black' : props.color
            })`,
            borderRight: '2.5px solid transparent',
            animation: 'spinner .6s linear infinite',
          },
        }}
      />
    </Box>
  )
}
