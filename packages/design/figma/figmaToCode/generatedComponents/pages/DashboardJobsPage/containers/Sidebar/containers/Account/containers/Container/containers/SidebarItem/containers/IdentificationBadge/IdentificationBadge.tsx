import React from 'react'
import Box from '@useweb/ui/Box'

import Vector from './containers/Vector/Vector'
import Vector1 from './containers/Vector/Vector'
import VectorIcon from '../../../../../../../../../../../../icons/Vector/Vector'
import Vector3 from './containers/Vector/Vector'
import VectorIcon4 from '../../../../../../../../../../../../icons/Vector/Vector'

export default function IdentificationBadge() {
  return (
    <Wrapper>
      <Vector />
      <Vector1 />
      <VectorIcon
        sx={{ width: '8.75px', height: '3.13px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 8.75 3.125'
      />
      <Vector3 />
      <VectorIcon4
        sx={{ width: '6.25px', height: '1.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 6.25 1.25'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IdentificationBadge'
      sx={{
        display: 'grid',
        width: '20px',
        height: '20px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
