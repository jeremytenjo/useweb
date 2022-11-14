import React from 'react'
import Box from '@useweb/ui/Box'

import Section from './Section/Section'

export default function Sections() {
  return (
    <Wrapper>
      <Section />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Sections'
      sx={{
        display: 'grid',
        width: '100%',
        height: '372.68px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '16.8354434967041px',
      }}
    >
      {children}
    </Box>
  )
}
