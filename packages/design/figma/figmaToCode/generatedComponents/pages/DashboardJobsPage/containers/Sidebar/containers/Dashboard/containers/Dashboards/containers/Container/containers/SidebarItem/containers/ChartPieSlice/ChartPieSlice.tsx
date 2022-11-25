import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon2 from '../../../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon4 from '../../../../../../../../../../../../../../icons/Vector/Vector'

import Vector from './containers/Vector/Vector'

export default function ChartPieSlice() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '5px', height: '8.45px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 5 8.4453125'
      />
      <VectorIcon1
        sx={{ width: '1.25px', height: '8.75px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 1.25 8.75'
      />
      <VectorIcon2
        sx={{ width: '14.23px', height: '8.75px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 14.234375 8.75'
      />
      <Vector />
      <VectorIcon4
        sx={{ width: '15.22px', height: '16.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 15.218017578125 16.25'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ChartPieSlice'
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
