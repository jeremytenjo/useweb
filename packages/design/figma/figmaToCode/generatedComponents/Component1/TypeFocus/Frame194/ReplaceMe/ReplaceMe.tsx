import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function ReplaceMe() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '49.32px', height: '16px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 49.318359375 16'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ReplaceMe'
      sx={{
        display: 'grid',
        width: '49.32px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'end',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
