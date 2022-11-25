import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../icons/Vector/Vector'

export default function ArrowDown() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '7.92px',
          height: '3.55px',
          borderWidth: '0.7500001192092896px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(255, 255, 255, 1)',
          borderRight: 'undefinedpx solid rgba(255, 255, 255, 1)',
          borderBottom: 'undefinedpx solid rgba(255, 255, 255, 1)',
          borderLeft: 'undefinedpx solid rgba(255, 255, 255, 1)',
        }}
        viewBox='0 0 7.9200439453125 3.548828125'
      />
      <VectorIcon1 sx={{ width: '12px', height: '12px' }} viewBox='0 0 12 12' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ArrowDown'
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
