import React from 'react'
import Box from '@useweb/ui/Box'

import VuesaxLinearSearchNormal0 from './VuesaxLinearSearchNormal/VuesaxLinearSearchNormal'

export default function VuesaxLinearSearchNormal() {
  return (
    <Wrapper>
      <VuesaxLinearSearchNormal0 />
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
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
