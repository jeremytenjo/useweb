import React from 'react'
import Box from '@useweb/ui/Box'

import EyeIcon from '../../../../../../../../../../../../../../../../icons/Eye/Eye'
import VectorIcon from '../../../../../../../../../../../../../../../../icons/Vector/Vector'

export default function Eye() {
  return (
    <Wrapper>
      <EyeIcon
        sx={{
          width: '13.05px',
          height: '11.03px',
          borderWidth: '0.9999999403953552px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(144, 144, 144, 1)',
          borderRight: 'undefinedpx solid rgba(144, 144, 144, 1)',
          borderBottom: 'undefinedpx solid rgba(144, 144, 144, 1)',
          borderLeft: 'undefinedpx solid rgba(144, 144, 144, 1)',
        }}
        viewBox='0 0 13.04669189453125 11.033447265625'
      />
      <VectorIcon sx={{ width: '16px', height: '16px' }} viewBox='0 0 16 16' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Eye'
      sx={{
        display: 'grid',
        width: '16px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
