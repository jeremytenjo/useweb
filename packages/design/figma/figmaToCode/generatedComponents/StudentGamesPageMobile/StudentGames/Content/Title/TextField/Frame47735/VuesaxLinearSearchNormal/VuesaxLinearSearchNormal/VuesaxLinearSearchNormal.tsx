import React from 'react'
import Box from '@useweb/ui/Box'

import SearchNormal from './SearchNormal/SearchNormal'

export default function VuesaxLinearSearchNormal() {
  return (
    <Wrapper>
      <SearchNormal />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VuesaxLinearSearchNormal'
      sx={{
        display: 'grid',
        width: '17.91px',
        height: '17.91px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
