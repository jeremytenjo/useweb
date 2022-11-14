import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239211 from './Frame239211/Frame239211'

export default function TextField() {
  return (
    <Wrapper>
      <Frame239211 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TextField'
      sx={{
        display: 'grid',
        width: '34px',
        height: '35.45px',
        color: 'rgba(0, 27, 51, 1)',
        backgroundColor: 'rgba(0, 27, 51, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
