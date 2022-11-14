import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'
import VectorIcon1 from './Vector/Vector'
import VectorIcon2 from './Vector/Vector'

export default function SearchNormal() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '19px',
          height: '19px',
          borderColor: 'rgba(173, 167, 167, 1)',
          borderWidth: '1.5px',
        }}
        viewBox='0 0 19 19'
      />
      <VectorIcon1
        sx={{
          width: '2px',
          height: '2px',
          borderColor: 'rgba(173, 167, 167, 1)',
          borderWidth: '1.5px',
        }}
        viewBox='0 0 2 2'
      />
      <VectorIcon2 sx={{ width: '24px', height: '24px' }} viewBox='0 0 24 24' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SearchNormal'
      sx={{
        display: 'grid',
        width: '24px',
        height: '24px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
