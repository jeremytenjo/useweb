import React from 'react'
import Box from '@useweb/ui/Box'

import Tile from './Tile/Tile'
import CaseStudiesList from './CaseStudiesList/CaseStudiesList'

export default function CaseStudiesCoursesPreviewList() {
  return (
    <Wrapper>
      <Tile />
      <CaseStudiesList />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CaseStudiesCoursesPreviewList'
      sx={{
        display: 'grid',
        width: '100%',
        height: '347px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
