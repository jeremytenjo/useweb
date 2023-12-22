import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type AccordionProps = {
  header: {
    title: string | React.ReactNode
    sx?: BoxProps['sx']
  }
  content: {
    component: any
    sx?: BoxProps['sx']
  }
  sx?: BoxProps['sx']
}

/**
 * @example
 * <Accordion header={{title: 'header'}} content={{component: 'content'}}  />
 */
export default function Accordion(defaultProps: AccordionProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<AccordionProps>({
    defaultProps,
    componentName: 'Accordion',
  })
  const [open, setOpen] = React.useState(false)
  const dataIdOpen = String(Boolean(open))

  return (
    <Box
      data-id='Accordion'
      data-open={dataIdOpen}
      sx={{
        p: 1,
        border: '1px solid',
        borderColor: 'neutral.300',
        borderRadius: '14px',
        ...themeStyleOverrides,
        ...((props.sx as any) || {}),
      }}
    >
      <Box
        data-id='Accordion_Header'
        data-open={dataIdOpen}
        onClick={() => setOpen(!open)}
        sx={{
          cursor: 'pointer',
          width: '100%',
          py: 1,

          ...props?.header?.sx,
        }}
      >
        {typeof props?.header?.title === 'string' ? (
          <Text text={props?.header?.title} tag='p' sx={{}} />
        ) : (
          props?.header?.title || null
        )}
      </Box>

      {open && (
        <Box
          data-id='Accordion_Content'
          data-open={dataIdOpen}
          sx={{
            width: '100%',
            mt: '10px',
            ...props?.content?.sx,
          }}
        >
          {props?.content?.component}
        </Box>
      )}
    </Box>
  )
}
