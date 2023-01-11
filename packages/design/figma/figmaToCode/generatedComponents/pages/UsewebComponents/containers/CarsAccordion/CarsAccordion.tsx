import React from 'react'
import Accordion from '@useweb/ui/Accordion'
import Text from '@useweb/ui/Text'

export type CarsAccordionProps = any

export default function CarsAccordion() {
  return (
    <Wrapper>
      <Text
        text={`Accordion`}
        sx={{
          color: 'rgba(0, 0, 0, 1)',
          fontWeight: 400,
          fontSize: 13,
          lineHeight: '15.732954025268555px',
          textAlign: 'left',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return <Accordion header={{ children: 'CarsAccordion' }}>{children}</Accordion>
}
