import React from 'react'
import MuiAccordion, {
  type AccordionProps as MuiAccordionProps,
} from '@mui/material/Accordion'
import type { AccordionSummaryProps } from '@mui/material/AccordionSummary';
import AccordionSummary from '@mui/material/AccordionSummary'
import type { AccordionDetailsProps } from '@mui/material/AccordionDetails';
import AccordionDetails from '@mui/material/AccordionDetails'

export type AccordionProps = {
  wrapperProps?: Omit<MuiAccordionProps, 'children'>
  header: AccordionSummaryProps
  contentProps?: AccordionDetailsProps
  children: any
}

/**
 * [API](https://mui.com/material-ui/api/accordion/)
 *
 * [Demo](https://mui.com/material-ui/react-accordion/)
 *
 * @example
 * <Accordion header={{children: 'header'}} content={{children: 'content'}}  />
 */
export default function Accordion(props: AccordionProps) {
  // TODO add useComponentUiTheme like TextField/src/index
  return (
    <MuiAccordion {...(props.wrapperProps || {})}>
      <AccordionSummary {...(props.header || {})} />
      <AccordionDetails {...(props.contentProps || {})}>
        {props.children}
      </AccordionDetails>
    </MuiAccordion>
  )
}
