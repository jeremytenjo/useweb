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
          width: '14.18px',
          height: '14.18px',
          borderColor: 'rgba(173, 167, 167, 1)',
          borderWidth: '1.119303822517395px',
        }}
        viewBox='0 0 14.177734375 14.177734375'
      />
      <VectorIcon1
        sx={{
          width: '1.49px',
          height: '1.49px',
          borderColor: 'rgba(173, 167, 167, 1)',
          borderWidth: '1.119303822517395px',
        }}
        viewBox='0 0 1.4921875 1.4921875'
      />
      <VectorIcon2
        sx={{ width: '17.91px', height: '17.91px' }}
        viewBox='0 0 17.90869140625 17.90869140625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SearchNormal'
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
