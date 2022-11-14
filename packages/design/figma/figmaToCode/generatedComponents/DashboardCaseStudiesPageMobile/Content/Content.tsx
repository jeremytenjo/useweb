import React from 'react'
import Box from '@useweb/ui/Box'

import CaseStudies from './CaseStudies/CaseStudies'

export default function Content() {
  return (
    <Wrapper>
      <CaseStudies />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '903.47px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
