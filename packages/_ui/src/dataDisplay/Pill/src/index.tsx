import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type PillProps = {
  label: string
  selected: boolean
  disabled?: boolean
  sx?: BoxProps['sx']
  onClick?: () => any
}

export default function Pill(defaultProps: PillProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<PillProps>({
    defaultProps,
    componentName: 'Pill',
  })

  return (
    <Box
      data-id='Pill'
      data-selected={String(Boolean(props.selected))}
      data-disabled={String(Boolean(props.disabled))}
      onClick={props.onClick}
      sx={{
        padding: '7px 16px',
        transition: 'background-color 0.2s',
        border: '1px solid',
        borderColor: props.selected ? 'primary.light' : 'transparent',
        borderRadius: '6px',
        width: 'fit-content',
        cursor: 'pointer',
        color: props.selected ? 'neutral.100' : 'neutral.600',
        backgroundColor: props.selected ? 'primary.main' : 'transparent',

        ...(themeStyleOverrides || {}),
        ...(props.sx || {}),
      }}
    >
      <Text
        text={props.label}
        tag='p'
        sx={{
          fontWeight: '600',
          whiteSpace: 'nowrap',
          fontSize: '14px',
          userSelect: 'none',
        }}
      />
    </Box>
  )
}
