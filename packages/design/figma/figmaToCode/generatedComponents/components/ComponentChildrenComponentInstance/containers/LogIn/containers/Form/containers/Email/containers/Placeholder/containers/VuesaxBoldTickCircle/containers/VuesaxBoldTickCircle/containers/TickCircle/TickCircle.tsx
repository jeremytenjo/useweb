import React from 'react'
import Box from '@useweb/ui/Box'

import CheckIcon from '../../../../../../../../../../../../../../../../icons/Check/Check'
import VectorIcon from '../../../../../../../../../../../../../../../../icons/Vector/Vector'

export default function TickCircle() {
  return (
    <Wrapper>
      <CheckIcon
        sx={{
          width: '13.33px',
          height: '13.33px',
          color: 'rgba(100, 198, 97, 1)',
          borderColor: 'rgba(100, 198, 97, 1)',
          borderWidth: '0.6666666269302368px',
        }}
        viewBox='0 0 13.33331298828125 13.333251953125'
      />
      <VectorIcon
        sx={{
          width: '16px',
          height: '16px',
          borderColor: 'rgba(100, 198, 97, 1)',
          borderWidth: '0.6666666269302368px',
        }}
        viewBox='0 0 16 16'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TickCircle'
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
