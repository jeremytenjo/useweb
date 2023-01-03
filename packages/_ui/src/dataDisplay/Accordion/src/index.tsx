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
 * <Accordion accordion={ accordions: [
    {
      header: {
        children: 'header',
      },
      content: {
        children: 'content',
      },
    },
  ]} />
 */
export default function Accordion(props: AccordionProps) {
  const wrapperProps = props.wrapperProps || {}
  const accordions = props.accordions || []

  return (
    <MuiAccordion {...wrapperProps}>
      {accordions.map((a) => (
        <>
          <AccordionSummary {...a.header} />
          <AccordionDetails {...a.content} />
        </>
      ))}
    </MuiAccordion>
  )
}
