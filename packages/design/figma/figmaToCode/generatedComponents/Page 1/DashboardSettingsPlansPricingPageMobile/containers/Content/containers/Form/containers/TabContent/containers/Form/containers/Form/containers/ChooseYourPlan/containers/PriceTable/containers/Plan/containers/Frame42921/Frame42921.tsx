import React from 'react'
import Box from '@useweb/ui/Box'

import Frame42909 from './containers/Frame42909/Frame42909'
import Frame42910 from './containers/Frame42910/Frame42910'
import Frame42911 from './containers/Frame42911/Frame42911'
import Frame42912 from './containers/Frame42912/Frame42912'

export default function Frame42921() {
  return (
    <Wrapper>
      <Frame42909 />
      <Frame42910 />
      <Frame42911 />
      <Frame42912 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42921'
      sx={{
        display: 'grid',
        width: '235.61px',
        height: '125.58px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </Box>
  )
}
