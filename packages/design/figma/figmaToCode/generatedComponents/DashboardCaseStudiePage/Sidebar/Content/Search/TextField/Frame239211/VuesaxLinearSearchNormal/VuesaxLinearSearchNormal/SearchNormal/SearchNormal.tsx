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
          width: '12.23px',
          height: '12.23px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '0.9658812284469604px',
        }}
        viewBox='0 0 12.2344970703125 12.234375'
      />
      <VectorIcon1
        sx={{
          width: '1.29px',
          height: '1.29px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '0.9658812284469604px',
        }}
        viewBox='0 0 1.287841796875 1.2880859375'
      />
      <VectorIcon2
        sx={{
          width: '15.45px',
          height: '15.45px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '0.6439208388328552px',
        }}
        viewBox='0 0 15.4541015625 15.4541015625'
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
        width: '15.45px',
        height: '15.45px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
