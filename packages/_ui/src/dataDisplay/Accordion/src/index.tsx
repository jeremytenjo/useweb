import React from 'react'
import MuiAccordion, {
  type AccordionProps as MuiAccordionProps,
} from '@mui/material/Accordion'
import type { AccordionSummaryProps } from '@mui/material/AccordionSummary'
import AccordionSummary from '@mui/material/AccordionSummary'
import type { AccordionDetailsProps } from '@mui/material/AccordionDetails'
import AccordionDetails from '@mui/material/AccordionDetails'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type AccordionProps = {
  children: any
  header: AccordionSummaryProps
  wrapperProps?: Omit<MuiAccordionProps, 'children'>
  contentProps?: AccordionDetailsProps
  sx?: MuiAccordionProps['sx']
}

/**
 * [API](https://mui.com/material-ui/api/accordion/)
 *
 * [Demo](https://mui.com/material-ui/react-accordion/)
 *
 * @example
 * <Accordion header={{children: 'header'}} content={{children: 'content'}}  />
 */
export default function Accordion(defaultProps: AccordionProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<AccordionProps>({
    defaultProps,
    componentName: 'Accordion',
  })

  return (
    <MuiAccordion
      data-id='Accordion'
      {...(props.wrapperProps || {})}
      sx={{
        ...themeStyleOverrides,
        ...(props.wrapperProps?.sx || {}),
        ...((props.sx as any) || {}),
      }}
    >
      <AccordionSummary {...(props.header || {})} />
      <AccordionDetails {...(props.contentProps || {})}>
        {props.children}
      </AccordionDetails>
    </MuiAccordion>
  )
}
