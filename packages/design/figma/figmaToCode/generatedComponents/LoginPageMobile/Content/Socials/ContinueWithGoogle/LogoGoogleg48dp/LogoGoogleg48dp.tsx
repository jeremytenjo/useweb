import React from 'react'
import Box from '@useweb/ui/Box'

import ShapeIcon from './Shape/Shape'
import ShapeIcon1 from './Shape/Shape'
import ShapeIcon2 from './Shape/Shape'
import ShapeIcon3 from './Shape/Shape'
import ShapeIcon4 from './Shape/Shape'

export default function LogoGoogleg48dp() {
  return (
    <Wrapper>
      <ShapeIcon
        sx={{ width: '6.71px', height: '6.57px', color: 'rgba(66, 133, 244, 1)' }}
        viewBox='0 0 6.71484375 6.57177734375'
      />
      <ShapeIcon1
        sx={{ width: '10.88px', height: '5.67px', color: 'rgba(52, 168, 83, 1)' }}
        viewBox='0 0 10.8798828125 5.66552734375'
      />
      <ShapeIcon2
        sx={{ width: '3.08px', height: '6.28px', color: 'rgba(251, 188, 5, 1)' }}
        viewBox='0 0 3.0810546875 6.28271484375'
      />
      <ShapeIcon3
        sx={{ width: '10.93px', height: '5.67px', color: 'rgba(234, 67, 53, 1)' }}
        viewBox='0 0 10.9306640625 5.66552734375'
      />
      <ShapeIcon4
        sx={{ width: '13.99px', height: '13.99px' }}
        viewBox='0 0 13.9892578125 13.9892578125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LogoGoogleg48dp'
      sx={{
        display: 'grid',
        width: '13.99px',
        height: '13.99px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
