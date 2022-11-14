import React from 'react'
import Box from '@useweb/ui/Box'

import Tile from './Tile/Tile'
import CaseStudiesList from './CaseStudiesList/CaseStudiesList'

export default function CaseStudies() {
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
      data-id='CaseStudies'
      sx={{
        display: 'grid',
        width: '100%',
        height: '308px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
