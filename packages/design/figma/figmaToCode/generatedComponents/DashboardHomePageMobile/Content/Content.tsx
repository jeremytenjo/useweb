import React from 'react'
import Box from '@useweb/ui/Box'

import ContinueWatching from './ContinueWatching/ContinueWatching'
import Games from './Games/Games'
import CaseStudies from './CaseStudies/CaseStudies'
import CaseStudies3 from './CaseStudies/CaseStudies'

export default function Content() {
  return (
    <Wrapper>
      <ContinueWatching />
      <Games />
      <CaseStudies />
      <CaseStudies3 />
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
        height: '1231px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '10px',
      }}
    >
      {children}
    </Box>
  )
}
