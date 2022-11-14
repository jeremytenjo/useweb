import React from 'react'
import Box from '@useweb/ui/Box'

import Frame42909 from './containers/Frame42909/Frame42909'
import Frame42910 from './containers/Frame42910/Frame42910'

export default function Included() {
  return (
    <Wrapper>
      <Frame42909 />
      <Frame42910 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Included'
      sx={{
        display: 'grid',
        width: '235.61px',
        height: '55.86px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </Box>
  )
}
