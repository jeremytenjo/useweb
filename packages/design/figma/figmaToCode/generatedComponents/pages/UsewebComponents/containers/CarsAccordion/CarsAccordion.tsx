import React from 'react'
import UsewebAccordion from '@useweb/ui/Accordion'
import UsewebText from '@useweb/ui/Text'

export type CarsAccordionProps = any

export default function CarsAccordion() {
  return (
    <Wrapper>
      <AccordionText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebAccordion header={{ children: 'CarsAccordion' }}>{children}</UsewebAccordion>
  )
}

const AccordionText = () => {
  return (
    <UsewebText
      text={`Accordion`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '15.732954025268555px',
        textAlign: 'left',
      }}
    />
  )
}
