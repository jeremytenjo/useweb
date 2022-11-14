import React from 'react'
import Box from '@useweb/ui/Box'

import Frame168 from './containers/Frame168/Frame168'

export default function TestCont() {
  return (
    <Wrapper>
      <Frame168 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TestCont'
      sx={{
        display: 'grid',
        width: '1169px',
        height: '288px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
