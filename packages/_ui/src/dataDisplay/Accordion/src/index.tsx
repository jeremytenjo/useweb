import React from 'react'
import MuiAccordion, {
  type AccordionProps as MuiAccordionProps,
} from '@mui/material/Accordion'
import AccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary'
import AccordionDetails, { AccordionDetailsProps } from '@mui/material/AccordionDetails'

export type AccordionProps = {
  wrapperProps?: Omit<MuiAccordionProps, 'children'>
  header: AccordionSummaryProps
  content: AccordionDetailsProps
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
  return (
    <MuiAccordion {...(props.wrapperProps || {})}>
      <AccordionSummary {...props.header} />
      <AccordionDetails {...props.content} />
    </MuiAccordion>
  )
}
