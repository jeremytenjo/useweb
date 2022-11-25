import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon2 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon3 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon4 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon5 from '../../../../../../../../../../../../icons/Vector/Vector'

export default function Gift() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '8px',
          height: '6px',
          borderWidth: '0.7499999403953552px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderRight: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderBottom: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderLeft: 'undefinedpx solid rgba(100, 100, 100, 1)',
        }}
        viewBox='0 0 8 6'
      />
      <VectorIcon1
        sx={{
          width: '9.5px',
          height: '2.5px',
          borderWidth: '0.7499999403953552px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderRight: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderBottom: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderLeft: 'undefinedpx solid rgba(100, 100, 100, 1)',
        }}
        viewBox='0 0 9.5 2.5'
      />
      <VectorIcon2
        sx={{
          width: '2.88px',
          height: '1.5px',
          borderWidth: '0.7499999403953552px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderRight: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderBottom: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderLeft: 'undefinedpx solid rgba(100, 100, 100, 1)',
        }}
        viewBox='0 0 2.88385009765625 1.498779296875'
      />
      <VectorIcon3
        sx={{
          width: '2.88px',
          height: '1.5px',
          borderWidth: '0.7499999403953552px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderRight: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderBottom: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderLeft: 'undefinedpx solid rgba(100, 100, 100, 1)',
        }}
        viewBox='0 0 2.88385009765625 1.498779296875'
      />
      <VectorIcon4
        sx={{
          width: '3.02px',
          height: '3.07px',
          borderWidth: '0.7499999403953552px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderRight: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderBottom: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderLeft: 'undefinedpx solid rgba(100, 100, 100, 1)',
        }}
        viewBox='0 0 3.0150146484375 3.071533203125'
      />
      <VectorIcon5 sx={{ width: '12px', height: '12px' }} viewBox='0 0 12 12' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Gift'
      sx={{
        display: 'grid',
        width: '12px',
        height: '12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
