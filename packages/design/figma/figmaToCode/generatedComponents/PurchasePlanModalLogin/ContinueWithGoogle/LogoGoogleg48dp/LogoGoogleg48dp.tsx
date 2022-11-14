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
        sx={{ width: '10.56px', height: '10.33px', color: 'rgba(66, 133, 244, 1)' }}
        viewBox='0 0 10.55999755859375 10.3349609375'
      />
      <ShapeIcon1
        sx={{ width: '17.11px', height: '8.91px', color: 'rgba(52, 168, 83, 1)' }}
        viewBox='0 0 17.110000610351562 8.91015625'
      />
      <ShapeIcon2
        sx={{ width: '4.85px', height: '9.88px', color: 'rgba(251, 188, 5, 1)' }}
        viewBox='0 0 4.845001220703125 9.8798828125'
      />
      <ShapeIcon3
        sx={{ width: '17.19px', height: '8.91px', color: 'rgba(234, 67, 53, 1)' }}
        viewBox='0 0 17.19000244140625 8.91015625'
      />
      <ShapeIcon4 sx={{ width: '22px', height: '22px' }} viewBox='0 0 22 22' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LogoGoogleg48dp'
      sx={{
        display: 'grid',
        width: '22px',
        height: '22px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
