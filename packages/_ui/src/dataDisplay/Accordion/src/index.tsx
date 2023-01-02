import React from 'react'
import MuiAccordion, {
  type AccordionProps as MuiAccordionProps,
} from '@mui/material/Accordion'
import AccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary'
import AccordionDetails, { AccordionDetailsProps } from '@mui/material/AccordionDetails'

export type AccordionProps = {
  wrapperProps?: MuiAccordionProps
  accordions: {
    header: AccordionSummaryProps
    content: AccordionDetailsProps
  }[]
}

/**
 * [API](https://mui.com/material-ui/api/accordion/)
 *
 * [Demo](https://mui.com/material-ui/react-accordion/)
 *
 * @example
 * <Rating />
 */
export default function Accordion(props: AccordionProps) {
  console.log(props, AccordionSummary, AccordionDetails)
  return (
    <MuiAccordion>
      {' '}
      <AccordionSummary aria-controls='panel1bh-content' id='panel1bh-header'>
        asdf
      </AccordionSummary>
      <AccordionDetails>asdf</AccordionDetails>
    </MuiAccordion>
  )
}
