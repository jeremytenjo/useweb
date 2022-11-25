import React from 'react'
import Box from '@useweb/ui/Box'

import Vector from './containers/Vector/Vector'
import VectorIcon from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon2 from '../../../../../../../../../../../../icons/Vector/Vector'
import Vector3 from './containers/Vector/Vector'
import VectorIcon4 from '../../../../../../../../../../../../icons/Vector/Vector'
import Vector5 from './containers/Vector/Vector'

export default function IdentificationCard() {
  return (
    <Wrapper>
      <Vector />
      <VectorIcon
        sx={{ width: '4.38px', height: '1.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 4.375 1.25'
      />
      <VectorIcon2
        sx={{ width: '4.38px', height: '1.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 4.375 1.25'
      />
      <Vector3 />
      <VectorIcon4
        sx={{ width: '6.09px', height: '3.13px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 6.09375 3.1298828125'
      />
      <Vector5 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IdentificationCard'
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
