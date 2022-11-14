import React from 'react'
import Box from '@useweb/ui/Box'

import Accordion from './Accordion/Accordion'
import Accordion1 from './Accordion/Accordion'
import Accordion2 from './Accordion/Accordion'
import Accordion3 from './Accordion/Accordion'

export default function Questions() {
  return (
    <Wrapper>
      <Accordion />
      <Accordion1 />
      <Accordion2 />
      <Accordion3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Questions'
      sx={{
        display: 'grid',
        width: '316px',
        height: '438.22px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14.870606422424316px',
      }}
    >
      {children}
    </Box>
  )
}
