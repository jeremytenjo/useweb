import React from 'react'
import Box from '@useweb/ui/Box'

import Section from './Section/Section'
import Section1 from './Section/Section'
import Section2 from './Section/Section'
import Section3 from './Section/Section'

export default function Sections() {
  return (
    <Wrapper>
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Sections'
      sx={{
        display: 'grid',
        width: '871px',
        height: '475px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        paddingBottom: '0px',
        paddingTop: '0px',
      }}
    >
      {children}
    </Box>
  )
}
