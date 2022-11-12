import React from 'react'
import Box from '@useweb/ui/Box'

import Frame177 from './Frame177/Frame177'
import Frame191 from './Frame191/Frame191'

export default function Frame192() {
  return (
    <Wrapper>
      <Frame177 />
      <Frame191 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame192'
      sx={{
        display: 'grid',
        width: '1325.07px',
        height: '96.27px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '466.1507873535156px',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
