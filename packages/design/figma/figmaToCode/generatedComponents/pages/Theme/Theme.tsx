import React from 'react'
import Box from '@useweb/ui/Box'

import Colors from './containers/Colors/Colors'

export default function Theme() {
  return (
    <Wrapper>
      <Colors />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Theme'
      sx={{
        display: 'grid',
        width: '651px',
        height: '679px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '180px',
        paddingRight: '180px',
        paddingTop: '215px',
        paddingBottom: '215px',
      }}
    >
      {children}
    </Box>
  )
}
