import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../icons/Vector/Vector'

export default function ArrowRight() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '3.55px',
          height: '7.92px',
          borderWidth: '0.7500001192092896px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderRight: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderBottom: 'undefinedpx solid rgba(100, 100, 100, 1)',
          borderLeft: 'undefinedpx solid rgba(100, 100, 100, 1)',
        }}
        viewBox='0 0 3.5487060546875 7.919921875'
      />
      <VectorIcon1 sx={{ width: '12px', height: '12px' }} viewBox='0 0 12 12' />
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
