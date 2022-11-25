import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../icons/Vector/Vector'
import SlottIcon from '../../../../../../../../icons/Slott/Slott'

export default function ArrowRight() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '3.55px',
          height: '7.92px',
          borderWidth: '0.7500001192092896px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(41, 41, 41, 1)',
          borderRight: 'undefinedpx solid rgba(41, 41, 41, 1)',
          borderBottom: 'undefinedpx solid rgba(41, 41, 41, 1)',
          borderLeft: 'undefinedpx solid rgba(41, 41, 41, 1)',
        }}
        viewBox='0 0 3.5487060546875 7.919921875'
      />
      <SlottIcon sx={{ width: '12px', height: '12px' }} viewBox='0 0 12 12' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ArrowRight'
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
