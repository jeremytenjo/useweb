import React from 'react'
import Box from '@useweb/ui/Box'

import Frame42909 from './Frame42909/Frame42909'
import Frame42910 from './Frame42910/Frame42910'
import Frame42911 from './Frame42911/Frame42911'
import Frame42913 from './Frame42913/Frame42913'
import Frame42912 from './Frame42912/Frame42912'

export default function Frame42914() {
  return (
    <Wrapper>
      <Frame42909 />
      <Frame42910 />
      <Frame42911 />
      <Frame42913 />
      <Frame42912 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42914'
      sx={{
        display: 'grid',
        width: '235.61px',
        height: '160.44px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </Box>
  )
}
