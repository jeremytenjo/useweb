import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon2 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon4 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon5 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon6 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon7 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon8 from '../../../../../../../../../../../../icons/Vector/Vector'

import Vector from './containers/Vector/Vector'

export default function UsersThree() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '6.25px', height: '6.25px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 6.25 6.25'
      />
      <VectorIcon1
        sx={{ width: '5px', height: '5px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 5 5'
      />
      <VectorIcon2
        sx={{ width: '5px', height: '5px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 5 5'
      />
      <Vector />
      <VectorIcon4
        sx={{ width: '4.38px', height: '3.13px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 4.3759765625 3.125'
      />
      <VectorIcon5
        sx={{ width: '5px', height: '3.13px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 5 3.125'
      />
      <VectorIcon6
        sx={{ width: '10.25px', height: '4.06px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 10.25 4.060546875'
      />
      <VectorIcon7
        sx={{ width: '6.21px', height: '6.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 6.206787109375 6.25244140625'
      />
      <VectorIcon8
        sx={{ width: '6.21px', height: '6.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 6.206787109375 6.25244140625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='UsersThree'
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
