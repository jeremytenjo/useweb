import React from 'react'
import UsewebAccordion from '@useweb/ui/Accordion'
import UsewebText from '@useweb/ui/Text'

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
  return <UsewebText text={`Accordion`} sx={{}} />
}
