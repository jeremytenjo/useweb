import React from 'react'
import Box from '@useweb/ui/Box'

import Ellipse961Icon from '../../../../../../../../../../../../../../../../icons/Ellipse961/Ellipse961'

export default function Dot2() {
  return (
    <Wrapper>
      <Ellipse961Icon
        sx={{ width: '6px', height: '6px', color: 'rgba(149, 164, 252, 1)' }}
        viewBox='0 0 6 6'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dot2'
      sx={{
        display: 'grid',
        width: '16px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
